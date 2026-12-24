'use client';

import React, { useState } from 'react';

export default function LettersNumbersG7Lab() {
  const [n, setN] = useState<number>(4);
  const matches = 3 * n + 1;

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <label style={{ display: 'block', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 10, padding: 10, fontSize: 13, marginBottom: 14 }}>
        <div style={{ fontWeight: 700, marginBottom: 4 }}>
          用火柴棒连着搭正方形：正方形个数 n = {n} → 共需 <strong>3n + 1 = {matches}</strong> 根火柴！
        </div>
        <input type="range" min={1} max={7} value={n} onChange={(e) => setN(Number(e.target.value))} style={{ width: '100%' }} />
      </label>

      <div style={{ background: '#f8fafc', borderRadius: 12, padding: 14, border: '1px solid #e2e8f0', marginBottom: 12 }}>
        <svg viewBox="0 0 460 110" style={{ width: '100%', height: 'auto', display: 'block' }}>
          {/* First left vertical stick (the "+1") */}
          <line x1={30} y1={24} x2={30} y2={82} stroke="#ef4444" strokeWidth={5} strokeLinecap="round" />
          {/* Each square adds 3 sticks (top, right, bottom) */}
          {Array.from({ length: n }).map((_, i) => {
            const x = 30 + i * 58;
            return (
              <g key={i}>
                <line x1={x} y1={24} x2={x + 58} y2={24} stroke="#2563eb" strokeWidth={5} strokeLinecap="round" />
                <line x1={x + 58} y1={24} x2={x + 58} y2={82} stroke="#2563eb" strokeWidth={5} strokeLinecap="round" />
                <line x1={x} y1={82} x2={x + 58} y2={82} stroke="#2563eb" strokeWidth={5} strokeLinecap="round" />
                <text x={x + 29} y={58} textAnchor="middle" fontSize={13} fontWeight={800} fill="#1e3a8a">第{i + 1}个</text>
              </g>
            );
          })}
          <text x={230} y={104} textAnchor="middle" fontSize={12} fontWeight={700} fill="#475569">
            红色起始 1 根 + 每个正方形新增 3 根蓝色 = 3 × {n} + 1 = {matches} 根
          </text>
        </svg>
      </div>

      <div style={{ padding: '10px 14px', borderRadius: 10, background: '#eff6ff', color: '#1e3a8a', fontSize: 13.5 }}>
        <strong>字母的力量：</strong>哪怕要搭 <strong>n = 100</strong> 个正方形，也不用一根一根数，直接套公式 3 × 100 + 1 = <strong>301 根</strong>！
      </div>
    </div>
  );
}
