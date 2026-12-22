'use client';

import React, { useState } from 'react';
import { Sparkles, ArrowDown, ArrowUp } from 'lucide-react';
import styles from '@/styles/animations.module.css';

interface NodeStep {
  fwdOp: string;
  revOp: string;
  val: number;
}

interface Puzzle {
  title: string;
  expr: string;
  start: number;
  steps: NodeStep[];
  result: number;
  explain: string;
}

const PUZZLES: Puzzle[] = [
  {
    title: '① 数谜逆推',
    expr: '[(□ × 3) + 5] ÷ 2 = 13',
    start: 7,
    steps: [
      { fwdOp: '× 3', revOp: '÷ 3', val: 21 },
      { fwdOp: '+ 5', revOp: '− 5', val: 26 },
      { fwdOp: '÷ 2', revOp: '× 2', val: 13 },
    ],
    result: 13,
    explain: '逆推从 13 出发：13 × 2 = 26 → 26 − 5 = 21 → 21 ÷ 3 = 7！',
  },
  {
    title: '② 吃草莓还原',
    expr: '原来 □ 颗，吃一半，再吃 2 颗剩 4 颗',
    start: 12,
    steps: [
      { fwdOp: '÷ 2', revOp: '× 2', val: 6 },
      { fwdOp: '− 2', revOp: '+ 2', val: 4 },
    ],
    result: 4,
    explain: '逆推从剩 4 颗出发：4 + 2 = 6（吃一半后）→ 6 × 2 = 12（原来有 12 颗）！',
  },
  {
    title: '③ 加减乘混合',
    expr: '[(□ + 15) × 2] − 10 = 50',
    start: 15,
    steps: [
      { fwdOp: '+ 15', revOp: '− 15', val: 30 },
      { fwdOp: '× 2', revOp: '÷ 2', val: 60 },
      { fwdOp: '− 10', revOp: '+ 10', val: 50 },
    ],
    result: 50,
    explain: '逆推从 50 出发：50 + 10 = 60 → 60 ÷ 2 = 30 → 30 − 15 = 15！',
  },
];

export default function TreeDiagramLab() {
  const [pi, setPi] = useState(0);
  const [dir, setDir] = useState<'reverse' | 'forward'>('reverse');
  const p = PUZZLES[pi];

  const nodes = [p.start, ...p.steps.map((s) => s.val)];
  const stepY = p.steps.length === 2 ? 78 : 60;
  const startY = 38;
  const svgH = startY + p.steps.length * stepY + 42;

  return (
    <div className={styles.labContainer} style={{ padding: 16, maxWidth: 560, margin: '0 auto' }}>
      <div className={styles.labToolbar} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <Sparkles size={18} color="#2563eb" />
        <span style={{ fontWeight: 700, fontSize: 16, color: '#1e3a8a' }}>魔法运算树 · 正推与逆推</span>
      </div>

      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 10 }}>
        {PUZZLES.map((pz, i) => (
          <button key={pz.title} onClick={() => setPi(i)} style={{
            padding: '6px 12px', borderRadius: 8, border: pi === i ? '2px solid #2563eb' : '1px solid #cbd5e1',
            background: pi === i ? '#dbeafe' : '#fff', color: pi === i ? '#1e40af' : '#334155', fontWeight: 600, fontSize: 13, cursor: 'pointer',
          }}>{pz.title}</button>
        ))}
      </div>

      <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
        <button onClick={() => setDir('reverse')} style={{
          flex: 1, padding: '7px 10px', borderRadius: 8, border: dir === 'reverse' ? '2px solid #f59e0b' : '1px solid #cbd5e1',
          background: dir === 'reverse' ? '#fffbeb' : '#fff', color: dir === 'reverse' ? '#b45309' : '#475569',
          fontWeight: 700, fontSize: 13, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 4,
        }}><ArrowUp size={15} /> 逆推解密（从结果倒推）</button>
        <button onClick={() => setDir('forward')} style={{
          flex: 1, padding: '7px 10px', borderRadius: 8, border: dir === 'forward' ? '2px solid #16a34a' : '1px solid #cbd5e1',
          background: dir === 'forward' ? '#f0fdf4' : '#fff', color: dir === 'forward' ? '#166534' : '#475569',
          fontWeight: 700, fontSize: 13, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 4,
        }}><ArrowDown size={15} /> 正推验证（从起点顺推）</button>
      </div>

      <div style={{ background: '#eff6ff', borderRadius: 8, padding: '7px 12px', textAlign: 'center', fontWeight: 700, fontSize: 14, color: '#1e40af', marginBottom: 10 }}>
        {p.expr}
      </div>

      <svg viewBox={`0 0 420 ${svgH}`} width="100%" style={{ maxHeight: 280, background: '#f8fafc', borderRadius: 12, border: '1px solid #e2e8f0' }}>
        {p.steps.map((st, i) => {
          const y1 = startY + i * stepY;
          const y2 = startY + (i + 1) * stepY;
          const isRev = dir === 'reverse';
          return (
            <g key={i}>
              <line x1={210} y1={y1 + 20} x2={210} y2={y2 - 20} stroke={isRev ? '#f59e0b' : '#16a34a'} strokeWidth={2.5} />
              <polygon
                points={isRev ? `210,${y1 + 19} 204,${y1 + 29} 216,${y1 + 29}` : `210,${y2 - 19} 204,${y2 - 29} 216,${y2 - 29}`}
                fill={isRev ? '#f59e0b' : '#16a34a'}
              />
              <rect x={228} y={(y1 + y2) / 2 - 12} width={86} height={24} rx={6} fill={isRev ? '#fef3c7' : '#dcfce7'} stroke={isRev ? '#f59e0b' : '#16a34a'} strokeWidth={1.2} />
              <text x={271} y={(y1 + y2) / 2 + 4} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={isRev ? '#b45309' : '#166534'}>
                {isRev ? `逆推 ${st.revOp}` : `正推 ${st.fwdOp}`}
              </text>
            </g>
          );
        })}

        {nodes.map((val, i) => {
          const y = startY + i * stepY;
          const isStart = i === 0;
          const isEnd = i === nodes.length - 1;
          return (
            <g key={i}>
              <circle
                cx={210} cy={y} r={20}
                fill={isStart ? '#dbeafe' : isEnd ? '#fce7f3' : '#fff'}
                stroke={isStart ? '#2563eb' : isEnd ? '#db2777' : '#64748b'}
                strokeWidth={2.5}
              />
              <text x={210} y={y + 6} textAnchor="middle" fontSize={15} fontWeight={800} fill={isStart ? '#1e40af' : isEnd ? '#9d174d' : '#1e293b'}>
                {val}
              </text>
              {isStart && <text x={174} y={y + 5} textAnchor="end" fontSize={12} fontWeight={700} fill="#2563eb">起点 □</text>}
              {isEnd && <text x={174} y={y + 5} textAnchor="end" fontSize={12} fontWeight={700} fill="#db2777">已知结果</text>}
            </g>
          );
        })}
      </svg>

      <div style={{ marginTop: 12, padding: '10px 14px', background: '#fefce8', borderRadius: 10, border: '1px solid #fde047', fontSize: 13, color: '#854d0e', lineHeight: 1.6 }}>
        💡 <b>{dir === 'reverse' ? '逆推过程' : '正推验证'}：</b>{p.explain}
      </div>
    </div>
  );
}
