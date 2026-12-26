'use client';

import React, { useState } from 'react';

export default function CartesianPlaneG7Lab() {
  const [px, setPx] = useState<number>(3);
  const [py, setPy] = useState<number>(2);

  const cx = 190;
  const cy = 112;
  const step = 28;
  const sx = cx + px * step;
  const sy = cy - py * step;

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      {/* 坐标系主舞台 */}
      <div style={{ background: '#f8fafc', borderRadius: 12, padding: 10, border: '1px solid #e2e8f0', marginBottom: 12 }}>
        <svg viewBox="0 0 380 224" style={{ width: '100%', maxWidth: 460, height: 'auto', display: 'block', margin: '0 auto' }}>
          {/* 网格 */}
          {[-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map((i) => (
            <line key={'vx' + i} x1={cx + i * step} y1={14} x2={cx + i * step} y2={210} stroke="#e2e8f0" strokeWidth={1} />
          ))}
          {[-3, -2, -1, 0, 1, 2, 3].map((j) => (
            <line key={'hy' + j} x1={32} y1={cy - j * step} x2={348} y2={cy - j * step} stroke="#e2e8f0" strokeWidth={1} />
          ))}

          {/* x 轴与 y 轴 */}
          <line x1={26} y1={cy} x2={356} y2={cy} stroke="#0f172a" strokeWidth={2.4} />
          <polygon points="356,112 346,107 346,117" fill="#0f172a" />
          <text x={364} y={cy + 4} fontSize={13} fontWeight={800} fill="#0f172a">x</text>

          <line x1={cx} y1={214} x2={cx} y2={12} stroke="#0f172a" strokeWidth={2.4} />
          <polygon points="190,12 185,22 195,22" fill="#0f172a" />
          <text x={cx + 8} y={20} fontSize={13} fontWeight={800} fill="#0f172a">y</text>
          <text x={cx - 12} y={cy + 14} fontSize={12} fontWeight={700} fill="#475569">O</text>

          {/* 坐标刻度 */}
          {[-4, -2, 2, 4].map((i) => (
            <text key={'tx' + i} x={cx + i * step} y={cy + 14} textAnchor="middle" fontSize={11} fill="#64748b">{i}</text>
          ))}
          {[-2, 2].map((j) => (
            <text key={'ty' + j} x={cx - 12} y={cy - j * step + 4} textAnchor="end" fontSize={11} fill="#64748b">{j}</text>
          ))}

          {/* 垂线投影到 x 轴与 y 轴 */}
          <line x1={sx} y1={sy} x2={sx} y2={cy} stroke="#2563eb" strokeWidth={2.2} strokeDasharray="5 4" />
          <line x1={sx} y1={sy} x2={cx} y2={sy} stroke="#059669" strokeWidth={2.2} strokeDasharray="5 4" />
          <circle cx={sx} cy={cy} r={4} fill="#2563eb" />
          <circle cx={cx} cy={sy} r={4} fill="#059669" />

          {/* 点 P */}
          <circle cx={sx} cy={sy} r={6.5} fill="#ef4444" stroke="#ffffff" strokeWidth={2} />
          <text x={sx + (px >= 0 ? 10 : -10)} y={sy + (py >= 0 ? -10 : 18)} textAnchor={px >= 0 ? 'start' : 'end'} fontSize={13.5} fontWeight={800} fill="#dc2626">
            P({px}, {py})
          </text>
        </svg>
      </div>

      {/* 紧贴画布正下方的坐标滑块 */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 12 }}>
        <label style={{ flex: '1 1 170px', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 10, padding: 10, fontSize: 13 }}>
          <div style={{ fontWeight: 700, color: '#1d4ed8', marginBottom: 4 }}>横坐标 x = {px}（向 x 轴作垂线）</div>
          <input type="range" min={-5} max={5} value={px} onChange={(e) => setPx(Number(e.target.value))} style={{ width: '100%' }} />
        </label>
        <label style={{ flex: '1 1 170px', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 10, padding: 10, fontSize: 13 }}>
          <div style={{ fontWeight: 700, color: '#047857', marginBottom: 4 }}>纵坐标 y = {py}（向 y 轴作垂线）</div>
          <input type="range" min={-3} max={3} value={py} onChange={(e) => setPy(Number(e.target.value))} style={{ width: '100%' }} />
        </label>
      </div>

      <div style={{ padding: '10px 14px', borderRadius: 10, background: '#eff6ff', color: '#1e3a8a', fontSize: 13.5, lineHeight: 1.6 }}>
        <strong>读点口诀（先横后纵）：</strong>从点 P 先垂直落到 x 轴读出横坐标 <strong>{px}</strong>，再水平靠到 y 轴读出纵坐标 <strong>{py}</strong>，记作 <strong>P({px}, {py})</strong>！
      </div>
    </div>
  );
}
