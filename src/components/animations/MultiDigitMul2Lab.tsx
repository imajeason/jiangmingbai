'use client';

import React, { useState } from 'react';
import { Sparkles, Calculator, Eye, Layers } from 'lucide-react';
import styles from '@/styles/animations.module.css';

interface Preset {
  label: string;
  a: number;
  b: number;
  desc: string;
}

const presets: Preset[] = [
  { label: '标准：145×12', a: 145, b: 12, desc: '常规竖式计算' },
  { label: '末尾有0：160×30', a: 160, b: 30, desc: '简便算法：先算16×3，再添0' },
  { label: '中间有0：106×30', a: 106, b: 30, desc: '注意十位为0时的处理' },
];

type Step = 0 | 1 | 2 | 3;

export default function MultiDigitMul2Lab() {
  const [presetIdx, setPresetIdx] = useState(0);
  const [step, setStep] = useState<Step>(0);

  const preset = presets[presetIdx];
  const { a, b } = preset;

  // Compute partial products
  const bOnes = b % 10;
  const bTens = Math.floor(b / 10);
  const part1 = a * bOnes; // ones digit multiply
  const part2 = a * bTens; // tens digit multiply (shifted)
  const result = a * b;

  const getStepColor = (s: number): string => {
    if (step === 0) return '#64748b';
    if (s === step) {
      if (step === 1) return '#2563eb';
      if (step === 2) return '#ea580c';
      if (step === 3) return '#16a34a';
    }
    return '#94a3b8';
  };

  const getStepOpacity = (s: number): number => {
    if (step === 0) return 1;
    if (s <= step) return 1;
    return 0.3;
  };

  // SVG layout constants (right-aligned to ones column at rightX)
  const rightX = 210;
  const digitWidth = 34;
  const lineY = [54, 96, 134, 174, 212, 260, 290];

  const renderDigit = (str: string, rowIdx: number, color: string, opacity: number) => {
    return str.split('').map((ch, i) => {
      const colFromRight = str.length - 1 - i;
      const x = rightX - colFromRight * digitWidth;
      return (
        <text
          key={`${rowIdx}-${i}`}
          x={x}
          y={lineY[rowIdx]}
          fontSize="26"
          fontFamily="monospace"
          fontWeight="700"
          fill={color}
          opacity={opacity}
          textAnchor="middle"
        >
          {ch}
        </text>
      );
    });
  };

  return (
    <div className={styles.labContainer} style={{ padding: 16, maxWidth: 600, margin: '0 auto' }}>
      <div className={styles.labToolbar} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <Sparkles size={18} color="#2563eb" />
        <span style={{ fontWeight: 700, fontSize: 16, color: '#1e3a8a' }}>三位数乘两位数 · 竖式分步工坊</span>
      </div>

      {/* Preset selector */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 12, flexWrap: 'wrap' }}>
        {presets.map((p, i) => (
          <button
            key={i}
            onClick={() => { setPresetIdx(i); setStep(0); }}
            style={{
              padding: '6px 12px',
              borderRadius: 8,
              border: presetIdx === i ? '2px solid #2563eb' : '2px solid #e2e8f0',
              background: presetIdx === i ? '#eff6ff' : '#fff',
              color: presetIdx === i ? '#1d4ed8' : '#475569',
              fontWeight: 600,
              fontSize: 13,
              cursor: 'pointer',
            }}
          >
            {p.label}
          </button>
        ))}
      </div>

      {/* Step buttons */}
      <div style={{ display: 'flex', gap: 6, marginBottom: 12 }}>
        {[
          { s: 0 as Step, label: '全部', icon: Layers },
          { s: 1 as Step, label: '第1步：个位乘', icon: Eye },
          { s: 2 as Step, label: '第2步：十位乘', icon: Calculator },
          { s: 3 as Step, label: '第3步：求和', icon: Sparkles },
        ].map(({ s, label }) => (
          <button
            key={s}
            onClick={() => setStep(s)}
            style={{
              padding: '5px 10px',
              borderRadius: 6,
              border: step === s ? '2px solid #f59e0b' : '1px solid #cbd5e1',
              background: step === s ? '#fef3c7' : '#f8fafc',
              color: step === s ? '#92400e' : '#64748b',
              fontSize: 12,
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            {label}
          </button>
        ))}
      </div>

      {/* SVG Canvas */}
      <svg
        viewBox="0 0 380 340"
        width="100%"
        style={{ maxHeight: 360, background: '#f8fafc', borderRadius: 12, border: '1px solid #e2e8f0' }}
      >
        {/* Title */}
        <text x="190" y="30" textAnchor="middle" fontSize="15" fontWeight="700" fill="#1e3a8a">
          {a} × {b} = ?
        </text>

        {/* Digit alignment lines */}
        {[0, 1, 2, 3, 4].map((c) => {
          const lx = rightX - c * digitWidth - digitWidth / 2;
          return <line key={c} x1={lx} y1="45" x2={lx} y2="275" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="3,3" />;
        })}

        {/* Column headers */}
        {['个', '十', '百', '千'].map((lbl, c) => (
          <text key={lbl} x={rightX - c * digitWidth} y="60" textAnchor="middle" fontSize="11" fill="#94a3b8">{lbl}</text>
        ))}

        {/* Row 0: First number (a) */}
        {renderDigit(a.toString(), 1, '#1e293b', getStepOpacity(1))}

        {/* Row 1: Second number (b) with × sign */}
        <text x={rightX - 3.4 * digitWidth} y={lineY[2]} fontSize="24" fontFamily="monospace" fontWeight="700" fill="#1e293b" textAnchor="middle">×</text>
        {renderDigit(b.toString(), 2, '#1e293b', getStepOpacity(1))}

        {/* Horizontal line under multiplicands */}
        <line x1={rightX - 3.8 * digitWidth} y1={lineY[2] + 12} x2={rightX + digitWidth * 0.55} y2={lineY[2] + 12} stroke="#334155" strokeWidth="2" />

        {/* Row 2: Part product 1 (a × ones digit) */}
        {(step === 0 || step >= 1) && renderDigit(part1.toString(), 3, getStepColor(1), getStepOpacity(1))}
        {step === 1 && (
          <text x={rightX + 28} y={lineY[3] - 4} fontSize="12" fill="#2563eb" fontWeight="600">
            ← {a}×{bOnes}={part1}
          </text>
        )}

        {/* Row 3: Part product 2 (a × tens digit, shifted left) */}
        {(step === 0 || step >= 2) && renderDigit((part2 * 10).toString(), 4, getStepColor(2), getStepOpacity(2))}
        {step === 2 && (
          <text x={rightX + 28} y={lineY[4] - 4} fontSize="12" fill="#ea580c" fontWeight="600">
            ← {a}×{bTens}0={part2 * 10}
          </text>
        )}

        {/* Second horizontal line */}
        {(step === 0 || step >= 3) && (
          <line x1={rightX - 3.8 * digitWidth} y1={lineY[4] + 16} x2={rightX + digitWidth * 0.55} y2={lineY[4] + 16} stroke="#334155" strokeWidth="2" />
        )}

        {/* Row 4: Final result */}
        {(step === 0 || step >= 3) && renderDigit(result.toString(), 5, getStepColor(3), getStepOpacity(3))}
        {step === 3 && (
          <text x={rightX + 28} y={lineY[5] - 4} fontSize="12" fill="#16a34a" fontWeight="600">
            ← {part1}+{part2 * 10}={result}
          </text>
        )}

        {/* Tip box */}
        <rect x="20" y="305" width="340" height="28" rx="6" fill="#fef9c3" stroke="#fbbf24" strokeWidth="1" />
        <text x="190" y="324" textAnchor="middle" fontSize="12" fill="#92400e" fontWeight="600">
          💡 {preset.desc}
        </text>
      </svg>

      {/* Explanation card */}
      <div style={{ marginTop: 12, padding: 12, background: '#f0fdf4', borderRadius: 10, border: '1px solid #bbf7d0' }}>
        <p style={{ margin: 0, fontSize: 13, color: '#166534', lineHeight: 1.6 }}>
          <strong>算理说明：</strong>{a}×{b} = {a}×{bOnes} + {a}×{bTens}0 = {part1} + {part2 * 10} = <strong>{result}</strong>
        </p>
        {bTens === 0 && (
          <p style={{ margin: '6px 0 0', fontSize: 12, color: '#dc2626' }}>
            ⚠️ 十位为0时，第二步结果全为0，可直接跳过，只算第一步再补0。
          </p>
        )}
        {bOnes === 0 && (
          <p style={{ margin: '6px 0 0', fontSize: 12, color: '#7c3aed' }}>
            ✨ 简便法：个位为0，先算{a}×{bTens}={a * bTens}，再在末尾添1个0得{result}。
          </p>
        )}
      </div>
    </div>
  );
}