'use client';

import React, { useState } from 'react';
import { Sparkles, RotateCcw } from 'lucide-react';
import styles from '@/styles/animations.module.css';

interface MixedProb {
  label: string;
  expr: string;
  typeLabel: string;
  isSameLevel: boolean;
  firstPart: string;
  copiedPart: string;
  s1Left: string;
  s1Right: string;
  s2: string;
  note: string;
  wrong: string;
}

const PROBLEMS: MixedProb[] = [
  {
    label: '53 − 24 + 38（同级）',
    expr: '53 − 24 + 38',
    typeLabel: '同级加减 · 从左往右',
    isSameLevel: true,
    firstPart: '53 − 24 = 29',
    copiedPart: '+ 38',
    s1Left: '29',
    s1Right: '+ 38',
    s2: '67',
    note: '算式里只有加和减，属于同级运算，必须从左往右依次算！',
    wrong: '错误：先算 24 + 38 = 62，再用 53 − 62（算不出）✗',
  },
  {
    label: '15 ÷ 3 × 5（同级）',
    expr: '15 ÷ 3 × 5',
    typeLabel: '同级乘除 · 从左往右',
    isSameLevel: true,
    firstPart: '15 ÷ 3 = 5',
    copiedPart: '× 5',
    s1Left: '5',
    s1Right: '× 5',
    s2: '25',
    note: '算式里只有乘和除，属于同级运算，必须从左往右依次算！',
    wrong: '错误：先算 3 × 5 = 15，再用 15 ÷ 15 = 1 ✗',
  },
  {
    label: '7 + 4 × 3（两级）',
    expr: '7 + 4 × 3',
    typeLabel: '两级运算 · 先乘后加',
    isSameLevel: false,
    firstPart: '4 × 3 = 12',
    copiedPart: '7 +',
    s1Left: '7 +',
    s1Right: '12',
    s2: '19',
    note: '既有加法又有乘法，乘法优先级更高！先算 4 × 3 = 12，7 + 原样照抄！',
    wrong: '错误：从左往右先算 7 + 4 = 11，再算 11 × 3 = 33 ✗',
  },
  {
    label: '20 − 8 ÷ 2（两级）',
    expr: '20 − 8 ÷ 2',
    typeLabel: '两级运算 · 先除后减',
    isSameLevel: false,
    firstPart: '8 ÷ 2 = 4',
    copiedPart: '20 −',
    s1Left: '20 −',
    s1Right: '4',
    s2: '16',
    note: '既有减法又有除法，除法优先级更高！先算 8 ÷ 2 = 4，20 − 原样照抄！',
    wrong: '错误：从左往右先算 20 − 8 = 12，再算 12 ÷ 2 = 6 ✗',
  },
];

const STEP_LABELS = ['第1步：划线找先算', '第2步：写脱式第一行', '第3步：算出最终答案'];

export default function MixedOpsOrderLab() {
  const [pi, setPi] = useState(2); // 默认 7 + 4 × 3，最经典两级易错题
  const [step, setStep] = useState(2);
  const p = PROBLEMS[pi];

  return (
    <div className={styles.labContainer}>
      <div className={styles.labToolbar}>
        <Sparkles size={20} color="#4f46e5" />
        <span style={{ fontWeight: 700, fontSize: 16, color: '#3730a3' }}>同级运算与两级运算 · 脱式计算实验室</span>
        <button className={styles.controlBtn} onClick={() => setStep(0)}>
          <RotateCcw size={14} /> 从第1步重看
        </button>
      </div>

      <div className={styles.canvasWrapper}>
        <svg viewBox="0 0 720 420" width="100%" style={{ borderRadius: 12, background: '#f8fafc', display: 'block' }}>
          {/* Top rule badge */}
          <rect x={24} y={14} width={672} height={42} rx={10} fill={p.isSameLevel ? '#eff6ff' : '#f5f3ff'} stroke={p.isSameLevel ? '#93c5fd' : '#c4b5fd'} strokeWidth={1.6} />
          <text x={360} y={40} textAnchor="middle" fontSize={15} fontWeight={800} fill={p.isSameLevel ? '#1d4ed8' : '#6d28d9'}>
            {`题型识别：${p.typeLabel}`}
          </text>

          {/* Left: neat detached calculation card */}
          <rect x={24} y={70} width={388} height={272} rx={14} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.8} />
          <text x={44} y={100} fontSize={13} fontWeight={700} fill="#64748b">
            ✏️ 规范脱式计算（等号写在左下方并上下对齐）
          </text>

          {/* Original expression */}
          <text x={110} y={154} fontSize={30} fontFamily="'Courier New', monospace" fontWeight={900} fill="#1e293b">
            {p.expr}
          </text>

          {/* Underline marking first op */}
          {p.isSameLevel ? (
            <line x1={108} y1={164} x2={240} y2={164} stroke="#ef4444" strokeWidth={3.5} strokeLinecap="round" />
          ) : (
            <line x1={192} y1={164} x2={292} y2={164} stroke="#ef4444" strokeWidth={3.5} strokeLinecap="round" />
          )}
          <rect x={p.isSameLevel ? 116 : 190} y={172} width={104} height={22} rx={11} fill="#fef2f2" stroke="#f87171" strokeWidth={1.2} />
          <text x={p.isSameLevel ? 168 : 242} y={187} textAnchor="middle" fontSize={11.5} fontWeight={800} fill="#dc2626">
            先算：{p.firstPart}
          </text>

          {/* Step 1 row */}
          {step >= 1 && (
            <g>
              <text x={78} y={242} fontSize={30} fontFamily="'Courier New', monospace" fontWeight={900} fill="#4f46e5">
                =
              </text>
              <text x={110} y={242} fontSize={30} fontFamily="'Courier New', monospace" fontWeight={900} fill={p.isSameLevel ? '#dc2626' : '#2563eb'}>
                {p.s1Left}
              </text>
              <text x={p.isSameLevel ? 168 : 196} y={242} fontSize={30} fontFamily="'Courier New', monospace" fontWeight={900} fill={p.isSameLevel ? '#2563eb' : '#dc2626'}>
                {p.s1Right}
              </text>
              <text x={312} y={238} fontSize={11.5} fontWeight={700} fill="#2563eb">
                {`蓝色照抄 ${p.copiedPart}`}
              </text>
            </g>
          )}

          {/* Step 2 row */}
          {step >= 2 && (
            <g>
              <text x={78} y={302} fontSize={30} fontFamily="'Courier New', monospace" fontWeight={900} fill="#4f46e5">
                =
              </text>
              <text x={110} y={302} fontSize={32} fontFamily="'Courier New', monospace" fontWeight={900} fill="#16a34a">
                {p.s2}
              </text>
              <rect x={210} y={276} width={116} height={32} rx={16} fill="#dcfce7" stroke="#22c55e" strokeWidth={1.5} />
              <text x={268} y={297} textAnchor="middle" fontSize={13.5} fontWeight={800} fill="#15803d">
                正确得数 ✓
              </text>
            </g>
          )}

          {/* Right explanation + wrong example */}
          <rect x={428} y={70} width={268} height={134} rx={14} fill="#eff6ff" stroke="#93c5fd" strokeWidth={1.6} />
          <text x={446} y={98} fontSize={13.5} fontWeight={800} fill="#1d4ed8">
            💡 为什么这样算？
          </text>
          <text x={446} y={128} fontSize={12.5} fontWeight={700} fill="#1e293b">
            {p.note.slice(0, 17)}
          </text>
          <text x={446} y={152} fontSize={12.5} fontWeight={700} fill="#1e293b">
            {p.note.slice(17, 34)}
          </text>
          {p.note.length > 34 && (
            <text x={446} y={176} fontSize={12.5} fontWeight={700} fill="#1e293b">
              {p.note.slice(34)}
            </text>
          )}

          <rect x={428} y={218} width={268} height={124} rx={14} fill="#fef2f2" stroke="#fca5a5" strokeWidth={1.6} />
          <text x={446} y={246} fontSize={13.5} fontWeight={800} fill="#dc2626">
            ⚠️ 常见错解避坑
          </text>
          <text x={446} y={278} fontSize={12.5} fontWeight={700} fill="#991b1b">
            {p.wrong.slice(0, 18)}
          </text>
          <text x={446} y={304} fontSize={12.5} fontWeight={700} fill="#991b1b">
            {p.wrong.slice(18)}
          </text>

          {/* Bottom summary banner */}
          <rect x={24} y={358} width={672} height={46} rx={10} fill="#fefce8" stroke="#facc15" strokeWidth={1.6} />
          <text x={360} y={386} textAnchor="middle" fontSize={13.5} fontWeight={800} fill="#854d0e">
            🔑 混合运算口诀：同级运算从左往右算，两级运算先乘除后加减，暂时不算的数和符号原样照抄！
          </text>
        </svg>

        {/* Controls below SVG */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 10 }}>
          {PROBLEMS.map((q, i) => (
            <button
              key={q.label}
              className={`${styles.controlBtn} ${pi === i ? styles.controlBtnActive : ''}`}
              onClick={() => {
                setPi(i);
                setStep(0);
              }}
            >
              {q.label}
            </button>
          ))}
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 8 }}>
          {STEP_LABELS.map((label, i) => (
            <button
              key={label}
              className={`${styles.controlBtn} ${step === i ? styles.controlBtnActive : ''}`}
              onClick={() => setStep(i)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
