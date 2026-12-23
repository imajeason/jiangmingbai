'use client';

import React, { useState } from 'react';

export default function SectorBasicsLab() {
  const [angle, setAngle] = useState<number>(90);

  const cx = 150;
  const cy = 115;
  const r = 82;
  const startRad = -Math.PI / 2;
  const endRad = startRad + (angle * Math.PI) / 180;
  const x0 = cx + r * Math.cos(startRad);
  const y0 = cy + r * Math.sin(startRad);
  const x1 = cx + r * Math.cos(endRad);
  const y1 = cy + r * Math.sin(endRad);
  const large = angle > 180 ? 1 : 0;

  const d =
    angle >= 360
      ? `M ${cx} ${cy - r} A ${r} ${r} 0 1 1 ${cx - 0.01} ${cy - r} Z`
      : `M ${cx} ${cy} L ${x0} ${y0} A ${r} ${r} 0 ${large} 1 ${x1} ${y1} Z`;

  const pct = Math.round((angle / 360) * 100);
  const presets = [45, 90, 120, 180, 270];

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 12, alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {presets.map((p) => (
            <button
              key={p}
              onClick={() => setAngle(p)}
              style={{
                padding: '5px 12px',
                borderRadius: 999,
                border: angle === p ? '1.5px solid #d97706' : '1px solid #cbd5e1',
                background: angle === p ? '#f59e0b' : '#f8fafc',
                color: angle === p ? '#fff' : '#0f172a',
                fontSize: 13,
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              {p}°
            </button>
          ))}
        </div>
        <label style={{ fontSize: 13, fontWeight: 700, color: '#0f172a', display: 'flex', alignItems: 'center', gap: 8 }}>
          圆心角：{angle}°
          <input type="range" min={15} max={359} value={Math.min(angle, 359)} onChange={(e) => setAngle(Number(e.target.value))} />
        </label>
      </div>

      <div style={{ background: '#f8fafc', borderRadius: 12, padding: 10, border: '1px solid #e2e8f0', textAlign: 'center' }}>
        <svg viewBox="0 0 300 230" style={{ width: '100%', maxWidth: 360, height: 'auto', display: 'block', margin: '0 auto' }}>
          <circle cx={cx} cy={cy} r={r} fill="#f1f5f9" stroke="#cbd5e1" strokeWidth={2} strokeDasharray="5 4" />
          <path d={d} fill="#fde68a" stroke="#b45309" strokeWidth={2.5} />
          <circle cx={cx} cy={cy} r={4.5} fill="#0f172a" />
          <text x={cx - 16} y={cy + 4} fontSize={12} fontWeight={800} fill="#0f172a">O</text>
          <text x={cx} y={220} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#92400e">
            一条弧 + 两条半径 = 扇形（圆心角 {angle}°）
          </text>
        </svg>
      </div>

      <div style={{ marginTop: 12, padding: '10px 14px', borderRadius: 10, background: '#fffbeb', color: '#92400e', fontSize: 13.5, display: 'flex', flexWrap: 'wrap', gap: 14, justifyContent: 'space-between' }}>
        <span>占整个圆的比例：<strong>{angle}/360 ≈ {pct}%</strong></span>
        <span>
          {angle === 180 ? '刚好是半圆！' : angle === 90 ? '刚好是四分之一圆！' : angle === 45 ? '刚好是八分之一圆！' : '圆心角越大，扇形面积越大。'}
        </span>
      </div>
    </div>
  );
}
