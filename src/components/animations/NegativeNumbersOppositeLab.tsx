'use client';

import React, { useState } from 'react';

export default function NegativeNumbersOppositeLab() {
  const [temp, setTemp] = useState<number>(-4);
  const [temp2, setTemp2] = useState<number>(3);

  const yFromTemp = (t: number) => 115 - t * 6.5; // -15..15 mapped cleanly

  const higher = temp === temp2 ? '两地一样冷热' : temp > temp2 ? `城市 A（${temp > 0 ? `+${temp}` : temp}℃）更暖和` : `城市 B（${temp2 > 0 ? `+${temp2}` : temp2}℃）更暖和`;
  const diff = Math.abs(temp - temp2);

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: 12, marginBottom: 14 }}>
        <label style={{ background: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: 10, padding: 10, fontSize: 13 }}>
          <div style={{ fontWeight: 700, color: '#1e3a8a', marginBottom: 4 }}>城市 A 气温：{temp > 0 ? `+${temp}` : temp} ℃</div>
          <input type="range" min={-15} max={15} value={temp} onChange={(e) => setTemp(Number(e.target.value))} style={{ width: '100%' }} />
        </label>
        <label style={{ background: '#fffbeb', border: '1px solid #fde68a', borderRadius: 10, padding: 10, fontSize: 13 }}>
          <div style={{ fontWeight: 700, color: '#92400e', marginBottom: 4 }}>城市 B 气温：{temp2 > 0 ? `+${temp2}` : temp2} ℃</div>
          <input type="range" min={-15} max={15} value={temp2} onChange={(e) => setTemp2(Number(e.target.value))} style={{ width: '100%' }} />
        </label>
      </div>

      <div style={{ background: '#f8fafc', borderRadius: 12, padding: 12, border: '1px solid #e2e8f0' }}>
        <svg viewBox="0 0 460 230" style={{ width: '100%', maxWidth: 500, height: 'auto', display: 'block', margin: '0 auto' }}>
          {/* Horizontal number line */}
          <line x1={30} y1={180} x2={430} y2={180} stroke="#334155" strokeWidth={2.5} />
          {[-15, -10, -5, 0, 5, 10, 15].map((tick) => {
            const x = 230 + tick * 12;
            return (
              <g key={tick}>
                <line x1={x} y1={174} x2={x} y2={186} stroke="#334155" strokeWidth={tick === 0 ? 3 : 1.5} />
                <text x={x} y={204} textAnchor="middle" fontSize={11.5} fontWeight={tick === 0 ? 800 : 500} fill={tick === 0 ? '#dc2626' : '#475569'}>
                  {tick > 0 ? `+${tick}` : tick}
                </text>
              </g>
            );
          })}
          {/* Thermometers */}
          <g transform="translate(130, 0)">
            <rect x={-14} y={14} width={28} height={148} rx={14} fill="#ffffff" stroke="#64748b" strokeWidth={2} />
            <rect
              x={-8}
              y={Math.min(yFromTemp(temp), 115)}
              width={16}
              height={Math.abs(yFromTemp(temp) - 115)}
              fill={temp >= 0 ? '#ef4444' : '#3b82f6'}
              rx={4}
            />
            <line x1={-22} y1={115} x2={22} y2={115} stroke="#0f172a" strokeWidth={1.5} strokeDasharray="3 2" />
            <text x={-26} y={119} textAnchor="end" fontSize={11} fontWeight={700} fill="#0f172a">0℃</text>
            <text x={0} y={11} textAnchor="middle" fontSize={12} fontWeight={800} fill="#1d4ed8">A: {temp > 0 ? `+${temp}` : temp}℃</text>
          </g>

          <g transform="translate(330, 0)">
            <rect x={-14} y={14} width={28} height={148} rx={14} fill="#ffffff" stroke="#64748b" strokeWidth={2} />
            <rect
              x={-8}
              y={Math.min(yFromTemp(temp2), 115)}
              width={16}
              height={Math.abs(yFromTemp(temp2) - 115)}
              fill={temp2 >= 0 ? '#f59e0b' : '#0284c7'}
              rx={4}
            />
            <line x1={-22} y1={115} x2={22} y2={115} stroke="#0f172a" strokeWidth={1.5} strokeDasharray="3 2" />
            <text x={26} y={119} fontSize={11} fontWeight={700} fill="#0f172a">0℃</text>
            <text x={0} y={11} textAnchor="middle" fontSize={12} fontWeight={800} fill="#b45309">B: {temp2 > 0 ? `+${temp2}` : temp2}℃</text>
          </g>

          {/* Points on number line */}
          <circle cx={230 + temp * 12} cy={180} r={6} fill="#2563eb" />
          <circle cx={230 + temp2 * 12} cy={180} r={6} fill="#f59e0b" />
          <text x={230} y={222} textAnchor="middle" fontSize={11.5} fill="#475569">数轴上越往右越大；0 既不是正数也不是负数！</text>
        </svg>
      </div>

      <div style={{ marginTop: 12, padding: '10px 14px', borderRadius: 10, background: '#eff6ff', color: '#1e3a8a', fontSize: 13.5, display: 'flex', flexWrap: 'wrap', gap: 14, justifyContent: 'space-between' }}>
        <span>比较结果：<strong>{higher}</strong></span>
        <span>两地温差：<strong>{diff} ℃</strong></span>
      </div>
    </div>
  );
}
