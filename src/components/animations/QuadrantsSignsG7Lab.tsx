'use client';

import React, { useState } from 'react';

export default function QuadrantsSignsG7Lab() {
  const [px, setPx] = useState<number>(-3);
  const [py, setPy] = useState<number>(2);

  const cx = 190;
  const cy = 110;
  const step = 28;
  const sx = cx + px * step;
  const sy = cy - py * step;

  let region = '';
  let color = '#1d4ed8';
  if (px === 0 && py === 0) { region = '原点 O（既在 x 轴又在 y 轴，不属于任何象限）'; color = '#64748b'; }
  else if (py === 0) { region = 'x 轴上（纵坐标 y = 0，不属于任何象限！）'; color = '#d97706'; }
  else if (px === 0) { region = 'y 轴上（横坐标 x = 0，不属于任何象限！）'; color = '#d97706'; }
  else if (px > 0 && py > 0) { region = '第一象限（+, +）'; color = '#059669'; }
  else if (px < 0 && py > 0) { region = '第二象限（-, +）'; color = '#2563eb'; }
  else if (px < 0 && py < 0) { region = '第三象限（-, -）'; color = '#7c3aed'; }
  else { region = '第四象限（+, -）'; color = '#db2777'; }

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      {/* 快速测试按钮 */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
        {[
          { label: '第一象限 (3,2)', x: 3, y: 2 },
          { label: '第二象限 (-3,2)', x: -3, y: 2 },
          { label: '第三象限 (-2,-2)', x: -2, y: -2 },
          { label: '第四象限 (3,-2)', x: 3, y: -2 },
          { label: 'x 轴上 (-3,0)', x: -3, y: 0 },
          { label: 'y 轴上 (0,2)', x: 0, y: 2 },
        ].map((p) => (
          <button
            key={p.label}
            type="button"
            onClick={() => { setPx(p.x); setPy(p.y); }}
            style={{
              padding: '5px 10px', borderRadius: 999, border: '1px solid #cbd5e1', cursor: 'pointer', fontSize: 12.5, fontWeight: 700,
              background: px === p.x && py === p.y ? '#1d4ed8' : '#f8fafc',
              color: px === p.x && py === p.y ? '#ffffff' : '#334155',
            }}
          >
            {p.label}
          </button>
        ))}
      </div>

      {/* 四象限舞台 */}
      <div style={{ background: '#f8fafc', borderRadius: 12, padding: 10, border: '1px solid #e2e8f0', marginBottom: 12 }}>
        <svg viewBox="0 0 380 220" style={{ width: '100%', maxWidth: 460, height: 'auto', display: 'block', margin: '0 auto' }}>
          {/* 四象限淡底色 */}
          <rect x={cx} y={14} width={160} height={cy - 14} fill="rgba(16, 185, 129, 0.08)" />
          <rect x={30} y={14} width={cx - 30} height={cy - 14} fill="rgba(37, 99, 235, 0.08)" />
          <rect x={30} y={cy} width={cx - 30} height={196 - cy} fill="rgba(124, 58, 237, 0.08)" />
          <rect x={cx} y={cy} width={160} height={196 - cy} fill="rgba(219, 39, 119, 0.08)" />

          {/* 象限标注 */}
          <text x={275} y={36} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#059669">第一象限 (+, +)</text>
          <text x={108} y={36} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#2563eb">第二象限 (-, +)</text>
          <text x={108} y={190} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#7c3aed">第三象限 (-, -)</text>
          <text x={275} y={190} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#db2777">第四象限 (+, -)</text>

          {/* 坐标轴 */}
          <line x1={26} y1={cy} x2={356} y2={cy} stroke="#0f172a" strokeWidth={2.4} />
          <line x1={cx} y1={206} x2={cx} y2={12} stroke="#0f172a" strokeWidth={2.4} />
          <text x={362} y={cy + 4} fontSize={13} fontWeight={800} fill="#0f172a">x</text>
          <text x={cx + 8} y={20} fontSize={13} fontWeight={800} fill="#0f172a">y</text>

          {/* 到两轴的距离连线 */}
          <line x1={sx} y1={sy} x2={sx} y2={cy} stroke="#ef4444" strokeWidth={2.2} strokeDasharray="5 4" />
          <line x1={sx} y1={sy} x2={cx} y2={sy} stroke="#0ea5e9" strokeWidth={2.2} strokeDasharray="5 4" />
          <circle cx={sx} cy={sy} r={6.5} fill={color} stroke="#ffffff" strokeWidth={2} />
          <text x={sx + (px >= 0 ? 10 : -10)} y={sy - 10} textAnchor={px >= 0 ? 'start' : 'end'} fontSize={13} fontWeight={800} fill={color}>
            P({px}, {py})
          </text>
        </svg>
      </div>

      {/* 紧贴画布正下方的坐标滑块 */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 12 }}>
        <label style={{ flex: '1 1 170px', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 10, padding: 10, fontSize: 13 }}>
          <div style={{ fontWeight: 700, marginBottom: 4 }}>x = {px}（到 y 轴距离 |x| = {Math.abs(px)}）</div>
          <input type="range" min={-4} max={4} value={px} onChange={(e) => setPx(Number(e.target.value))} style={{ width: '100%' }} />
        </label>
        <label style={{ flex: '1 1 170px', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 10, padding: 10, fontSize: 13 }}>
          <div style={{ fontWeight: 700, marginBottom: 4 }}>y = {py}（到 x 轴距离 |y| = {Math.abs(py)}）</div>
          <input type="range" min={-3} max={3} value={py} onChange={(e) => setPy(Number(e.target.value))} style={{ width: '100%' }} />
        </label>
      </div>

      <div style={{ padding: '10px 14px', borderRadius: 10, background: '#f8fafc', borderLeft: `4px solid ${color}`, color: '#1e293b', fontSize: 13.5, lineHeight: 1.6 }}>
        <strong>当前位置：</strong>{region}
        <br />
        <strong>高频避坑：</strong>点 P(x, y) 到 <strong>x 轴</strong> 的距离看 <strong>|y| = {Math.abs(py)}</strong>，到 <strong>y 轴</strong> 的距离看 <strong>|x| = {Math.abs(px)}</strong>（别看反了！）。
      </div>
    </div>
  );
}
