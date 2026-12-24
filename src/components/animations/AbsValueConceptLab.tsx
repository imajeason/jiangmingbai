'use client';

import React, { useState } from 'react';

export default function AbsValueConceptLab() {
  const [xVal, setXVal] = useState<number>(-4);
  const [targetAbs, setTargetAbs] = useState<number>(3);

  const xOf = (v: number) => 230 + v * 32;
  const dist = Math.abs(xVal);

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <label style={{ display: 'block', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 10, padding: 10, fontSize: 13, marginBottom: 12 }}>
        <div style={{ fontWeight: 700, marginBottom: 4 }}>
          拖动点 x = {xVal} → 绝对值 |{xVal}| = <strong>{dist}</strong>（点到原点的距离 ≥ 0）
        </div>
        <input type="range" min={-6} max={6} step={0.5} value={xVal} onChange={(e) => setXVal(Number(e.target.value))} style={{ width: '100%' }} />
      </label>

      <div style={{ background: '#f8fafc', borderRadius: 12, padding: 12, border: '1px solid #e2e8f0', marginBottom: 14 }}>
        <svg viewBox="0 0 460 112" style={{ width: '100%', height: 'auto', display: 'block' }}>
          <line x1={20} y1={66} x2={440} y2={66} stroke="#0f172a" strokeWidth={2.2} />
          <polygon points="444,66 432,60 432,72" fill="#0f172a" />
          {[-6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6].map((t) => (
            <g key={t}>
              <line x1={xOf(t)} y1={60} x2={xOf(t)} y2={72} stroke={t === 0 ? '#dc2626' : '#64748b'} strokeWidth={t === 0 ? 2.5 : 1.3} />
              <text x={xOf(t)} y={90} textAnchor="middle" fontSize={11} fill={t === 0 ? '#dc2626' : '#475569'} fontWeight={t === 0 ? 800 : 500}>
                {t}
              </text>
            </g>
          ))}
          {xVal !== 0 && (
            <>
              <line x1={230} y1={42} x2={xOf(xVal)} y2={42} stroke="#059669" strokeWidth={4} strokeLinecap="round" />
              <text x={(230 + xOf(xVal)) / 2} y={32} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#047857">
                距离 = {dist}
              </text>
            </>
          )}
          <circle cx={230} cy={66} r={5} fill="#dc2626" />
          <circle cx={xOf(xVal)} cy={66} r={7.5} fill="#2563eb" stroke="#fff" strokeWidth={2} />
        </svg>
      </div>

      <div style={{ background: '#fffbeb', borderRadius: 10, padding: 12, border: '1px solid #fde68a', fontSize: 13.5, color: '#92400e' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center', justifyContent: 'space-between' }}>
          <span><strong>逆向思考（已知 |x| = {targetAbs}）：</strong></span>
          <div style={{ display: 'flex', gap: 6 }}>
            {[0, 1, 2, 3, 4, 5].map((k) => (
              <button
                key={k}
                onClick={() => setTargetAbs(k)}
                style={{ width: 28, height: 28, borderRadius: 6, border: targetAbs === k ? '2px solid #d97706' : '1px solid #fcd34d', background: targetAbs === k ? '#f59e0b' : '#fff', color: targetAbs === k ? '#fff' : '#92400e', fontWeight: 700, cursor: 'pointer' }}
              >
                {k}
              </button>
            ))}
          </div>
        </div>
        <div style={{ marginTop: 6 }}>
          {targetAbs === 0
            ? '到原点距离为 0 的点只有 1 个：x = 0！'
            : `到原点距离为 ${targetAbs} 的点左右各有 1 个：x = +${targetAbs} 或 x = -${targetAbs}（千万别漏掉负解！）`}
        </div>
      </div>
    </div>
  );
}
