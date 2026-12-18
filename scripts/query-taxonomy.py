#!/usr/bin/env python3
"""
查询 cn-math-taxonomy 数据库
用于筛选待编写知识点
"""

import sqlite3
import sys
import io
from pathlib import Path

# 设置输出编码为 UTF-8
if sys.platform == 'win32':
    sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')
    sys.stderr = io.TextIOWrapper(sys.stderr.buffer, encoding='utf-8')

BASE_DIR = Path(__file__).parent.parent
DB_PATH = BASE_DIR / "data" / "jiangmb-taxonomy.db"

def get_connection():
    """获取数据库连接"""
    return sqlite3.connect(DB_PATH)

def query_by_grade(grade, status='pending'):
    """按年级查询知识点"""
    conn = get_connection()
    cursor = conn.cursor()
    
    cursor.execute("""
        SELECT id, name, domain, chapter, status
        FROM topics
        WHERE grade = ? AND status = ?
        ORDER BY domain, id
    """, (grade, status))
    
    results = cursor.fetchall()
    conn.close()
    
    print(f"\n📚 年级 {grade} - {status} 知识点 ({len(results)} 个):")
    print("="*60)
    
    for topic_id, name, domain, chapter, status in results:
        print(f"\n  [{topic_id}] {name}")
        print(f"    领域: {domain}")
        print(f"    章节: {chapter}")
        print(f"    状态: {status}")
    
    return results

def query_by_domain(domain, status='pending'):
    """按领域查询知识点"""
    conn = get_connection()
    cursor = conn.cursor()
    
    cursor.execute("""
        SELECT id, name, grade, chapter, status
        FROM topics
        WHERE domain = ? AND status = ?
        ORDER BY grade, id
    """, (domain, status))
    
    results = cursor.fetchall()
    conn.close()
    
    print(f"\n📐 领域「{domain}」- {status} 知识点 ({len(results)} 个):")
    print("="*60)
    
    for topic_id, name, grade, chapter, status in results:
        print(f"\n  [{topic_id}] {name}")
        print(f"    年级: {grade}")
        print(f"    章节: {chapter}")
        print(f"    状态: {status}")
    
    return results

def query_by_status(status):
    """按状态查询知识点"""
    conn = get_connection()
    cursor = conn.cursor()
    
    cursor.execute("""
        SELECT id, name, grade, domain, chapter
        FROM topics
        WHERE status = ?
        ORDER BY grade, domain, id
    """, (status,))
    
    results = cursor.fetchall()
    conn.close()
    
    print(f"\n📋 状态「{status}」知识点 ({len(results)} 个):")
    print("="*60)
    
    for topic_id, name, grade, domain, chapter in results:
        print(f"\n  [{topic_id}] {name}")
        print(f"    年级: {grade} | 领域: {domain}")
        print(f"    章节: {chapter}")
    
    return results

def get_statistics():
    """获取统计信息"""
    conn = get_connection()
    cursor = conn.cursor()
    
    # 总体统计
    cursor.execute("SELECT COUNT(*) FROM topics")
    total = cursor.fetchone()[0]
    
    cursor.execute("SELECT COUNT(*) FROM topics WHERE status = 'completed'")
    completed = cursor.fetchone()[0]
    
    cursor.execute("SELECT COUNT(*) FROM topics WHERE status = 'pending'")
    pending = cursor.fetchone()[0]
    
    print("\n" + "="*60)
    print("📊 知识点统计")
    print("="*60)
    print(f"总计: {total} 个")
    print(f"已编写: {completed} 个 ({completed/total*100:.1f}%)")
    print(f"待编写: {pending} 个 ({pending/total*100:.1f}%)")
    
    # 按年级统计
    print("\n📚 按年级统计:")
    cursor.execute("""
        SELECT grade, 
               COUNT(*) as total,
               SUM(CASE WHEN status = 'completed' THEN 1 ELSE 0 END) as completed,
               SUM(CASE WHEN status = 'pending' THEN 1 ELSE 0 END) as pending
        FROM topics
        GROUP BY grade
        ORDER BY grade
    """)
    
    for grade, total, completed, pending in cursor.fetchall():
        print(f"  年级 {grade}: 总计 {total}, 已编写 {completed}, 待编写 {pending}")
    
    # 按领域统计
    print("\n📐 按领域统计:")
    cursor.execute("""
        SELECT domain,
               COUNT(*) as total,
               SUM(CASE WHEN status = 'completed' THEN 1 ELSE 0 END) as completed,
               SUM(CASE WHEN status = 'pending' THEN 1 ELSE 0 END) as pending
        FROM topics
        GROUP BY domain
        ORDER BY total DESC
    """)
    
    for domain, total, completed, pending in cursor.fetchall():
        print(f"  {domain}: 总计 {total}, 已编写 {completed}, 待编写 {pending}")
    
    conn.close()

def search_topics(keyword):
    """搜索知识点"""
    conn = get_connection()
    cursor = conn.cursor()
    
    cursor.execute("""
        SELECT id, name, grade, domain, chapter, status
        FROM topics
        WHERE name LIKE ? OR description LIKE ?
        ORDER BY grade, id
    """, (f'%{keyword}%', f'%{keyword}%'))
    
    results = cursor.fetchall()
    conn.close()
    
    print(f"\n🔍 搜索「{keyword}」- 找到 {len(results)} 个结果:")
    print("="*60)
    
    for topic_id, name, grade, domain, chapter, status in results:
        print(f"\n  [{topic_id}] {name}")
        print(f"    年级: {grade} | 领域: {domain}")
        print(f"    章节: {chapter}")
        print(f"    状态: {status}")
    
    return results

def get_prerequisites(topic_id):
    """获取知识点的前置依赖"""
    conn = get_connection()
    cursor = conn.cursor()
    
    cursor.execute("""
        SELECT t.id, t.name, t.grade, d.strength
        FROM dependencies d
        JOIN topics t ON d.prerequisite_id = t.id
        WHERE d.topic_id = ?
        ORDER BY d.strength DESC
    """, (topic_id,))
    
    results = cursor.fetchall()
    conn.close()
    
    print(f"\n🔗 知识点「{topic_id}」的前置依赖 ({len(results)} 个):")
    print("="*60)
    
    for prereq_id, name, grade, strength in results:
        print(f"\n  [{prereq_id}] {name}")
        print(f"    年级: {grade} | 强度: {strength}")
    
    return results

def get_next_steps(topic_id):
    """获取知识点的后续延伸"""
    conn = get_connection()
    cursor = conn.cursor()
    
    cursor.execute("""
        SELECT t.id, t.name, t.grade, d.strength
        FROM dependencies d
        JOIN topics t ON d.topic_id = t.id
        WHERE d.prerequisite_id = ?
        ORDER BY d.strength DESC
    """, (topic_id,))
    
    results = cursor.fetchall()
    conn.close()
    
    print(f"\n➡️  知识点「{topic_id}」的后续延伸 ({len(results)} 个):")
    print("="*60)
    
    for next_id, name, grade, strength in results:
        print(f"\n  [{next_id}] {name}")
        print(f"    年级: {grade} | 强度: {strength}")
    
    return results

def main():
    """主函数"""
    if len(sys.argv) < 2:
        print("""
用法:
  python scripts/query-taxonomy.py stats              # 显示统计信息
  python scripts/query-taxonomy.py grade <年级>       # 按年级查询
  python scripts/query-taxonomy.py domain <领域>      # 按领域查询
  python scripts/query-taxonomy.py status <状态>      # 按状态查询
  python scripts/query-taxonomy.py search <关键词>    # 搜索知识点
  python scripts/query-taxonomy.py prereq <知识点ID>  # 查询前置依赖
  python scripts/query-taxonomy.py next <知识点ID>    # 查询后续延伸

示例:
  python scripts/query-taxonomy.py stats
  python scripts/query-taxonomy.py grade 7
  python scripts/query-taxonomy.py domain 数与代数
  python scripts/query-taxonomy.py search 方程
  python scripts/query-taxonomy.py prereq cnm_p019
        """)
        return
    
    command = sys.argv[1]
    
    if command == 'stats':
        get_statistics()
    
    elif command == 'grade':
        if len(sys.argv) < 3:
            print("请指定年级，例如: python scripts/query-taxonomy.py grade 7")
            return
        grade = int(sys.argv[2])
        query_by_grade(grade)
    
    elif command == 'domain':
        if len(sys.argv) < 3:
            print("请指定领域，例如: python scripts/query-taxonomy.py domain 数与代数")
            return
        domain = sys.argv[2]
        query_by_domain(domain)
    
    elif command == 'status':
        if len(sys.argv) < 3:
            print("请指定状态，例如: python scripts/query-taxonomy.py status pending")
            return
        status = sys.argv[2]
        query_by_status(status)
    
    elif command == 'search':
        if len(sys.argv) < 3:
            print("请指定关键词，例如: python scripts/query-taxonomy.py search 方程")
            return
        keyword = sys.argv[2]
        search_topics(keyword)
    
    elif command == 'prereq':
        if len(sys.argv) < 3:
            print("请指定知识点ID，例如: python scripts/query-taxonomy.py prereq cnm_p019")
            return
        topic_id = sys.argv[2]
        get_prerequisites(topic_id)
    
    elif command == 'next':
        if len(sys.argv) < 3:
            print("请指定知识点ID，例如: python scripts/query-taxonomy.py next cnm_p019")
            return
        topic_id = sys.argv[2]
        get_next_steps(topic_id)
    
    else:
        print(f"未知命令: {command}")

if __name__ == "__main__":
    main()