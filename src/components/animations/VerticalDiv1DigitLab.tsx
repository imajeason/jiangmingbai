'use client';

import React, { useState } from 'react';
import { Sparkles, RotateCcw, ChevronRight } from 'lucide-react';
import styles from '@/styles/animations.module.css';

interface DivLayer {
  colIdx: number; // 对齐的列索引（0=最高位）
  workingNum: number; // 当前被除的数（如 12、16）
  quotientDigit: number;
  product: number;
  remainder: number;
  explain: string;
}

interface DivProb {
  label: string;
  dividend: number;
  divisor: number;
  quotient: string;
  layers: DivLayer[];
  note: string;
}

const PROBLEMS: DivProb[] = [
  {
    label: '42 ÷ 2（首位整除）',
    dividend: 42,
    divisor: 2,
    quotient: '21',
    layers: [
      { colIdx: 0, workingNum: 4, quotientDigit: 2, product: 4, remainder: 0, explain: '十位：4 ÷ 2 = 2，商 2 写在十位上；2×2=4，余 0' },
      { colIdx: 1, workingNum: 2, quotientDigit: 1, product: 2, remainder: 0, explain: '落个位 2：2 ÷ 2 = 1，商 1 写在个位上；1×2=2，余 0' },
    ],
    note: '笔算除法从最高位除起：先分十位 4 个十，再分个位 2 个一！',
  },
  {
    label: '52 ÷ 2（首位有余）',
    dividend: 52,
    divisor: 2,
    quotient: '26',
    layers: [
      { colIdx: 0, workingNum: 5, quotientDigit: 2, product: 4, remainder: 1, explain: '十位：5 ÷ 2 商 2；2×2=4，5−4=1（余1个十 < 除数2）' },
      { colIdx: 1, workingNum: 12, quotientDigit: 6, product: 12, remainder: 0, explain: '落个位 2 合为 12：12 ÷ 2 = 6；6×2=12，正好分完！' },
    ],
    note: '十位余下的 1 个十，和落下来的个位 2 合起来变成 12 再除以 2！',
  },
  {
    label: '256 ÷ 2（三位数）',
    dividend: 256,
    divisor: 2,
    quotient: '128',
    layers: [
      { colIdx: 0, workingNum: 2, quotientDigit: 1, product: 2, remainder: 0, explain: '百位：2 ÷ 2 = 1，商 1 写在百位上；1×2=2，余 0' },
      { colIdx: 1, workingNum: 5, quotientDigit: 2, product: 4, remainder: 1, explain: '落十位 5：5 ÷ 2 商 2；2×2=4，5−4=1（余1个十）' },
      { colIdx: 2, workingNum: 16, quotientDigit: 8, product: 16, remainder: 0, explain: '落个位 6 合为 16：16 ÷ 2 = 8；8×2=16，余 0！' },
    ],
    note: '三位数笔算除法同样逐位执行「商 → 乘 → 减 → 比 → 落」！',
  },
  {
    label: '208 ÷ 2（商中间有0！）',
    dividend: 208,
    divisor: 2,
    quotient: '104',
    layers: [
      { colIdx: 0, workingNum: 2, quotientDigit: 1, product: 2, remainder: 0, explain: '百位：2 ÷ 2 = 1，商 1 写在百位上；1×2=2，余 0' },
      { colIdx: 1, workingNum: 0, quotientDigit: 0, product: 0, remainder: 0, explain: '十位是 0：0 ÷ 2 = 0，必须在十位商 0 占位（不能漏写！）' },
      { colIdx: 2, workingNum: 8, quotientDigit: 4, product: 8, remainder: 0, explain: '落个位 8：8 ÷ 2 = 4；4×2=8，得 104（绝不是 14！）' },
    ],
    note: '⚠️ 易错王：哪一位不够商 1 就必须商 0 占位，漏写 0 就把 104 写成 14 啦！',
  },
];

const FIVE_STEPS = ['① 商（想口诀试商）', '② 乘（商 × 除数）', '③ 减（被除数 − 积）', '④ 比（余数 < 除数）', '⑤ 落（落下下一位）'];

export default function VerticalDiv1DigitLab() {
  const [pi, setPi] = useState(3); // 默认展示最易错的 208 ÷ 2
  const [layerIdx, setLayerIdx] = useState(PROBLEMS[3].layers.length - 1);
  const p = PROBLEMS[pi];
  const digits = String(p.dividend).split('');
  const maxLayer = p.layers.length - 1;

  const colX = (i: number) => 152 + i * 44;
  const topY = 98;
  const layerH = 74;

  // 在指定右对齐列画出1位或2位数字（绝不反转）
  const renderRightAligned = (val: number, rightColIdx: number, y: number, color: string) => {
    const s = String(val);
    return s.split('').map((ch, idx) => {
      const targetCol = rightColIdx - (s.length - 1 - idx);
      return (
        <text
          key={`${val}-${idx}`}
          x={colX(targetCol)}
          y={y}
          textAnchor="middle"
          fontSize={22}
          fontFamily="'Courier New', monospace"
          fontWeight={800}
          fill={color}
        >
          {ch}
        </text>
      );
    });
  };

  return (
    <div className={styles.labContainer}>
      <div className={styles.labToolbar}>
        <Sparkles size={18} color="#16a34a" />
        <span style={{ fontWeight: 700, fontSize: 16, color: '#166534' }}>
          {`笔算除法竖式实验室 · ${p.dividend} ÷ ${p.divisor}`}
        </span>
        <button className={styles.controlBtn} onClick={() => setLayerIdx(0)}>
          <RotateCcw size={14} /> 从第1位重看
        </button>
      </div>

      <div className={styles.canvasWrapper}>
        <svg viewBox="0 0 720 420" width="100%" style={{ background: '#f8fafc', borderRadius: 12, display: 'block' }}>
          {/* Left card: long division house */}
          <rect x={20} y={16} width={324} height={388} rx={14} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.6} />
          <text x={182} y={44} textAnchor="middle" fontSize={15.5} fontWeight={800} fill="#15803d">
            ✏️ 长除法竖式（从最高位除起）
          </text>

          {/* Divisor */}
          <text x={96} y={topY + 10} textAnchor="middle" fontSize={26} fontFamily="'Courier New', monospace" fontWeight={900} fill="#1e293b">
            {p.divisor}
          </text>

          {/* Division house ⟌ (curved left + top roof) */}
          <path
            d={`M ${colX(0) - 32} ${topY + 14} Q ${colX(0) - 22} ${topY - 2} ${colX(0) - 24} ${topY - 22} L ${colX(digits.length - 1) + 26} ${topY - 22}`}
            fill="none"
            stroke="#1e293b"
            strokeWidth={2.6}
            strokeLinecap="round"
          />

          {/* Dividend digits */}
          {digits.map((ch, i) => (
            <text
              key={`d-${i}`}
              x={colX(i)}
              y={topY + 10}
              textAnchor="middle"
              fontSize={26}
              fontFamily="'Courier New', monospace"
              fontWeight={900}
              fill="#1e293b"
            >
              {ch}
            </text>
          ))}

          {/* Quotient digits on roof */}
          {p.layers.slice(0, layerIdx + 1).map((ly) => {
            const isZero = ly.quotientDigit === 0;
            return (
              <g key={`q-${ly.colIdx}`}>
                {isZero && (
                  <rect
                    x={colX(ly.colIdx) - 15}
                    y={topY - 56}
                    width={30}
                    height={30}
                    rx={6}
                    fill="#fef2f2"
                    stroke="#ef4444"
                    strokeWidth={2}
                  />
                )}
                <text
                  x={colX(ly.colIdx)}
                  y={topY - 33}
                  textAnchor="middle"
                  fontSize={26}
                  fontFamily="'Courier New', monospace"
                  fontWeight={900}
                  fill={isZero ? '#dc2626' : '#1d4ed8'}
                >
                  {ly.quotientDigit}
                </text>
              </g>
            );
          })}

          {/* Step layers */}
          {p.layers.slice(0, layerIdx + 1).map((ly, idx) => {
            const baseY = topY + 42 + idx * layerH;
            return (
              <g key={`ly-${idx}`}>
                {/* Brought-down working number for idx > 0 */}
                {idx > 0 && renderRightAligned(ly.workingNum, ly.colIdx, baseY - 26, '#0369a1')}
                {/* Product */}
                {renderRightAligned(ly.product, ly.colIdx, baseY, '#7c3aed')}
                {/* Subtraction bar */}
                <line
                  x1={colX(Math.max(0, ly.colIdx - 1)) - 18}
                  y1={baseY + 8}
                  x2={colX(ly.colIdx) + 20}
                  y2={baseY + 8}
                  stroke="#334155"
                  strokeWidth={2}
                />
                {/* Final remainder 0 on last layer */}
                {idx === maxLayer &&
                  renderRightAligned(ly.remainder, ly.colIdx, baseY + 32, '#16a34a')}
              </g>
            );
          })}

          {/* Right panel: five-step mantra & explanation */}
          <rect x={360} y={16} width={340} height={388} rx={14} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.6} />
          <text x={530} y={44} textAnchor="middle" fontSize={15.5} fontWeight={800} fill="#1e3a8a">
            🔑 五步循环口诀与逐位拆解
          </text>

          {/* 5-step pill list */}
          {FIVE_STEPS.map((st, i) => (
            <g key={st}>
              <rect x={378} y={58 + i * 32} width={304} height={26} rx={6} fill="#f8fafc" stroke="#e2e8f0" strokeWidth={1} />
              <text x={392} y={76 + i * 32} fontSize={12.5} fontWeight={700} fill="#334155">
                {st}
              </text>
            </g>
          ))}

          {/* Current layer explanation */}
          <rect x={378} y={228} width={304} height={64} rx={10} fill="#eff6ff" stroke="#93c5fd" strokeWidth={1.5} />
          <text x={392} y={251} fontSize={12.5} fontWeight={800} fill="#1d4ed8">
            {`当前第 ${layerIdx + 1} 位计算：`}
          </text>
          <text x={392} y={275} fontSize={12.2} fontWeight={700} fill="#1e293b">
            {p.layers[layerIdx].explain.slice(0, 22)}
          </text>
          {p.layers[layerIdx].explain.length > 22 && (
            <text x={392} y={289} fontSize={11.5} fontWeight={600} fill="#475569">
              {p.layers[layerIdx].explain.slice(22)}
            </text>
          )}

          {/* Note */}
          <rect x={378} y={302} width={304} height={42} rx={8} fill="#fefce8" stroke="#facc15" strokeWidth={1.4} />
          <text x={530} y={327} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#92400e">
            {p.note.slice(0, 25)}
          </text>

          {/* Verification */}
          <rect x={378} y={354} width={304} height={36} rx={9} fill="#dcfce7" stroke="#22c55e" strokeWidth={1.6} />
          <text x={530} y={377} textAnchor="middle" fontSize={14} fontWeight={800} fill="#15803d">
            {`乘法验算：${p.quotient} × ${p.divisor} = ${p.dividend} ✓`}
          </text>
        </svg>

        {/* Controls below SVG */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 10 }}>
          {PROBLEMS.map((pr, i) => (
            <button
              key={pr.label}
              className={`${styles.controlBtn} ${pi === i ? styles.controlBtnActive : ''}`}
              onClick={() => {
                setPi(i);
                setLayerIdx(0);
              }}
            >
              {pr.label}
            </button>
          ))}
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 8 }}>
          <button
            className={`${styles.controlBtn} ${layerIdx < maxLayer ? styles.controlBtnActive : ''}`}
            disabled={layerIdx >= maxLayer}
            onClick={() => setLayerIdx((l) => Math.min(l + 1, maxLayer))}
          >
            <ChevronRight size={15} /> 除下一位
          </button>
          <button className={styles.controlBtn} onClick={() => setLayerIdx(maxLayer)}>
            看完整竖式
          </button>
          <button className={styles.controlBtn} onClick={() => setLayerIdx(0)}>
            <RotateCcw size={13} /> 重置
          </button>
        </div>
      </div>
    </div>
  );
}
