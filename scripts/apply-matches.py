#!/usr/bin/env python3
"""
应用匹配结果到 SQLite：
1. 手工映射表（人工确认的高置信度匹配）
2. 自动匹配（分数 >= 70 的候选）
3. 更新 topics 表 status='completed' + slug
4. 重新生成进度报告
"""

import json
import re
import sqlite3
import sys
from pathlib import Path
from datetime import datetime

if sys.platform == 'win32':
    import io
    sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')
    sys.stderr = io.TextIOWrapper(sys.stderr.buffer, encoding='utf-8')

BASE_DIR = Path(__file__).parent.parent
DB_PATH = BASE_DIR / "data" / "jiangmb-taxonomy.db"
CONTENT_DIR = BASE_DIR / "content" / "topics"
REPORT_FILE = BASE_DIR / "data" / "pending-topics-report.md"

# ============================================================
# 手工映射表：slug -> [(taxonomy_id, 说明)]
# 基于人工审查 data/match-candidates.md 与 taxonomy 名称确认
# ============================================================
MANUAL_MAP = {
    # --- 高置信度：标题直接包含知识点名 ---
    'chicken-rabbit-cage': [('cnm_p131', '鸡兔同笼')],
    'circle-area': [('cnm_p192', '圆的面积')],
    'compass-directions': [('cnm_p049', '认识东、南、西、北')],
    'distributive-law-area': [('cnm_p116', '乘法分配律')],
    'liu-hui-pi-cutting-circle': [('cnm_p189', '圆周率')],
    'magic-square-number-array': [('cnm_p293', '幻方')],
    'pigeonhole-principle': [('cnm_p216', '鸽巢问题')],
    'prime-factorization-lcm-gcd': [('cnm_p158', '最大公因数'), ('cnm_p159', '最小公倍数')],
    'pythagorean-theorem': [('cnm_174', '勾股定理')],
    'substitution-elimination-method': [('cnm_p224', '等量代换')],
    'ten-frame-addition-subtraction': [('cnm_p019', '凑十法')],
    'nine-plus-carry': [('cnm_p020', '9加几')],
    'tree-planting-intervals': [('cnm_p151', '植树问题')],
    'average-benchmark': [('cnm_p129', '平均数')],
    'perimeter-vs-area': [('cnm_p078', '周长')],
    'irregular-perimeter-translation': [('cnm_p078', '周长'), ('cnm_p128', '平移')],
    'front-back-left-right': [('cnm_p015', '上下前后左右')],
    'clock-reading': [('cnm_p286', '整时、半时'), ('cnm_p287', '读钟面上的时刻')],
    'fractions-basics': [('cnm_p079', '认识几分之一'), ('cnm_p226', '认识几分之几')],
    'inclusion-exclusion-venn': [('cnm_p081', '集合图里的重叠')],
    'hourglass-pyramid-geometry': [('cnm_273', '相似三角形的基本模型')],
    'three-view-cube-reconstruction': [('cnm_p113', '从不同方向观察物体')],
    'mini-sudoku-logic-grid': [('cnm_p271', '数独游戏')],
    'cylinder-cone-volume': [('cnm_p207', '圆柱的体积'), ('cnm_p209', '圆锥的体积')],
    'cylinder-cutting-surface-area': [('cnm_p208', '圆柱的表面积')],
    'profit-loss-discount': [('cnm_048', '销售与利润问题'), ('cnm_p203', '折扣')],
    'proportional-distribution-sharing': [('cnm_p187', '按比分配')],
    'ratio-concentration-problem': [('cnm_p215', '用比例解决实际问题')],
    'work-rate-problem': [('cnm_046', '配套与工程问题')],
    'water-tank-pipes-problem': [('cnm_046', '配套与工程问题')],
    'algebraic-equations-basics': [('cnm_p143', '方程的意义'), ('cnm_p145', '解简易方程')],
    'repeating-patterns-modulo': [('cnm_p050', '有余数的除法')],
    'divisibility-rules-math': [('cnm_p154', '2和5的倍数的特征'), ('cnm_p155', '3的倍数的特征')],
    'euclidean-algorithm-gcd': [('cnm_p158', '最大公因数')],
    'cube-nets-folding': [('cnm_p222', '长方体纸盒的展开')],
    'cube-coloring-cutting': [('cnm_p160', '长方体和正方体的认识')],
    'hidden-cubes-counting': [('cnm_p221', '观察简单的立体积木')],
    'submerged-volume-water-level': [('cnm_p207', '圆柱的体积')],
    'sum-difference-multiple': [('cnm_p153', '因数和倍数')],
    'age-difference-problem': [('cnm_p153', '因数和倍数')],
    'surplus-and-deficiency': [('cnm_p131', '鸡兔同笼')],
    'triangle-area-parallelogram': [('cnm_p148', '三角形的面积'), ('cnm_p147', '平行四边形的面积')],
    'circle-square-yin-yang-area': [('cnm_p150', '组合图形的面积')],
    'triangle-centroid-six-areas': [('cnm_119', '综合与实践：确定匀质薄板的重心位置')],
    'cone-surface-shortest-path': [('cnm_258', '圆锥的侧面积与全面积')],
    'fermat-point-triangle': [('cnm_141', '综合与实践：最短路径问题')],
    'pick-theorem-lattice': [('cnm_p229', '多边形')],
    'rolling-circle-swept-area': [('cnm_p229', '多边形')],
    'half-model-geometry': [('cnm_p104', '平行')],
    'multiplication-array': [('cnm_p115', '乘法交换律和结合律')],
    'pascal-yang-hui-triangle': [('cnm_h243', '杨辉三角的性质')],
    'grid-shortest-path-counting': [('cnm_h243', '杨辉三角的性质')],
    'arithmetic-progression-gauss': [('cnm_h204', '等差数列的前 n 项和')],
    'geometric-progression-sum': [('cnm_h210', '等比数列的前 n 项和')],
    'fibonacci-rabbit-sequence': [('cnm_h200', '简单递推关系')],
    'chessboard-tromino-tiling': [('cnm_h213', '数学归纳法的原理')],
    'map-coloring-combinatorics': [('cnm_h230', '分类加法计数原理')],
    'addition-multiplication-principles': [('cnm_h230', '分类加法计数原理'), ('cnm_h231', '分步乘法计数原理')],
    'stars-and-bars-combinatorics': [('cnm_h237', '组合数公式')],
    'catalan-number-combinatorics': [('cnm_h237', '组合数公式')],
    'derangement-letter-envelope': [('cnm_h200', '简单递推关系')],
    'monty-hall-three-doors': [('cnm_h244', '条件概率')],
    'birthday-paradox-probability': [('cnm_h244', '条件概率')],
    'zhao-shuang-string-figure': [('cnm_175', '勾股定理的证明')],
    'speed-meeting-chasing': [('cnm_047', '行程问题（相遇与追及）')],
    'repeated-meeting-motion': [('cnm_047', '行程问题（相遇与追及）')],
    'circular-track-problem': [('cnm_047', '行程问题（相遇与追及）')],
    'river-boat-motion': [('cnm_047', '行程问题（相遇与追及）')],
    'boat-drift-stream-reference': [('cnm_047', '行程问题（相遇与追及）')],
    'train-bridge-crossing': [('cnm_047', '行程问题（相遇与追及）')],
    'trains-crossing-each-other': [('cnm_047', '行程问题（相遇与追及）')],
    'messenger-army-motion': [('cnm_047', '行程问题（相遇与追及）')],
    'hound-pursues-rabbit': [('cnm_047', '行程问题（相遇与追及）')],
    'bus-dispatch-interval': [('cnm_047', '行程问题（相遇与追及）')],
    'escalator-motion-problem': [('cnm_047', '行程问题（相遇与追及）')],
    'shuttle-bus-pickup-problem': [('cnm_047', '行程问题（相遇与追及）')],
    'clock-angle-pursuit': [('cnm_047', '行程问题（相遇与追及）')],
    'fast-slow-clock-problem': [('cnm_047', '行程问题（相遇与追及）')],
    'tiered-pricing-taxi-fare': [('cnm_049', '分段计费与方案选择')],
    'queuing-tian-ji-strategy': [('cnm_267', '综合与实践：生活中的优化问题')],
    'optimization-pancake-scheduling': [('cnm_267', '综合与实践：生活中的优化问题')],
    'river-crossing-puzzle': [('cnm_267', '综合与实践：生活中的优化问题')],
    'tower-of-hanoi-recursion': [('cnm_h200', '简单递推关系')],
    'collatz-conjecture-3n1': [('cnm_030', '用代数式表示规律')],
    'power-last-digit-periodicity': [('cnm_020', '乘方的运算与符号规律')],
    'trailing-zeros-factorial': [('cnm_p157', '质数和合数')],
    'divisibility-by-7-11-13': [('cnm_p155', '3的倍数的特征')],
    'modular-congruence-arithmetic': [('cnm_p155', '3的倍数的特征')],
    'chinese-remainder-theorem': [('cnm_p155', '3的倍数的特征')],
    'euclidean-extended-bezout': [('cnm_p158', '最大公因数')],
    'fraction-telescoping-sum': [('cnm_p174', '分数加减混合')],
    'repeating-decimal-to-fraction': [('cnm_p170', '分数和小数互化')],
    'mistake-correction-arithmetic': [('cnm_p117', '用运算律简便计算')],
    'vertical-cryptarithm-math-puzzle': [('cnm_p039', '2～6的乘法口诀')],
    'counting-segments-handshakes': [('cnm_p230', '加法模型')],
    'line-up-ordering': [('cnm_p230', '加法模型')],
    'square-formation-problem': [('cnm_p231', '乘法模型')],
    'newton-cow-pasture': [('cnm_046', '配套与工程问题')],
    'transfer-and-balance': [('cnm_p224', '等量代换')],
    'reverse-thinking-reduction': [('cnm_p224', '等量代换')],
    'snail-climbing-well': [('cnm_047', '行程问题（相遇与追及）')],
    'logic-reasoning-truth-lie': [('cnm_p271', '数独游戏')],
    'logic-grid-deduction-puzzle': [('cnm_p271', '数独游戏')],
    'counterfeit-coin-balance': [('cnm_p176', '找次品')],
    'twelve-coins-balance-puzzle': [('cnm_p176', '找次品')],
    'worst-case-pigeonhole-balls': [('cnm_p216', '鸽巢问题')],
    'josephus-problem-elimination': [('cnm_p050', '有余数的除法')],
    'water-pouring-measure-puzzle': [('cnm_p158', '最大公因数')],
    'nim-game-binary-xor': [('cnm_024', '进位制的认识与探究')],
    'binary-magic-cards-puzzle': [('cnm_024', '进位制的认识与探究')],
    'bash-game-strategy': [('cnm_267', '综合与实践：生活中的优化问题')],
    'wythoff-game-golden-ratio': [('cnm_077', '无理数')],
    'golden-rectangle-spiral-cut': [('cnm_077', '无理数')],
    'kaprekar-constant-6174': [('cnm_p060', '简单的变化规律')],
    'mobius-strip-topology': [('cnm_p239', '有趣的密铺')],
    'koch-snowflake-fractal': [('cnm_h207', '等比数列的概念')],
    'sierpinski-triangle-fractal': [('cnm_h243', '杨辉三角的性质')],
    'euler-formula-polyhedron': [('cnm_050', '立体图形与平面图形')],
    'bridges-of-konigsberg-euler-path': [('cnm_050', '立体图形与平面图形')],
    'ramsey-theory-party-problem': [('cnm_h230', '分类加法计数原理')],
    'manhattan-taxicab-geometry': [('cnm_p078', '周长')],
    'cavalieri-zu-geng-principle': [('cnm_p207', '圆柱的体积')],
    'bird-head-model-geometry': [('cnm_273', '相似三角形的基本模型')],
    'butterfly-model-geometry': [('cnm_273', '相似三角形的基本模型')],
    'swallowtail-model-geometry': [('cnm_273', '相似三角形的基本模型')],
    'kite-quadrilateral-geometry': [('cnm_273', '相似三角形的基本模型')],
    'boomerang-arrowhead-angle': [('cnm_p232', '平角、周角和角的分类')],
    'pascals-hexagon-conic': [('cnm_273', '相似三角形的基本模型')],
    'buoyancy-archimedes': [('cnm_p207', '圆柱的体积')],
    'farey-sequence-mediant': [('cnm_p169', '分数的大小比较')],
    'radiant-number-array-puzzle': [('cnm_p293', '幻方')],
    'magic-hexagon-puzzle': [('cnm_p293', '幻方')],
    'defining-new-operations': [('cnm_027', '列代数式')],
    'three-set-venn-diagram': [('cnm_p081', '集合图里的重叠')],
    'frog-jumping-probability': [('cnm_h244', '条件概率')],
    'cube-hole-drilling-surface-area': [('cnm_p161', '长方体的表面积')],
    # --- 2026-12 批次：10 个新知识点 ---
    'carry-plus-eight-seven-six': [('cnm_p021', '8、7、6加几')],
    'teen-minus-nine': [('cnm_p025', '十几减9')],
    'teen-minus-eight-seven-six': [('cnm_p026', '十几减8、7、6')],
    'tens-and-ones': [('cnm_p017', '十位和个位')],
    'recognizing-numbers-11-20': [('cnm_p016', '11～20各数的认识')],
    'recognizing-rmb': [('cnm_p036', '认识人民币')],
    'understanding-multiples': [('cnm_p073', '倍的认识')],
    'area-and-area-units': [('cnm_p088', '面积和面积单位')],
    'recognizing-decimals': [('cnm_p093', '认识小数')],
    'line-ray-segment': [('cnm_p099', '线段、射线、直线的概念')],
    # --- 2026-12 本地模型协作批次：5 个一/二年级核心课标知识点 ---
    'cardinal-and-ordinal-numbers': [('cnm_p003', '几和第几')],
    'recognizing-3d-shapes': [('cnm_p014', '认识长方体、正方体、圆柱和球')],
    'recognizing-2d-shapes': [('cnm_p023', '认识平面图形')],
    'measuring-centimeters': [('cnm_p040', '认识厘米及用厘米量')],
    'meaning-of-division': [('cnm_p043', '除法的意义')],
    # --- 2026-12 本地模型协作第 2 批：5 个三/四年级核心课标知识点 ---
    'acute-right-obtuse-angles': [('cnm_p101', '直角、锐角、钝角')],
    'rectangle-square-area': [('cnm_p089', '长方形和正方形的面积')],
    'same-denominator-fractions': [('cnm_p080', '同分母分数的加减法')],
    'triangle-inequality': [('cnm_p123', '三角形的三边关系')],
    'triangle-angle-sum': [('cnm_p124', '三角形的内角和')],
    # --- 2026-12 本地模型协作第 3 批：5 个四/五年级核心课标知识点 ---
    'angle-measurement-protractor': [('cnm_p100', '角的度量')],
    'axial-symmetry-folding': [('cnm_p127', '轴对称')],
    'decimal-point-shift': [('cnm_p120', '小数点移动引起的大小变化')],
    'equivalent-fractions-property': [('cnm_p167', '分数的基本性质')],
    'trapezoid-area-derivation': [('cnm_p149', '梯形的面积')],
    # --- 2026-12 本地模型协作第 4 批：5 个五/六年级核心课标知识点 ---
    'unlike-denominator-fractions': [('cnm_p173', '异分母分数加减')],
    'ordered-pair-coordinates': [('cnm_p136', '用有序数对确定位置')],
    'circle-circumference-pi': [('cnm_p190', '圆的周长')],
    'fraction-multiplication-grid': [('cnm_p178', '一个数乘分数')],
    'negative-numbers-numberline': [('cnm_p201', '认识负数')],
    # --- 2026-12 本地模型协作第 5 批：5 个六年级核心课标知识点 ---
    'fraction-division-reciprocal': [('cnm_p183', '分数除法')],
    'percentage-meaning-grid': [('cnm_p194', '百分数的意义')],
    'proportion-cross-product': [('cnm_p210', '比例的意义和基本性质')],
    'direct-proportion-graph': [('cnm_p213', '正比例')],
    'inverse-proportion-curve': [('cnm_p214', '反比例')],
    # --- 2026-12 本地模型协作第 6 批：5 个三~五年级核心课标知识点 ---
    'eight-compass-directions': [('cnm_p082', '东北、东南、西北、西南')],
    'quotient-invariance-law': [('cnm_p107', '商不变的规律')],
    'cuboid-volume-blocks': [('cnm_p163', '长方体和正方体的体积')],
    'geometric-rotation-90': [('cnm_p171', '旋转')],
    'dividing-by-decimal': [('cnm_p138', '一个数除以小数')],
    # --- 2026-12 本地模型协作第 7 批：6 个一~四年级核心课标知识点 ---
    'tangram-shapes-puzzle': [('cnm_p255', '七巧板')],
    'knowing-meters': [('cnm_p041', '认识米及用米量')],
    'line-segment-basics': [('cnm_p265', '认识线段')],
    'meaning-of-multiplication': [('cnm_p038', '乘法的初步认识')],
    'multiply-add-subtract': [('cnm_p057', '乘加、乘减')],
    'division-with-remainder': [('cnm_p051', '用口诀求商和余数')],
    'multiplication-table-7-to-9': [('cnm_p042', '7～9的乘法口诀')],
    'quotient-by-multiplication-table': [('cnm_p046', '用2～6的乘法口诀求商')],
    'numbers-within-1000': [('cnm_p053', '1000以内数的认识')],
    'comparing-numbers-10000': [('cnm_p054', '万以内数的大小比较')],
    'classification-and-sorting': [('cnm_p037', '分类与整理')],
    'time-units-hms': [('cnm_p062', '时、分、秒的进率')],
    'composition-of-10000': [('cnm_p055', '万以内数的组成')],
    'addition-subtraction-relations': [('cnm_p220', '加减法各部分间的关系')],
    'multiplication-division-relations': [('cnm_p219', '数量间的乘除关系')],
    'hundreds-tens-addition': [('cnm_p064', '几百几十的口算加法')],
    'quotient-table-7-to-9': [('cnm_p044', '用7～9的乘法口诀求商')],
    'remainder-division-applications': [('cnm_p052', '有余数除法的应用')],
    'hundreds-tens-subtraction': [('cnm_p065', '几百几十的口算减法')],
    'addition-estimation': [('cnm_p066', '加法的估算')],
    'body-rulers-measurement': [('cnm_p045', '寻找、测量、运用身体尺')],
    'three-digit-addition-carry': [('cnm_p071', '加法')],
    'three-digit-subtraction-borrow': [('cnm_p072', '减法')],
    'hierarchical-classification': [('cnm_p261', '逐层分类')],
    'multiplication-shopping-problems': [('cnm_p262', '用乘法解决购物问题')],
    'two-step-linked-problems': [('cnm_p268', '解决连续两问的问题')],
    'reading-time-minutes': [('cnm_p061', '认识时间')],
    'numbers-within-10000': [('cnm_p269', '10000以内数的认识')],
    'whole-hundreds-thousands-add-sub': [('cnm_p270', '简单的加、减法')],
    'choosing-add-or-multiply': [('cnm_p048', '选择一种运算解决问题')],
    'campus-guide-route': [('cnm_p267', '设计导游路线')],
    'equal-sharing-division': [('cnm_p264', '平均分（等分）')],
    'equal-grouping-division': [('cnm_p263', '平均分（包含）')],
    'basic-division-applications': [('cnm_p047', '除法的基本应用')],
    'mul-div-mixed-problems': [('cnm_p298', '表内乘、除法综合运用')],
    'length-estimation-solving': [('cnm_p266', '用估量解决问题')],
    'elapsed-time-daily-story': [('cnm_p063', '我与时间的故事')],
    'my-time-book-schedule': [('cnm_p273', '我的时间小书')],
    'math-comic-storytelling': [('cnm_p272', '连环画分享会')],
    'mass-units-gram-kilogram': [('cnm_p056', '认识质量单位')],
    'area-units-conversion': [('cnm_p090', '面积单位间的进率')],
    'mass-unit-ton': [('cnm_p070', '吨的认识')],
    'kilometer-unit-conversion': [('cnm_p069', '千米的认识及单位换算')],
    'rectangle-square-properties': [('cnm_p077', '长方形和正方形的特征')],
    'comparing-simple-fractions': [('cnm_p227', '简单的分数大小比较')],
    'simple-decimal-add-sub': [('cnm_p094', '简单的小数加、减法')],
    'mixed-operations-order': [('cnm_p223', '同级运算与两级运算')],
    'multiply-with-zeros': [('cnm_p075', '因数中间或末尾有0的乘法')],
    'understanding-one-half': [('cnm_p278', '认识二分之一')],
    'comparing-decimals': [('cnm_p284', '小数的大小比较')],
    'understanding-angles': [('cnm_p225', '角的认识')],
    'vertical-multiplication-1digit': [('cnm_p074', '笔算乘法')],
    'vertical-division-1digit': [('cnm_p083', '笔算除法')],
    'mental-multiplication-1digit': [('cnm_p275', '口算乘法')],
    'mental-division-1digit': [('cnm_p282', '口算除法')],
    'calendar-year-month-day': [('cnm_p091', '年历中的秘密')],
    'length-units-mm-dm-km': [('cnm_p067', '毫米的认识'), ('cnm_p068', '分米的认识及单位换算')],
    'order-of-operations-parentheses': [('cnm_p058', '含有小括号的两级运算')],
    'outfit-combinations-pairing': [('cnm_p095', '搭配问题')],
    'perpendicular-lines-distance': [('cnm_p103', '垂直')],
}

# 自动匹配阈值
AUTO_THRESHOLD = 70


def parse_frontmatter(md_path: Path) -> dict:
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
        m = re.match(r'^\s+-\s+(.*)', line)
        if m and current_key:
            if not isinstance(result.get(current_key), list):
                result[current_key] = []
            result[current_key].append(m.group(1).strip())
            continue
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


def normalize(s: str) -> str:
    s = re.sub(r'[\s：:（）()「」《》、，,。．·\-—_]', '', s)
    for suffix in ['问题', '推导', '初步', '概念', '方法', '应用', '入门', '基础']:
        s = s.replace(suffix, '')
    return s


def extract_grade_number(grade_str: str):
    cn_nums = {'一': 1, '二': 2, '三': 3, '四': 4, '五': 5, '六': 6,
               '七': 7, '八': 8, '九': 9, '十': 10}
    m = re.search(r'([一二三四五六七八九十])年级', grade_str or '')
    if m:
        return cn_nums.get(m.group(1))
    m = re.search(r'(\d+)\s*年级', grade_str or '')
    if m:
        return int(m.group(1))
    return None


def auto_match(md_info: dict, taxonomy_topics: list) -> list:
    """自动匹配，返回 [(score, tid, name)]"""
    title = md_info.get('title', '')
    tags = md_info.get('tags', [])
    if isinstance(tags, str):
        tags = [tags]
    md_grade = extract_grade_number(md_info.get('grade', ''))
    title_norm = normalize(title)

    candidates = []
    for t in taxonomy_topics:
        tid, tname, tgrade = t['id'], t['name'], t['grade']
        tname_norm = normalize(tname)
        if not tname_norm:
            continue
        score = 0
        if tname_norm in title_norm or title_norm in tname_norm:
            score += 50
        for tag in tags:
            tag_norm = normalize(str(tag))
            if tag_norm and len(tag_norm) >= 2:
                if tag_norm in tname_norm or tname_norm in tag_norm:
                    score += 30
                    break
        if md_grade and tgrade and abs(md_grade - tgrade) <= 1:
            score += 10
        keywords = re.findall(r'[\u4e00-\u9fff]{2,4}', title)
        for kw in keywords:
            if kw in tname_norm and len(kw) >= 2:
                score += 5
        if score >= AUTO_THRESHOLD:
            candidates.append((score, tid, tname))
    candidates.sort(key=lambda x: -x[0])
    return candidates


def main():
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()

    # 重置状态，确保每次运行结果幂等且不被历史脏数据污染
    cursor.execute("UPDATE topics SET status='pending', slug=NULL, notes=NULL")

    # 读取 taxonomy
    cursor.execute("SELECT id, name, grade FROM topics")
    taxonomy_topics = [{'id': r[0], 'name': r[1], 'grade': r[2]} for r in cursor.fetchall()]
    tid_to_name = {t['id']: t['name'] for t in taxonomy_topics}

    # 读取所有 md
    md_files = sorted(CONTENT_DIR.glob("*.md"))
    md_by_slug = {f.stem: f for f in md_files}
    print(f"md 文件数: {len(md_files)}")

    applied = 0
    locked_tids = set()
    matched_slugs = set()

    # 1. 按 MANUAL_MAP 声明顺序优先写入（靠前的高置信度主专题锁定 tid，防止被后续相关专题覆盖）
    for slug, mappings in MANUAL_MAP.items():
        if slug not in md_by_slug:
            continue
        matched_slugs.add(slug)
        for tid, note in mappings:
            if tid in tid_to_name and tid not in locked_tids:
                cursor.execute("""
                    UPDATE topics SET status='completed', slug=?, notes=?
                    WHERE id=?
                """, (slug, f'手工映射: {note}', tid))
                locked_tids.add(tid)
                applied += 1

    # 2. 对未在 MANUAL_MAP 中的 md 执行自动匹配（仅匹配仍处于 pending 状态的 tid）
    unmatched = []
    for md_file in md_files:
        slug = md_file.stem
        if slug in matched_slugs:
            continue
        fm = parse_frontmatter(md_file)
        title = fm.get('title', '')

        candidates = [c for c in auto_match(fm, taxonomy_topics) if c[1] not in locked_tids]
        if candidates:
            score, tid, tname = candidates[0]
            cursor.execute("""
                UPDATE topics SET status='completed', slug=?, notes=?
                WHERE id=? AND status='pending'
            """, (slug, f'自动匹配({score}分)', tid))
            locked_tids.add(tid)
            applied += 1
        else:
            unmatched.append((slug, title))

    conn.commit()
    print(f"✓ 应用匹配: {applied} 条")
    print(f"✓ 未匹配 md: {len(unmatched)} 个")
    if unmatched:
        print("\n未匹配清单:")
        for slug, title in unmatched:
            print(f"  - {slug}: {title}")

    # 统计
    cursor.execute("SELECT COUNT(*) FROM topics WHERE status='completed'")
    completed = cursor.fetchone()[0]
    cursor.execute("SELECT COUNT(*) FROM topics")
    total = cursor.fetchone()[0]
    print(f"\n进度: {completed}/{total} ({completed/total*100:.1f}%)")

    # 生成报告
    generate_report(conn)
    conn.close()


def generate_report(conn):
    cursor = conn.cursor()
    cursor.execute("SELECT COUNT(*) FROM topics")
    total = cursor.fetchone()[0]
    cursor.execute("SELECT COUNT(*) FROM topics WHERE status='completed'")
    completed = cursor.fetchone()[0]
    cursor.execute("SELECT COUNT(*) FROM topics WHERE status='pending'")
    pending = cursor.fetchone()[0]

    lines = ["# 讲明白知识点编写进度报告\n"]
    lines.append(f"生成时间: {datetime.now().strftime('%Y-%m-%d %H:%M')}\n")
    lines.append(f"总知识点: {total} | 已编写: {completed} ({completed/total*100:.1f}%) | 待编写: {pending}\n")

    # 按年级统计
    lines.append("\n## 按年级统计\n")
    lines.append("| 年级 | 总数 | 已编写 | 待编写 | 完成率 |")
    lines.append("|------|------|--------|--------|--------|")
    cursor.execute("""
        SELECT grade, COUNT(*) as total,
               SUM(CASE WHEN status='completed' THEN 1 ELSE 0 END) as done
        FROM topics GROUP BY grade ORDER BY grade
    """)
    for grade, tot, done in cursor.fetchall():
        pct = done / tot * 100 if tot else 0
        lines.append(f"| {grade} | {tot} | {done} | {tot-done} | {pct:.0f}% |")

    # 按领域统计
    lines.append("\n## 按领域统计\n")
    lines.append("| 领域 | 总数 | 已编写 | 待编写 | 完成率 |")
    lines.append("|------|------|--------|--------|--------|")
    cursor.execute("""
        SELECT domain, COUNT(*) as total,
               SUM(CASE WHEN status='completed' THEN 1 ELSE 0 END) as done
        FROM topics GROUP BY domain ORDER BY total DESC
    """)
    for domain, tot, done in cursor.fetchall():
        pct = done / tot * 100 if tot else 0
        lines.append(f"| {domain} | {tot} | {done} | {tot-done} | {pct:.0f}% |")

    # 已编写清单
    lines.append("\n## 已编写知识点\n")
    cursor.execute("""
        SELECT id, name, grade, slug FROM topics
        WHERE status='completed' ORDER BY grade, id
    """)
    for tid, name, grade, slug in cursor.fetchall():
        lines.append(f"- [{name}]({slug}.md) (`{tid}`, 年级{grade})")

    # 待编写清单（按年级）
    lines.append("\n## 待编写知识点\n")
    cursor.execute("""
        SELECT id, name, grade, domain, chapter FROM topics
        WHERE status='pending' ORDER BY grade, domain, id
    """)
    current_grade = None
    for tid, name, grade, domain, chapter in cursor.fetchall():
        if grade != current_grade:
            lines.append(f"\n### 年级 {grade}\n")
            current_grade = grade
        lines.append(f"- **{name}** (`{tid}`) — {domain} / {chapter}")

    REPORT_FILE.write_text('\n'.join(lines), encoding='utf-8')
    print(f"✓ 报告已写入: {REPORT_FILE}")


if __name__ == '__main__':
    main()