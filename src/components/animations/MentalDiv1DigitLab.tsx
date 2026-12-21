'use client';

import React, { useState } from 'react';
import { Sparkles, RotateCcw } from 'lucide-react';
import styles from '@/styles/animations.module.css';

interface DivStep {
  l1: string;
  l2: string;
  hi?: boolean;
}

interface MentalDivQ {
  btnLabel: string;
  title: string;
  expr: string;
  ans: number;
  unit: string;
  groups: number[];
  gLabel: string;
  steps: DivStep[];
  tip: string;
}

const QS: MentalDivQ[] = [
  {
    btnLabel: '60 ÷ 3',
    title: '整十数除以一位数',
    expr: '60 ÷ 3 = 20',
    ans: 20,
    unit: '十',
    groups: [2, 2, 2],
    gLabel: '每份 2 个十 = 20',
    steps: [
      { l1: '把 60 看作 6 个十', l2: '6个十 ÷ 3 = 2个十 = 20' },
      { l1: '想乘法算除法', l2: '20 × 3 = 60 ✓' },
    ],
    tip: '先看有几个十，再平均分！',
  },
  {
    btnLabel: '120 ÷ 3',
    title: '几百几十除以一位数',
    expr: '120 ÷ 3 = 40',
    ans: 40,
    unit: '十',
    groups: [4, 4, 4],
    gLabel: '每份 4 个十 = 40',
    steps: [
      { l1: '1 不够除 3 → 把 120 看作 12 个十', l2: '12个十 ÷ 3 = 4个十 = 40' },
      { l1: '想乘法算除法', l2: '40 × 3 = 120 ✓' },
    ],
    tip: '首位不够除，看前两位转化成“几个十”！',
  },
  {
    btnLabel: '200 ÷ 4（易错）',
    title: '首位不够除 · 易错王 ⚠️',
    expr: '200 ÷ 4 = 50',
    ans: 50,
    unit: '十',
    groups: [5, 5, 5, 5],
    gLabel: '每份 5 个十 = 50',
    steps: [
      { l1: '2 ÷ 4 不够除！把 200 看作 20 个十', l2: '20个十 ÷ 4 = 5个十 = 50', hi: true },
      { l1: '⚠️ 绝不是 500！', l2: '因为 20 借走了 1 个 0，商末尾只剩 1 个 0', hi: true },
    ],
    tip: '⚠️ 200÷4=50 不是 500，别多写一个 0！',
  },
  {
    btnLabel: '66 ÷ 3（拆分法）',
    title: '几十几除以一位数',
    expr: '66 ÷ 3 = 22',
    ans: 22,
    unit: '',
    groups: [],
    gLabel: '',
    steps: [
      { l1: '把 66 拆成 60 + 6', l2: '先算 60 ÷ 3 = 20，再算 6 ÷ 3 = 2' },
      { l1: '把两份商合起来', l2: '20 + 2 = 22（验算：22 × 3 = 66 ✓）' },
    ],
    tip: '几十几除以一位数：先拆整十和个位，分别除完再相加！',
  },
];

export default function MentalDiv1DigitLab() {
  const [qi, setQi] = useState(2); // 默认展示最易错的 200 ÷ 4
  const [showSteps, setShowSteps] = useState(true);
  const q = QS[qi];

  return (
    <div className={styles.labContainer}>
      <div className={styles.labToolbar}>
        <Sparkles size={18} color="#0284c7" />
        <span style={{ fontWeight: 700, fontSize: 16, color: '#0369a1' }}>口算除法 · 计数单位转化实验室</span>
        <span style={{ fontSize: 12.5, color: '#64748b', marginLeft: 'auto', fontWeight: 600 }}>{q.title}</span>
      </div>

      <div className={styles.canvasWrapper}>
        <svg viewBox="0 0 720 420" width="100%" style={{ background: '#f8fafc', borderRadius: 12, display: 'block' }}>
          <defs>
            <marker id="mdivArrow" viewBox="0 0 10 10" refX={8} refY={5} markerWidth={6} markerHeight={6} orient="auto">
              <path d="M0,0 L10,5 L0,10 Z" fill="#0284c7" />
            </marker>
          </defs>

          {/* Top equation */}
          <rect x={160} y={12} width={400} height={46} rx={12} fill="#eff6ff" stroke="#93c5fd" strokeWidth={1.8} />
          <text x={360} y={42} textAnchor="middle" fontSize={25} fontWeight={900} fill="#1e3a8a">
            {q.expr}
          </text>

          {/* Visual grouping or split */}
          {q.groups.length > 0 ? (
            <>
              <text x={360} y={80} textAnchor="middle" fontSize={13} fontWeight={700} fill="#475569">
                {`把 ${q.expr.split('÷')[0].trim()} 平均分成 ${q.groups.length} 份，每份分到几捆（几个十）？`}
              </text>
              {q.groups.map((cnt, gi) => {
                const nG = q.groups.length;
                const gap = 14;
                const boxW = (672 - (nG - 1) * gap) / nG;
                const bx = 24 + gi * (boxW + gap);
                const chipW = Math.min(26, Math.floor((boxW - 24 - (cnt - 1) * 5) / cnt));
                const totalChipsW = cnt * chipW + (cnt - 1) * 5;
                const chipStartX = bx + (boxW - totalChipsW) / 2;

                return (
                  <g key={gi}>
                    <rect x={bx} y={92} width={boxW} height={134} rx={12} fill="#ffffff" stroke="#93c5fd" strokeWidth={1.8} />
                    <text x={bx + boxW / 2} y={112} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#64748b">
                      {`第 ${gi + 1} 份`}
                    </text>
                    {Array.from({ length: cnt }, (_, ci) => (
                      <g key={ci}>
                        <rect
                          x={chipStartX + ci * (chipW + 5)}
                          y={122}
                          width={chipW}
                          height={46}
                          rx={5}
                          fill="#60a5fa"
                          stroke="#2563eb"
                          strokeWidth={1.2}
                        />
                        <text
                          x={chipStartX + ci * (chipW + 5) + chipW / 2}
                          y={149}
                          textAnchor="middle"
                          fontSize={11}
                          fontWeight={800}
                          fill="#ffffff"
                        >
                          {q.unit}
                        </text>
                      </g>
                    ))}
                    <text x={bx + boxW / 2} y={208} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#1d4ed8">
                      {q.gLabel}
                    </text>
                  </g>
                );
              })}
            </>
          ) : (
            <g>
              <rect x={44} y={88} width={270} height={138} rx={14} fill="#fef3c7" stroke="#f59e0b" strokeWidth={2} />
              <text x={179} y={124} textAnchor="middle" fontSize={16} fontWeight={800} fill="#92400e">
                先把 66 拆成两部分
              </text>
              <text x={179} y={164} textAnchor="middle" fontSize={26} fontWeight={900} fill="#b45309">
                60 + 6
              </text>
              <text x={179} y={200} textAnchor="middle" fontSize={13} fontWeight={700} fill="#a16207">
                整十数 60 ＋ 个位数 6
              </text>

              <line x1={322} y1={156} x2={394} y2={156} stroke="#0284c7" strokeWidth={2.6} markerEnd="url(#mdivArrow)" />

              <rect x={404} y={88} width={270} height={138} rx={14} fill="#dbeafe" stroke="#3b82f6" strokeWidth={2} />
              <text x={539} y={120} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e40af">
                分别除以 3 再相加
              </text>
              <text x={539} y={154} textAnchor="middle" fontSize={18} fontWeight={800} fill="#1d4ed8">
                60 ÷ 3 = 20
              </text>
              <text x={539} y={182} textAnchor="middle" fontSize={18} fontWeight={800} fill="#1d4ed8">
                6 ÷ 3 = 2
              </text>
              <text x={539} y={210} textAnchor="middle" fontSize={16} fontWeight={900} fill="#15803d">
                20 + 2 = 22 ✓
              </text>
            </g>
          )}

          {/* Steps card */}
          {showSteps && (
            <g>
              <rect x={24} y={244} width={672} height={96} rx={12} fill="#f0fdf4" stroke="#86efac" strokeWidth={1.8} />
              <text x={44} y={270} fontSize={13} fontWeight={800} fill="#166534">
                📝 口算转化过程
              </text>
              {q.steps.map((s, si) => (
                <text
                  key={si}
                  x={44}
                  y={298 + si * 28}
                  fontSize={14}
                  fontWeight={s.hi ? 800 : 700}
                  fill={s.hi ? '#dc2626' : '#15803d'}
                >
                  {`${si + 1}. ${s.l1}  →  ${s.l2}`}
                </text>
              ))}
            </g>
          )}

          {/* Bottom answer & pitfall bar */}
          <rect x={24} y={356} width={672} height={46} rx={10} fill="#fefce8" stroke="#facc15" strokeWidth={1.6} />
          <text x={360} y={384} textAnchor="middle" fontSize={14} fontWeight={800} fill="#854d0e">
            {`✅ 得数：${q.ans} ｜ ${q.tip}`}
          </text>
        </svg>

        {/* Controls below SVG */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 10 }}>
          {QS.map((item, i) => (
            <button
              key={item.btnLabel}
              className={`${styles.controlBtn} ${i === qi ? styles.controlBtnActive : ''}`}
              onClick={() => setQi(i)}
            >
              {item.btnLabel}
            </button>
          ))}
          <button
            className={`${styles.controlBtn} ${showSteps ? styles.controlBtnActive : ''}`}
            onClick={() => setShowSteps((v) => !v)}
          >
            {showSteps ? '隐藏口算转化过程' : '显示口算转化过程'}
          </button>
          <button className={styles.controlBtn} onClick={() => setQi(0)}>
            <RotateCcw size={13} /> 重置
          </button>
        </div>
      </div>
    </div>
  );
}
