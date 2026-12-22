'use client';

import React, { useState } from 'react';
import { Sparkles, CheckCircle2 } from 'lucide-react';
import styles from '@/styles/animations.module.css';

interface CaseItem {
  label: string;
  dividend: string;
  divisor: number;
  quotient: string;
  tip: string;
  type: string;
}

const CASES: CaseItem[] = [
  { label: '① 一般情况：22.4 ÷ 4', dividend: '22.4', divisor: 4, quotient: '5.6', tip: '22 ÷ 4 商 5 余 2，点上小数点落下 4 变成 24 个十分之一，24 ÷ 4 = 6。', type: '商的小数点对齐被除数小数点' },
  { label: '② 末尾添0：28 ÷ 16', dividend: '28', divisor: 16, quotient: '1.75', tip: '28 ÷ 16 商 1 余 12，不够除就点上小数点在 12 后添 0 成 120 继续除！', type: '除到末尾有余数，添 0 继续除' },
  { label: '③ 不够商1：5.6 ÷ 7', dividend: '5.6', divisor: 7, quotient: '0.8', tip: '整数部分 5 < 7 不够商 1，必须先写 0 占位并点小数点，再用 56 ÷ 7 = 8。', type: '整数不够除，写 0 占位' },
];

export default function DecimalDivIntLab() {
  const [ci, setCi] = useState(0);
  const c = CASES[ci];

  return (
    <div className={styles.labContainer} style={{ padding: 16, maxWidth: 620, margin: '0 auto' }}>
      <div className={styles.labToolbar} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <Sparkles size={18} color="#2563eb" />
        <span style={{ fontWeight: 700, fontSize: 16, color: '#1e3a8a' }}>除数是整数的小数除法 · 对齐台</span>
      </div>

      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 12 }}>
        {CASES.map((cs, i) => (
          <button key={cs.label} onClick={() => setCi(i)} style={{
            padding: '6px 12px', borderRadius: 8, border: ci === i ? '2px solid #2563eb' : '1px solid #cbd5e1',
            background: ci === i ? '#dbeafe' : '#fff', color: ci === i ? '#1e40af' : '#334155', fontWeight: 600, fontSize: 13, cursor: 'pointer',
          }}>{cs.label}</button>
        ))}
      </div>

      <svg viewBox="0 0 460 196" width="100%" style={{ maxHeight: 215, background: '#f8fafc', borderRadius: 12, border: '1px solid #e2e8f0' }}>
        <text x={230} y={24} textAnchor="middle" fontSize={13} fontWeight={700} fill="#475569">{c.type}</text>

        {/* Alignment vertical dashed line at decimal point */}
        <line x1={238} y1={40} x2={238} y2={132} stroke="#dc2626" strokeWidth={2} strokeDasharray="4 3" />
        <text x={238} y={148} textAnchor="middle" fontSize={11} fontWeight={700} fill="#dc2626">小数点上下对齐！</text>

        {/* Quotient */}
        <text x={238} y={70} textAnchor="middle" fontSize={28} fontWeight={800} fontFamily="ui-monospace, monospace" fill="#16a34a">
          {c.quotient}
        </text>

        {/* Division bracket */}
        <path d="M 164 82 L 318 82" stroke="#1e293b" strokeWidth={2.5} />
        <path d="M 164 82 Q 160 106 150 122" fill="none" stroke="#1e293b" strokeWidth={2.5} />

        {/* Divisor & Dividend */}
        <text x={144} y={114} textAnchor="end" fontSize={26} fontWeight={800} fontFamily="ui-monospace, monospace" fill="#2563eb">{c.divisor}</text>
        <text x={238} y={114} textAnchor="middle" fontSize={26} fontWeight={800} fontFamily="ui-monospace, monospace" fill="#0f172a">
          {c.dividend}{ci === 1 ? '.00' : ''}
        </text>

        {/* Result bar */}
        <rect x={44} y={158} width={372} height={28} rx={7} fill="#ecfdf5" stroke="#10b981" strokeWidth={1.2} />
        <text x={230} y={176} textAnchor="middle" fontSize={13} fontWeight={700} fill="#065f46">
          验算：{c.quotient} × {c.divisor} = {Number(c.dividend)} ✓
        </text>
      </svg>

      <div style={{ marginTop: 10, padding: '10px 14px', background: '#eff6ff', borderRadius: 10, border: '1px solid #bfdbfe', fontSize: 13, color: '#1e40af', display: 'flex', gap: 8, alignItems: 'center' }}>
        <CheckCircle2 size={16} color="#2563eb" style={{ flexShrink: 0 }} />
        <span>{c.tip}</span>
      </div>
    </div>
  );
}
