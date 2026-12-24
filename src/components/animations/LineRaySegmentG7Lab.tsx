'use client';

import React, { useState } from 'react';

export default function LineRaySegmentG7Lab() {
  const [n, setN] = useState<number>(4);

  const segments = (n * (n - 1)) / 2;
  const rays = 2 * n;
  const labels = ['A', 'B', 'C', 'D', 'E', 'F'].slice(0, n);

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <label style={{ display: 'block', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 10, padding: 10, fontSize: 13.5, marginBottom: 14 }}>
        <div style={{ fontWeight: 700, marginBottom: 4 }}>
          直线上共线的点数 n = {n} 个（拖动滑块看线段与射线数量变化！）
        </div>
        <input type="range" min={2} max={6} value={n} onChange={(e) => setN(Number(e.target.value))} style={{ width: '100%' }} />
      </label>

      <div style={{ background: '#f8fafc', borderRadius: 12, padding: 12, border: '1px solid #e2e8f0', marginBottom: 14 }}>
        <svg viewBox="0 0 460 96" style={{ width: '100%', height: 'auto', display: 'block' }}>
          {/* Infinite line with arrows both ends */}
          <line x1={26} y1={46} x2={434} y2={46} stroke="#2563eb" strokeWidth={3} />
          <polygon points="18,46 30,40 30,52" fill="#2563eb" />
          <polygon points="442,46 430,40 430,52" fill="#2563eb" />
          {labels.map((lb, i) => {
            const x = 70 + (i / Math.max(1, n - 1)) * 320;
            return (
              <g key={lb}>
                <circle cx={x} cy={46} r={6.5} fill="#ef4444" stroke="#fff" strokeWidth={2} />
                <text x={x} y={72} textAnchor="middle" fontSize={14} fontWeight={800} fill="#0f172a">
                  {lb}
                </text>
              </g>
            );
          })}
          <text x={230} y={22} textAnchor="middle" fontSize={12} fontWeight={700} fill="#1e3a8a">
            每个点向左右各发出 1 条射线（共 2 条），任意 2 点连成 1 条线段
          </text>
        </svg>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 10, marginBottom: 12 }}>
        <div style={{ background: '#eff6ff', borderRadius: 10, padding: 12, textAlign: 'center', color: '#1e3a8a' }}>
          <div style={{ fontSize: 12 }}>直线条数</div>
          <div style={{ fontSize: 22, fontWeight: 800 }}>1 条</div>
        </div>
        <div style={{ background: '#fffbeb', borderRadius: 10, padding: 12, textAlign: 'center', color: '#92400e' }}>
          <div style={{ fontSize: 12 }}>射线条数 (2n)</div>
          <div style={{ fontSize: 22, fontWeight: 800 }}>{rays} 条</div>
        </div>
        <div style={{ background: '#ecfdf5', borderRadius: 10, padding: 12, textAlign: 'center', color: '#065f46' }}>
          <div style={{ fontSize: 12 }}>线段条数 n(n-1)/2</div>
          <div style={{ fontSize: 22, fontWeight: 800 }}>{segments} 条</div>
        </div>
      </div>

      <div style={{ padding: '10px 14px', borderRadius: 10, background: '#fef2f2', color: '#991b1b', fontSize: 13 }}>
        <strong>表示法铁律：</strong>直线 AB = 直线 BA，线段 AB = 线段 BA，但 <strong>射线 AB ≠ 射线 BA</strong>（端点字母必须写在前面！）。
      </div>
    </div>
  );
}
