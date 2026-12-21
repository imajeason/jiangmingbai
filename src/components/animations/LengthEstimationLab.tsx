'use client';

import React, { useState } from 'react';
import { RotateCcw, Sparkles } from 'lucide-react';
import styles from '@/styles/animations.module.css';

interface EstQuestion {
  icon: string;
  btnLabel: string;
  obj: string;
  num: number;
  ans: '厘米' | '米';
  cmDesc: string;
  mDesc: string;
  hint: string;
  wrong: string;
}

const QUESTIONS: EstQuestion[] = [
  {
    icon: '🚩',
    btnLabel: '🚩 旗杆 13',
    obj: '校园旗杆高',
    num: 13,
    ans: '米',
    cmDesc: '13厘米比一拃(15cm)还矮，旗杆怎么可能比手掌短！',
    mDesc: '13米 ≈ 10个小朋友叠高，正好高高耸立在操场！',
    hint: '13米 ≈ 10个小朋友叠起来的高度，合理！',
    wrong: '哈哈！13厘米比手掌还矮，那成牙签旗啦！',
  },
  {
    icon: '📖',
    btnLabel: '📖 数学书 18',
    obj: '数学书宽',
    num: 18,
    ans: '厘米',
    cmDesc: '18厘米 ≈ 一支铅笔的长度，刚好放进书包！',
    mDesc: '18米 ≈ 6层教学楼高，谁背得动这么大的书！',
    hint: '18厘米和一支新铅笔差不多长，正好放进书包！',
    wrong: '哈哈！18米比6层楼还高，巨人也翻不动呀！',
  },
  {
    icon: '🚪',
    btnLabel: '🚪 教室门 2',
    obj: '教室门高',
    num: 2,
    ans: '米',
    cmDesc: '2厘米只有两根手指并排宽，小蚂蚁都嫌挤！',
    mDesc: '2米比二年级小朋友(1米30)高一截，进出正好！',
    hint: '小朋友高约1米30厘米，教室门高2米刚好不碰头！',
    wrong: '2厘米只有两根手指宽，连小猫咪都钻不进去哦！',
  },
  {
    icon: '🧽',
    btnLabel: '🧽 橡皮 4',
    obj: '一块橡皮长',
    num: 4,
    ans: '厘米',
    cmDesc: '4厘米 ≈ 4根手指并排宽，刚好捏在手里擦字！',
    mDesc: '4米比一辆小汽车还长，文具盒可装不下！',
    hint: '4根手指并排大约就是4厘米，正好握在手里！',
    wrong: '4米比小汽车还长，得开卡车来拉这块橡皮啦！',
  },
  {
    icon: '🛏️',
    btnLabel: '🛏️ 床长 200（易错）',
    obj: '一张单人床长',
    num: 200,
    ans: '厘米',
    cmDesc: '200厘米 = 2米！注意数字是200不是2哦！',
    mDesc: '200米 = 半个操场跑道，睡醒滚下床要跑30秒！',
    hint: '避坑成功！200厘米正好等于2米，数大要配小单位！',
    wrong: '小心数字陷阱！200米有半个操场长，200厘米才是2米！',
  },
  {
    icon: '🌳',
    btnLabel: '🌳 大树 8',
    obj: '操场边的大树高',
    num: 8,
    ans: '米',
    cmDesc: '8厘米还没手掌长，那是刚发芽的小草苗！',
    mDesc: '8米 ≈ 快3层楼高，枝繁叶茂好乘凉！',
    hint: '一层楼约3米，8米差不多有两三层楼高！',
    wrong: '8厘米还没铅笔一半长，那可算不上大树哦！',
  },
];

export default function LengthEstimationLab() {
  const [qi, setQi] = useState(0);
  const [picked, setPicked] = useState<'厘米' | '米' | null>(null);
  const q = QUESTIONS[qi];
  const ok = picked !== null && picked === q.ans;
  const done = picked !== null;

  const go = (i: number) => {
    setQi(i);
    setPicked(null);
  };

  return (
    <div className={styles.labContainer}>
      <div className={styles.labToolbar}>
        <Sparkles size={20} color="#d97706" />
        <span style={{ fontWeight: 700, fontSize: 16, color: '#92400e' }}>用估量解决问题 · 厘米还是米大挑战</span>
        <button className={styles.controlBtn} onClick={() => setPicked(null)}>
          <RotateCcw size={14} /> 重选本题
        </button>
      </div>

      <div className={styles.canvasWrapper}>
        <svg viewBox="0 0 720 420" width="100%" style={{ background: '#f8fafc', borderRadius: 12, display: 'block' }}>
          {/* Question header */}
          <rect x={24} y={12} width={672} height={58} rx={14} fill="#eff6ff" stroke="#93c5fd" strokeWidth={2} />
          <text x={360} y={49} textAnchor="middle" fontSize={25} fontWeight={900} fill="#1e3a8a">
            {`${q.icon} ${q.obj} ${q.num}（ ${done ? q.ans : '？'} ）`}
          </text>

          {/* Left card: 选厘米 */}
          <g onClick={() => setPicked('厘米')} style={{ cursor: 'pointer' }}>
            <rect
              x={24}
              y={84}
              width={324}
              height={196}
              rx={12}
              fill={done && picked === '厘米' ? (ok ? '#dcfce7' : '#fee2e2') : '#ffffff'}
              stroke={done && picked === '厘米' ? (ok ? '#22c55e' : '#ef4444') : '#93c5fd'}
              strokeWidth={2}
            />
            <text x={186} y={110} textAnchor="middle" fontSize={15.5} fontWeight={800} fill="#1d4ed8">
              📏 选「厘米 (cm)」参照对比
            </text>

            {/* Finger / palm visual */}
            <rect x={44} y={128} width={38} height={52} rx={8} fill="#fde68a" stroke="#f59e0b" strokeWidth={1.5} />
            {[0, 1, 2, 3].map((i) => (
              <rect key={i} x={48 + i * 8} y={118} width={6} height={18} rx={3} fill="#fcd34d" stroke="#f59e0b" strokeWidth={1} />
            ))}
            <text x={63} y={194} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="#92400e">
              手指宽≈1cm
            </text>

            {/* Mini ruler */}
            <rect x={106} y={142} width={220} height={24} rx={4} fill="#fef9c3" stroke="#eab308" strokeWidth={1.5} />
            {Array.from({ length: 11 }, (_, i) => (
              <g key={i}>
                <line x1={116 + i * 20} y1={142} x2={116 + i * 20} y2={152} stroke="#92400e" strokeWidth={1.2} />
                <text x={116 + i * 20} y={163} textAnchor="middle" fontSize={8.5} fill="#78350f">
                  {i * 2}
                </text>
              </g>
            ))}
            <text x={216} y={182} textAnchor="middle" fontSize={10.5} fontWeight={600} fill="#64748b">
              学生直尺总长 20 厘米
            </text>

            {/* Description box */}
            <rect x={36} y={208} width={300} height={58} rx={8} fill="#f8fafc" stroke="#e2e8f0" strokeWidth={1.2} />
            <text x={186} y={232} textAnchor="middle" fontSize={12} fontWeight={700} fill="#334155">
              {done ? q.cmDesc.slice(0, 18) : `想象一下：${q.num} 厘米有多长？`}
            </text>
            <text x={186} y={252} textAnchor="middle" fontSize={12} fontWeight={700} fill="#334155">
              {done ? q.cmDesc.slice(18) : '点此卡片或下方按钮选择「厘米」'}
            </text>
          </g>

          {/* Right card: 选米 */}
          <g onClick={() => setPicked('米')} style={{ cursor: 'pointer' }}>
            <rect
              x={372}
              y={84}
              width={324}
              height={196}
              rx={12}
              fill={done && picked === '米' ? (ok ? '#dcfce7' : '#fee2e2') : '#ffffff'}
              stroke={done && picked === '米' ? (ok ? '#22c55e' : '#ef4444') : '#fca5a5'}
              strokeWidth={2}
            />
            <text x={534} y={110} textAnchor="middle" fontSize={15.5} fontWeight={800} fill="#dc2626">
              🏢 选「米 (m)」参照对比
            </text>

            {/* Kid stick figure */}
            <circle cx={434} cy={136} r={11} fill="#fcd34d" stroke="#d97706" strokeWidth={1.5} />
            <line x1={434} y1={147} x2={434} y2={174} stroke="#d97706" strokeWidth={2.5} />
            <line x1={420} y1={156} x2={448} y2={156} stroke="#d97706" strokeWidth={2} />
            <line x1={434} y1={174} x2={424} y2={190} stroke="#d97706" strokeWidth={2} />
            <line x1={434} y1={174} x2={444} y2={190} stroke="#d97706" strokeWidth={2} />
            <text x={434} y={203} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="#92400e">
              小朋友≈1.3m
            </text>

            {/* Building visual */}
            <rect x={516} y={122} width={54} height={68} rx={4} fill="#fecaca" stroke="#ef4444" strokeWidth={1.5} />
            {[0, 1].map((r) =>
              [0, 1].map((c) => (
                <rect key={`${r}-${c}`} x={524 + c * 22} y={130 + r * 26} width={14} height={16} rx={2} fill="#fef3c7" stroke="#f59e0b" strokeWidth={0.8} />
              ))
            )}
            <text x={543} y={203} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="#b91c1c">
              1层楼≈3m
            </text>

            {/* Door visual */}
            <rect x={612} y={132} width={34} height={58} rx={3} fill="#dbeafe" stroke="#2563eb" strokeWidth={1.5} />
            <circle cx={640} cy={162} r={2.5} fill="#1d4ed8" />
            <text x={629} y={203} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="#1d4ed8">
              门高≈2m
            </text>

            {/* Description box */}
            <rect x={384} y={208} width={300} height={58} rx={8} fill="#f8fafc" stroke="#e2e8f0" strokeWidth={1.2} />
            <text x={534} y={232} textAnchor="middle" fontSize={12} fontWeight={700} fill="#334155">
              {done ? q.mDesc.slice(0, 18) : `想象一下：${q.num} 米有多长？`}
            </text>
            <text x={534} y={252} textAnchor="middle" fontSize={12} fontWeight={700} fill="#334155">
              {done ? q.mDesc.slice(18) : '点此卡片或下方按钮选择「米」'}
            </text>
          </g>

          {/* Feedback banner */}
          {done ? (
            <g>
              <rect
                x={24}
                y={292}
                width={672}
                height={62}
                rx={12}
                fill={ok ? '#dcfce7' : '#fef3c7'}
                stroke={ok ? '#22c55e' : '#f59e0b'}
                strokeWidth={2}
              />
              <text x={360} y={317} textAnchor="middle" fontSize={17} fontWeight={900} fill={ok ? '#15803d' : '#b45309'}>
                {ok ? `🎉 答对啦！正确答案就是「${q.ans}」！` : `😅 再想想哦！正确答案应该是「${q.ans}」`}
              </text>
              <text x={360} y={341} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={ok ? '#166534' : '#92400e'}>
                {ok ? q.hint : q.wrong}
              </text>
            </g>
          ) : (
            <g>
              <rect x={24} y={292} width={672} height={62} rx={12} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.5} strokeDasharray="6 3" />
              <text x={360} y={328} textAnchor="middle" fontSize={15} fontWeight={700} fill="#64748b">
                👆 先用参照物比一比，再点击「厘米」或「米」揭晓答案！
              </text>
            </g>
          )}

          {/* Bottom reference ruler bar */}
          <rect x={24} y={368} width={672} height={38} rx={10} fill="#ede9fe" stroke="#a78bfa" strokeWidth={1.4} />
          <text x={360} y={392} textAnchor="middle" fontSize={13} fontWeight={800} fill="#5b21b6">
            黄金参照物：手指宽≈1厘米 ｜ 一拃≈15厘米 ｜ 身高≈1米30厘米 ｜ 教室门≈2米 ｜ 1米 = 100厘米
          </text>
        </svg>

        {/* Controls below SVG */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 10 }}>
          {QUESTIONS.map((item, i) => (
            <button
              key={item.btnLabel}
              className={`${styles.controlBtn} ${i === qi ? styles.controlBtnActive : ''}`}
              onClick={() => go(i)}
            >
              {item.btnLabel}
            </button>
          ))}
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 8 }}>
          <button
            className={`${styles.controlBtn} ${picked === '厘米' ? styles.controlBtnActive : ''}`}
            onClick={() => setPicked('厘米')}
          >
            选「厘米 (cm)」
          </button>
          <button
            className={`${styles.controlBtn} ${picked === '米' ? styles.controlBtnActive : ''}`}
            onClick={() => setPicked('米')}
          >
            选「米 (m)」
          </button>
          {qi < QUESTIONS.length - 1 && (
            <button className={styles.controlBtn} onClick={() => go(qi + 1)}>
              下一题 →
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
