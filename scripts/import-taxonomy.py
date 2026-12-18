#!/usr/bin/env python3
"""
导入 cn-math-taxonomy 数据到 SQLite 数据库
用于追踪"讲明白"项目的知识点编写进度
"""

import json
import sqlite3
import os
import sys
from pathlib import Path

# 设置输出编码为 UTF-8
if sys.platform == 'win32':
    import io
    sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')
    sys.stderr = io.TextIOWrapper(sys.stderr.buffer, encoding='utf-8')

# 路径配置
BASE_DIR = Path(__file__).parent.parent
DATA_DIR = BASE_DIR / "data" / "cn-math-taxonomy"
DB_PATH = BASE_DIR / "data" / "jiangmb-taxonomy.db"
CONTENT_DIR = BASE_DIR / "content" / "topics"

def create_database():
    """创建 SQLite 数据库 schema"""
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    
    # 知识点表
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS topics (
            id TEXT PRIMARY KEY,
            name TEXT NOT NULL,
            domain TEXT,
            grade INTEGER,
            semester TEXT,
            chapter TEXT,
            type TEXT,
            description TEXT,
            mastery_criteria TEXT,  -- JSON array
            diagnostic_question TEXT,  -- JSON object
            external INTEGER DEFAULT 0,
            standards TEXT,  -- JSON array
            
            -- 讲明白项目扩展字段
            status TEXT DEFAULT 'pending',  -- pending / in_progress / completed
            slug TEXT,  -- 对应 content/topics/ 下的文件名
            animation_type TEXT,  -- 对应 AnimationPlayer 的 type
            priority INTEGER DEFAULT 0,  -- 编写优先级
            notes TEXT  -- 备注
        )
    """)
    
    # 先修关系表
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS dependencies (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            prerequisite_id TEXT NOT NULL,
            topic_id TEXT NOT NULL,
            strength TEXT,  -- hard / soft
            reason TEXT,
            FOREIGN KEY (prerequisite_id) REFERENCES topics(id),
            FOREIGN KEY (topic_id) REFERENCES topics(id),
            UNIQUE(prerequisite_id, topic_id)
        )
    """)
    
    # 创建索引
    cursor.execute("CREATE INDEX IF NOT EXISTS idx_topics_grade ON topics(grade)")
    cursor.execute("CREATE INDEX IF NOT EXISTS idx_topics_domain ON topics(domain)")
    cursor.execute("CREATE INDEX IF NOT EXISTS idx_topics_status ON topics(status)")
    cursor.execute("CREATE INDEX IF NOT EXISTS idx_deps_prereq ON dependencies(prerequisite_id)")
    cursor.execute("CREATE INDEX IF NOT EXISTS idx_deps_topic ON dependencies(topic_id)")
    
    conn.commit()
    return conn

def import_topics(conn):
    """导入知识点数据"""
    topics_file = DATA_DIR / "topics.json"
    
    with open(topics_file, 'r', encoding='utf-8') as f:
        all_topics = json.load(f)
    
    # 只导入数学知识点 (id 以 cnm_ 开头)
    math_topics = [t for t in all_topics if t.get('id', '').startswith('cnm_')]
    
    cursor = conn.cursor()
    
    for topic in math_topics:
        cursor.execute("""
            INSERT OR REPLACE INTO topics (
                id, name, domain, grade, semester, chapter, type,
                description, mastery_criteria, diagnostic_question,
                external, standards
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """, (
            topic['id'],
            topic['name'],
            topic.get('domain', ''),
            topic.get('grade'),
            topic.get('semester', ''),
            topic.get('chapter', ''),
            topic.get('type', ''),
            topic.get('description', ''),
            json.dumps(topic.get('mastery_criteria', []), ensure_ascii=False),
            json.dumps(topic.get('diagnostic_question', {}), ensure_ascii=False),
            1 if topic.get('external') else 0,
            json.dumps(topic.get('standards', []), ensure_ascii=False)
        ))
    
    conn.commit()
    print(f"✓ 导入 {len(math_topics)} 个数学知识点")
    return len(math_topics)

def import_dependencies(conn):
    """导入先修关系数据"""
    deps_file = DATA_DIR / "dependencies.json"
    
    with open(deps_file, 'r', encoding='utf-8') as f:
        all_deps = json.load(f)
    
    # 只导入数学相关的先修关系
    math_deps = [d for d in all_deps if d.get('prerequisiteId', '').startswith('cnm_') 
                 and d.get('topicId', '').startswith('cnm_')]
    
    cursor = conn.cursor()
    
    for dep in math_deps:
        cursor.execute("""
            INSERT OR IGNORE INTO dependencies (
                prerequisite_id, topic_id, strength, reason
            ) VALUES (?, ?, ?, ?)
        """, (
            dep['prerequisiteId'],
            dep['topicId'],
            dep.get('strength', 'soft'),
            dep.get('reason', '')
        ))
    
    conn.commit()
    print(f"✓ 导入 {len(math_deps)} 条先修关系")
    return len(math_deps)

def mark_existing_topics(conn):
    """标记已编写的知识点"""
    if not CONTENT_DIR.exists():
        print("⚠ content/topics/ 目录不存在，跳过标记")
        return 0
    
    # 获取已编写的知识点 slug
    existing_slugs = set()
    for md_file in CONTENT_DIR.glob("*.md"):
        existing_slugs.add(md_file.stem)
    
    cursor = conn.cursor()
    
    # 尝试匹配（通过名称模糊匹配）
    cursor.execute("SELECT id, name FROM topics WHERE status = 'pending'")
    pending_topics = cursor.fetchall()
    
    matched_count = 0
    for topic_id, topic_name in pending_topics:
        # 简单的名称匹配逻辑（可以根据需要扩展）
        # 这里只是示例，实际可能需要更复杂的匹配
        for slug in existing_slugs:
            # 检查 slug 是否与知识点名称相关
            if slug.replace('-', ' ') in topic_name.lower() or \
               topic_name.lower().replace(' ', '-') in slug:
                cursor.execute("""
                    UPDATE topics 
                    SET status = 'completed', slug = ?
                    WHERE id = ?
                """, (slug, topic_id))
                matched_count += 1
                break
    
    conn.commit()
    print(f"✓ 标记 {matched_count} 个已编写知识点")
    return matched_count

def generate_report(conn):
    """生成待编写知识点清单报告"""
    cursor = conn.cursor()
    
    # 统计信息
    cursor.execute("SELECT COUNT(*) FROM topics")
    total = cursor.fetchone()[0]
    
    cursor.execute("SELECT COUNT(*) FROM topics WHERE status = 'completed'")
    completed = cursor.fetchone()[0]
    
    cursor.execute("SELECT COUNT(*) FROM topics WHERE status = 'pending'")
    pending = cursor.fetchone()[0]
    
    print("\n" + "="*60)
    print("📊 知识点编写进度报告")
    print("="*60)
    print(f"总知识点数: {total}")
    print(f"已编写: {completed} ({completed/total*100:.1f}%)")
    print(f"待编写: {pending} ({pending/total*100:.1f}%)")
    
    # 按年级统计
    print("\n📚 按年级统计（待编写）:")
    cursor.execute("""
        SELECT grade, COUNT(*) as count
        FROM topics
        WHERE status = 'pending'
        GROUP BY grade
        ORDER BY grade
    """)
    for grade, count in cursor.fetchall():
        print(f"  年级 {grade}: {count} 个")
    
    # 按领域统计
    print("\n📐 按领域统计（待编写）:")
    cursor.execute("""
        SELECT domain, COUNT(*) as count
        FROM topics
        WHERE status = 'pending'
        GROUP BY domain
        ORDER BY count DESC
    """)
    for domain, count in cursor.fetchall():
        print(f"  {domain}: {count} 个")
    
    # 导出待编写清单
    report_file = BASE_DIR / "data" / "pending-topics-report.md"
    with open(report_file, 'w', encoding='utf-8') as f:
        f.write("# 待编写知识点清单\n\n")
        f.write(f"生成时间: {__import__('datetime').datetime.now().strftime('%Y-%m-%d %H:%M')}\n\n")
        f.write(f"总计: {pending} 个待编写知识点\n\n")
        
        cursor.execute("""
            SELECT id, name, grade, domain, chapter
            FROM topics
            WHERE status = 'pending'
            ORDER BY grade, domain, id
        """)
        
        current_grade = None
        for topic_id, name, grade, domain, chapter in cursor.fetchall():
            if grade != current_grade:
                f.write(f"\n## 年级 {grade}\n\n")
                current_grade = grade
            
            f.write(f"- **{name}** (`{topic_id}`)\n")
            f.write(f"  - 领域: {domain}\n")
            f.write(f"  - 章节: {chapter}\n\n")
    
    print(f"\n📄 详细清单已导出: {report_file}")

def main():
    """主函数"""
    print("🚀 开始导入 cn-math-taxonomy 数据...\n")
    
    # 创建数据库
    conn = create_database()
    print(f"✓ 创建数据库: {DB_PATH}")
    
    # 导入知识点
    import_topics(conn)
    
    # 导入先修关系
    import_dependencies(conn)
    
    # 标记已编写知识点
    mark_existing_topics(conn)
    
    # 生成报告
    generate_report(conn)
    
    conn.close()
    print("\n✅ 导入完成！")

if __name__ == "__main__":
    main()