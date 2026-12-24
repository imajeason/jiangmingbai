'use client';

import React, { useState } from 'react';

export default function OppositeNumbersG7Lab() {
  const [val, setVal] = useState<number>(3.5);
  const [minusCount, setMinusCount] = useState<number>(3);

  const opp = val === 0 ? 0 : -val;
  const xOf = (v: number) => 230 + v * 34;
  const prefix = Array.from({ length: minusCount }, () => '-(').join('') + '4' + Array.from({ length: minusCount }, () => ')').join('');
  const simplified = minusCount % 2 === 0 ? '+4' : '-4';

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <label style={{ display: 'block', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 10, padding: 10, fontSize: 13, marginBottom: 12 }}>
        <div style={{ fontWeight: 700, marginBottom: 4 }}>
          拖动数 a = {val} → 它的相反数 -a = {opp}（关于原点 O 对称！）
        </div>
        <input type="range" min={-5} max={5} step={0.5} value={val} onChange={(e) => setVal(Number(e.target.value))} style={{ width: '100%' }} />
      </label>

      <div style={{ background: '#f8fafc', borderRadius: 12, padding: 12, border: '1px solid #e2e8f0', marginBottom: 14 }}>
        <svg viewBox="0 0 460 116" style={{ width: '100%', height: 'auto', display: 'block' }}>
          <line x1={24} y1={62} x2={436} y2={62} stroke="#0f172a" strokeWidth={2.2} />
          <polygon points="442,62 430,56 430,68" fill="#0f172a" />
          {/* Mirror axis at 0 */}
          <line x1={230} y1={14} x2={230} y2={104} stroke="#dc2626" strokeWidth={2} strokeDasharray="4 3" />
          {[-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map((t) => (
            <g key={t}>
              <line x1={xOf(t)} y1={56} x2={xOf(t)} y2={68} stroke={t === 0 ? '#dc2626' : '#64748b'} strokeWidth={t === 0 ? 2.5 : 1.3} />
              <text x={xOf(t)} y={86} textAnchor="middle" fontSize={11.5} fill={t === 0 ? '#dc2626' : '#475569'} fontWeight={t === 0 ? 800 : 500}>
                {t}
              </text>
            </g>
          ))}
          {val !== 0 && (
            <>
              <line x1={230} y1={42} x2={xOf(val)} y2={42} stroke="#2563eb" strokeWidth={3} />
              <line x1={230} y1={42} x2={xOf(opp)} y2={42} stroke="#f59e0b" strokeWidth={3} />
            </>
          )}
          <circle cx={xOf(val)} cy={62} r={7} fill="#2563eb" stroke="#fff" strokeWidth={2} />
          <circle cx={xOf(opp)} cy={62} r={7} fill="#f59e0b" stroke="#fff" strokeWidth={2} />
          <text x={xOf(val)} y={28} textAnchor="middle" fontSize={12} fontWeight={800} fill="#1d4ed8">a={val}</text>
          <text x={xOf(opp)} y={28} textAnchor="middle" fontSize={12} fontWeight={800} fill="#b45309">-a={opp}</text>
          <text x={230} y={108} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#065f46">
            a + (-a) = {val} + ({opp}) = 0（到原点距离都是 {Math.abs(val)}）
          </text>
        </svg>
      </div>

      <div style={{ background: '#eff6ff', borderRadius: 10, padding: 12, border: '1px solid #bfdbfe', fontSize: 13.5, color: '#1e3a8a' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center', justifyContent: 'space-between' }}>
          <span><strong>多重符号化简（奇负偶正）：</strong>负号个数 = {minusCount}</span>
          <div style={{ display: 'flex', gap: 6 }}>
            {[1, 2, 3, 4, 5].map((k) => (
              <button
                key={k}
                onClick={() => setMinusCount(k)}
                style={{ width: 28, height: 28, borderRadius: 6, border: minusCount === k ? '2px solid #2563eb' : '1px solid #93c5fd', background: minusCount === k ? '#2563eb' : '#fff', color: minusCount === k ? '#fff' : '#1e3a8a', fontWeight: 700, cursor: 'pointer' }}
              >
                {k}
              </button>
            ))}
          </div>
        </div>
        <div style={{ marginTop: 6 }}>
          {prefix} = <strong>{simplified}</strong>（{minusCount} 是{minusCount % 2 === 0 ? '偶数 → 正' : '奇数 → 负'}）
        </div>
      </div>
    </div>
  );
}
