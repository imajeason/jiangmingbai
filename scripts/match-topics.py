#!/usr/bin/env python3
"""
匹配 content/topics/*.md 与 cn-math-taxonomy 知识点
策略：
1. 读取每个 md 的 frontmatter（title、tags、grade）
2. 与 taxonomy 知识点名称做双向子串匹配
3. 输出候选清单（含置信度），供人工确认后写入 SQLite
"""

import json
import re
import sqlite3
import sys
from pathlib import Path

if sys.platform == 'win32':
    import io
    sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')
    sys.stderr = io.TextIOWrapper(sys.stderr.buffer, encoding='utf-8')

BASE_DIR = Path(__file__).parent.parent
DB_PATH = BASE_DIR / "data" / "jiangmb-taxonomy.db"
CONTENT_DIR = BASE_DIR / "content" / "topics"
OUTPUT_FILE = BASE_DIR / "data" / "match-candidates.md"


def parse_frontmatter(md_path: Path) -> dict:
    """解析 markdown 文件的 YAML frontmatter（简易实现，不依赖 pyyaml）"""
    text = md_path.read_text(encoding='utf-8')
    if not text.startswith('---'):
        return {}
    end = text.find('\n---', 3)
    if end == -1:
        return {}
    fm_text = text[3:end]
    result = {}
    current_key = None
    for line in fm_text.split('\n'):
        # 列表项
        m = re.match(r'^\s+-\s+(.*)', line)
        if m and current_key:
            if not isinstance(result.get(current_key), list):
                result[current_key] = []
            result[current_key].append(m.group(1).strip())
            continue
        # key: value
        m = re.match(r'^([A-Za-z_][A-Za-z0-9_]*):\s*(.*)', line)
        if m:
            key, val = m.group(1), m.group(2).strip()
            if val:
                result[key] = val
                current_key = key
            else:
                result[key] = []
                current_key = key
    return result


def extract_grade_number(grade_str: str):
    """从 '小学六年级上册' 提取年级数字"""
    cn_nums = {'一': 1, '二': 2, '三': 3, '四': 4, '五': 5, '六': 6,
               '七': 7, '八': 8, '九': 9, '十': 10}
    m = re.search(r'([一二三四五六七八九十])年级', grade_str or '')
    if m:
        return cn_nums.get(m.group(1))
    m = re.search(r'(\d+)\s*年级', grade_str or '')
    if m:
        return int(m.group(1))
    return None


def normalize(s: str) -> str:
    """归一化：去空格、标点、常见修饰词"""
    s = re.sub(r'[\s：:（）()「」《》、，,。．·\-—_]', '', s)
    # 去掉常见后缀修饰
    for suffix in ['问题', '推导', '初步', '概念', '方法', '应用', '入门', '基础']:
        s = s.replace(suffix, '')
    return s


def match_topic(md_info: dict, taxonomy_topics: list) -> list:
    """为一个 md 文件找候选 taxonomy 知识点，返回 [(score, topic_id, name, reason)]"""
    title = md_info.get('title', '')
    tags = md_info.get('tags', [])
    if isinstance(tags, str):
        tags = [tags]
    md_grade = extract_grade_number(md_info.get('grade', ''))

    candidates = []
    title_norm = normalize(title)

    for t in taxonomy_topics:
        tid, tname, tgrade = t['id'], t['name'], t['grade']
        tname_norm = normalize(tname)
        if not tname_norm:
            continue

        score = 0
        reasons = []

        # 1. 双向子串匹配（归一化后）
        if tname_norm in title_norm or title_norm in tname_norm:
            score += 50
            reasons.append('标题包含知识点名')
        elif tname_norm and tname_norm in title_norm:
            score += 40
            reasons.append('知识点名在标题中')

        # 2. 标签匹配
        for tag in tags:
            tag_norm = normalize(str(tag))
            if tag_norm and len(tag_norm) >= 2:
                if tag_norm in tname_norm or tname_norm in tag_norm:
                    score += 30
                    reasons.append(f'标签「{tag}」匹配')
                    break

        # 3. 年级一致性（±1 年级容差）
        if md_grade and tgrade:
            if abs(md_grade - tgrade) <= 1:
                score += 10
                reasons.append(f'年级接近({md_grade} vs {tgrade})')
            elif abs(md_grade - tgrade) <= 2:
                score += 3

        # 4. 标题中的核心词与知识点名重叠
        # 提取标题中 2-4 字的关键词
        keywords = re.findall(r'[\u4e00-\u9fff]{2,4}', title)
        for kw in keywords:
            if kw in tname_norm and len(kw) >= 2:
                score += 5
                reasons.append(f'关键词「{kw}」重叠')

        if score >= 20:
            candidates.append((score, tid, tname, '; '.join(reasons)))

    candidates.sort(key=lambda x: -x[0])
    return candidates[:5]


def main():
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()

    # 读取所有 taxonomy 知识点
    cursor.execute("SELECT id, name, grade FROM topics")
    taxonomy_topics = [
        {'id': r[0], 'name': r[1], 'grade': r[2]}
        for r in cursor.fetchall()
    ]
    print(f"Taxonomy 知识点总数: {len(taxonomy_topics)}")

    # 读取所有 md 文件
    md_files = sorted(CONTENT_DIR.glob("*.md"))
    print(f"content/topics/ md 文件数: {len(md_files)}")

    results = []
    for md_file in md_files:
        fm = parse_frontmatter(md_file)
        if not fm:
            results.append((md_file.stem, None, [], 'frontmatter 解析失败'))
            continue
        candidates = match_topic(fm, taxonomy_topics)
        results.append((md_file.stem, fm.get('title', ''), candidates, ''))

    # 输出报告
    lines = ["# md 文件与 taxonomy 知识点匹配候选清单\n"]
    lines.append(f"共 {len(md_files)} 个 md 文件\n")

    matched = 0
    no_candidate = 0
    for slug, title, candidates, err in results:
        lines.append(f"\n## {slug}")
        if title:
            lines.append(f"- 标题: {title}")
        if err:
            lines.append(f"- ⚠ {err}")
            no_candidate += 1
            continue
        if not candidates:
            lines.append("- ❌ 无候选匹配")
            no_candidate += 1
            continue
        matched += 1
        lines.append("- 候选（按置信度排序）:")
        for score, tid, tname, reason in candidates:
            lines.append(f"  - [{score}分] {tname} (`{tid}`) — {reason}")

    OUTPUT_FILE.write_text('\n'.join(lines), encoding='utf-8')
    print(f"\n✓ 有候选: {matched} 个，无候选: {no_candidate} 个")
    print(f"✓ 候选清单已写入: {OUTPUT_FILE}")

    conn.close()


if __name__ == '__main__':
    main()