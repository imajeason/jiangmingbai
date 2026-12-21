'use client';

import React, { useState } from 'react';
import { Sparkles, RotateCcw, ChevronRight } from 'lucide-react';
import styles from '@/styles/animations.module.css';

interface StepInfo {
  label: string;
  expr: string;
  hint: string;
}

interface MulProb {
  title: string;
  a: string;
  b: number;
  steps: StepInfo[];
}

const PROBLEMS: MulProb[] = [
  {
    title: '12 × 3（不进位）',
    a: '12',
    b: 3,
    steps: [
      { label: '第1步 · 个位', expr: '2 × 3 = 6，个位写 6', hint: '6 不满 10，不需要进位' },
      { label: '第2步 · 十位', expr: '1 × 3 = 3，十位写 3', hint: '结果：12 × 3 = 36' },
    ],
  },
  {
    title: '16 × 3（一次进位）',
    a: '16',
    b: 3,
    steps: [
      { label: '第1步 · 个位', expr: '6 × 3 = 18，写 8 向十位进 1', hint: '满十进一！记住橙色小 1' },
      { label: '第2步 · 十位', expr: '1 × 3 + 1 = 4，十位写 4', hint: '先乘再加进位！结果：48' },
    ],
  },
  {
    title: '24 × 9（连续进位）',
    a: '24',
    b: 9,
    steps: [
      { label: '第1步 · 个位', expr: '4 × 9 = 36，写 6 向十位进 3', hint: '满三十向十位进 3！' },
      { label: '第2步 · 十位', expr: '2 × 9 + 3 = 21，写 1 向百位进 2', hint: '先算 2×9=18 再加 3！结果：216' },
    ],
  },
  {
    title: '128 × 4（三位数连续进位）',
    a: '128',
    b: 4,
    steps: [
      { label: '第1步 · 个位', expr: '8 × 4 = 32，写 2 向十位进 3', hint: '满三十向十位进 3！' },
      { label: '第2步 · 十位', expr: '2 × 4 + 3 = 11，写 1 向百位进 1', hint: '2×4=8，加进位 3 得 11！' },
      { label: '第3步 · 百位', expr: '1 × 4 + 1 = 5，百位写 5', hint: '1×4=4，加进位 1 得 5！结果：512' },
    ],
  },
];

const CW = 54;
const RX = 278;
const BY = 128;

export default function VerticalMul1DigitLab() {
  const [pi, setPi] = useState(1); // 默认 16 × 3
  const [si, setSi] = useState(PROBLEMS[1].steps.length - 1);
  const p = PROBLEMS[pi];
  const ds = p.a.split('');
  const maxS = p.steps.length - 1;

  // 逐位从右往左计算进位与结果
  const resultDigits: string[] = [];
  const carriesFromRight: (number | undefined)[] = []; // carriesFromRight[pos] 表示写在第 pos 位上方的进位
  let carry = 0;
  for (let pos = 0; pos < ds.length; pos++) {
    carriesFromRight[pos] = carry > 0 ? carry : undefined;
    const digit = parseInt(ds[ds.length - 1 - pos], 10);
    const val = digit * p.b + carry;
    resultDigits.unshift(String(val % 10));
    carry = Math.floor(val / 10);
  }
  if (carry > 0) {
    resultDigits.unshift(String(carry));
  }

  const colXFromRight = (posFromRight: number) => RX - posFromRight * CW;

  return (
    <div className={styles.labContainer}>
      <div className={styles.labToolbar}>
        <Sparkles size={18} color="#4f46e5" />
        <span style={{ fontWeight: 700, fontSize: 16, color: '#3730a3' }}>
          {`笔算乘法竖式实验室 · ${p.a} × ${p.b}`}
        </span>
        <button className={styles.controlBtn} onClick={() => setSi(0)}>
          <RotateCcw size={14} /> 从第1步重看
        </button>
      </div>

      <div className={styles.canvasWrapper}>
        <svg viewBox="0 0 720 420" width="100%" style={{ borderRadius: 12, background: '#f8fafc', display: 'block' }}>
          {/* Left card: vertical multiplication */}
          <rect x={22} y={16} width={316} height={388} rx={14} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.6} />
          <text x={180} y={48} textAnchor="middle" fontSize={16} fontWeight={800} fill="#4338ca">
            ✏️ 竖式计算（从个位乘起）
          </text>

          {/* Column highlight for active step */}
          <rect
            x={colXFromRight(si) - 24}
            y={74}
            width={48}
            height={196}
            rx={8}
            fill="#fef9c3"
            stroke="#facc15"
            strokeWidth={1.2}
          />

          {/* Carries above multiplicand */}
          {carriesFromRight.map((c, pos) =>
            c && pos <= si ? (
              <text
                key={`c-${pos}`}
                x={colXFromRight(pos)}
                y={BY - 36}
                textAnchor="middle"
                fontSize={16}
                fontWeight={900}
                fill="#ea580c"
              >
                {c}
              </text>
            ) : null
          )}

          {/* Multiplicand digits (left to right placed cleanly from right) */}
          {ds.map((d, i) => {
            const posFromRight = ds.length - 1 - i;
            return (
              <text
                key={`a-${i}`}
                x={colXFromRight(posFromRight)}
                y={BY}
                textAnchor="middle"
                fontSize={34}
                fontFamily="'Courier New', monospace"
                fontWeight={900}
                fill="#1e293b"
              >
                {d}
              </text>
            );
          })}

          {/* Operator × on second row */}
          <text x={colXFromRight(ds.length)} y={BY + 54} textAnchor="middle" fontSize={30} fontWeight={900} fill="#4f46e5">
            ×
          </text>

          {/* Single-digit multiplier */}
          <text
            x={colXFromRight(0)}
            y={BY + 54}
            textAnchor="middle"
            fontSize={34}
            fontFamily="'Courier New', monospace"
            fontWeight={900}
            fill="#1e293b"
          >
            {p.b}
          </text>

          {/* Horizontal line */}
          <line x1={62} y1={BY + 74} x2={308} y2={BY + 74} stroke="#1e293b" strokeWidth={3} strokeLinecap="round" />

          {/* Result digits revealed up to current step */}
          {resultDigits.map((d, i) => {
            const posFromRight = resultDigits.length - 1 - i;
            const visible = posFromRight <= si || (si === maxS && posFromRight === ds.length);
            if (!visible) return null;
            const isCurrent = posFromRight === si;
            return (
              <text
                key={`r-${i}`}
                x={colXFromRight(posFromRight)}
                y={BY + 118}
                textAnchor="middle"
                fontSize={34}
                fontFamily="'Courier New', monospace"
                fontWeight={900}
                fill={isCurrent ? '#16a34a' : '#1e293b'}
              >
                {d}
              </text>
            );
          })}

          {/* Pitfall box inside left card */}
          <rect x={40} y={298} width={280} height={86} rx={10} fill="#fef2f2" stroke="#fca5a5" strokeWidth={1.4} />
          <text x={180} y={322} textAnchor="middle" fontSize={13} fontWeight={800} fill="#dc2626">
            ⚠️ 头号易错避坑
          </text>
          <text x={180} y={346} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#991b1b">
            一定要「先乘，再加进位小数字」
          </text>
          <text x={180} y={368} textAnchor="middle" fontSize={12} fontWeight={600} fill="#b91c1c">
            绝不能把进位加到原数上再去乘！
          </text>

          {/* Right panel: step breakdown */}
          <rect x={356} y={16} width={342} height={388} rx={14} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.6} />
          <text x={527} y={48} textAnchor="middle" fontSize={16} fontWeight={800} fill="#4338ca">
            🧩 逐位拆解（满几十向前一位进几）
          </text>

          {p.steps.map((s, i) => {
            const unlocked = i <= si;
            const active = i === si;
            return (
              <g key={s.label} opacity={unlocked ? 1 : 0.35} onClick={() => setSi(i)} style={{ cursor: 'pointer' }}>
                <rect
                  x={374}
                  y={66 + i * 82}
                  width={306}
                  height={70}
                  rx={10}
                  fill={active ? '#eef2ff' : '#f8fafc'}
                  stroke={active ? '#6366f1' : '#e2e8f0'}
                  strokeWidth={active ? 2 : 1.2}
                />
                <text x={390} y={92 + i * 82} fontSize={13} fontWeight={800} fill="#4f46e5">
                  {s.label}
                </text>
                <text x={390} y={118 + i * 82} fontSize={15} fontWeight={800} fill="#1e293b">
                  {s.expr}
                </text>
              </g>
            );
          })}

          <rect x={374} y={332} width={306} height={54} rx={10} fill="#fefce8" stroke="#facc15" strokeWidth={1.5} />
          <text x={527} y={356} textAnchor="middle" fontSize={13.5} fontWeight={800} fill="#92400e">
            {`💡 ${p.steps[si].hint}`}
          </text>
          <text x={527} y={376} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#b45309">
            口诀：相同数位对齐，从个位乘起，满几十进几！
          </text>
        </svg>

        {/* Controls below SVG */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 10 }}>
          {PROBLEMS.map((prob, i) => (
            <button
              key={prob.title}
              className={`${styles.controlBtn} ${pi === i ? styles.controlBtnActive : ''}`}
              onClick={() => {
                setPi(i);
                setSi(0);
              }}
            >
              {prob.title}
            </button>
          ))}
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 8 }}>
          <button
            className={`${styles.controlBtn} ${si < maxS ? styles.controlBtnActive : ''}`}
            disabled={si >= maxS}
            onClick={() => setSi((s) => Math.min(s + 1, maxS))}
          >
            <ChevronRight size={15} /> 下一步
          </button>
          <button className={styles.controlBtn} onClick={() => setSi(maxS)}>
            直接看完整竖式
          </button>
          <button className={styles.controlBtn} onClick={() => setSi(0)}>
            <RotateCcw size={13} /> 从第1步重看
          </button>
        </div>
      </div>
    </div>
  );
}
