'use client';

import React, { useState } from 'react';

export default function TranslationPropsG7Lab() {
  const [shiftX, setShiftX] = useState<number>(120);
  const [shiftY, setShiftY] = useState<number>(24);
  const [showLinks, setShowLinks] = useState<boolean>(true);

  const orig = [
    { name: 'A', x: 64, y: 52 },
    { name: 'B', x: 42, y: 136 },
    { name: 'C', x: 132, y: 122 },
  ];
  const moved = orig.map((p) => ({ name: p.name + "'", x: p.x + shiftX, y: p.y + shiftY }));
  const dist = Math.hypot(shiftX, shiftY).toFixed(0);

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 12, justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ fontSize: 13.5, fontWeight: 700, color: '#0f172a' }}>
          拖动滑块观察：平移只改变位置，<strong>形状与大小 100% 不变</strong>！
        </div>
        <button
          type="button"
          onClick={() => setShowLinks((v) => !v)}
          style={{
            padding: '6px 12px', borderRadius: 999, border: '1px solid #f59e0b', cursor: 'pointer', fontSize: 13, fontWeight: 700,
            background: showLinks ? '#f59e0b' : '#fffbeb', color: showLinks ? '#ffffff' : '#b45309',
          }}
        >
          {showLinks ? '隐藏对应点连线' : '显示对应点连线 AA\'/BB\'/CC\''}
        </button>
      </div>

      {/* 主画布 */}
      <div style={{ background: '#f8fafc', borderRadius: 12, padding: 10, border: '1px solid #e2e8f0', marginBottom: 12 }}>
        <svg viewBox="0 0 380 210" style={{ width: '100%', maxWidth: 460, height: 'auto', display: 'block', margin: '0 auto' }}>
          {/* 对应点连线（平行且相等） */}
          {showLinks && orig.map((p, i) => (
            <line
              key={p.name}
              x1={p.x}
              y1={p.y}
              x2={moved[i].x}
              y2={moved[i].y}
              stroke="#f59e0b"
              strokeWidth={2.2}
              strokeDasharray="6 4"
            />
          ))}

          {/* 原三角形 ABC */}
          <polygon
            points={orig.map((p) => `${p.x},${p.y}`).join(' ')}
            fill="rgba(59, 130, 246, 0.2)"
            stroke="#2563eb"
            strokeWidth={3}
          />
          {orig.map((p) => (
            <g key={p.name}>
              <circle cx={p.x} cy={p.y} r={4.5} fill="#2563eb" />
              <text x={p.x - 10} y={p.y - 6} fontSize={13} fontWeight={800} fill="#1d4ed8">{p.name}</text>
            </g>
          ))}

          {/* 平移后三角形 A'B'C' */}
          <polygon
            points={moved.map((p) => `${p.x},${p.y}`).join(' ')}
            fill="rgba(16, 185, 129, 0.24)"
            stroke="#059669"
            strokeWidth={3}
          />
          {moved.map((p) => (
            <g key={p.name}>
              <circle cx={p.x} cy={p.y} r={4.5} fill="#059669" />
              <text x={p.x + 8} y={p.y - 6} fontSize={13} fontWeight={800} fill="#047857">{p.name}</text>
            </g>
          ))}
        </svg>
      </div>

      {/* 紧贴画布正下方的方向与距离滑块 */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 12 }}>
        <label style={{ flex: '1 1 170px', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 10, padding: 10, fontSize: 13 }}>
          <div style={{ fontWeight: 700, marginBottom: 4 }}>水平平移：向右 {shiftX} px</div>
          <input type="range" min={20} max={210} value={shiftX} onChange={(e) => setShiftX(Number(e.target.value))} style={{ width: '100%' }} />
        </label>
        <label style={{ flex: '1 1 170px', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 10, padding: 10, fontSize: 13 }}>
          <div style={{ fontWeight: 700, marginBottom: 4 }}>竖直平移：{shiftY >= 0 ? `向下 ${shiftY}` : `向上 ${-shiftY}`} px</div>
          <input type="range" min={-30} max={50} value={shiftY} onChange={(e) => setShiftY(Number(e.target.value))} style={{ width: '100%' }} />
        </label>
      </div>

      <div style={{ padding: '10px 14px', borderRadius: 10, background: '#ecfdf5', color: '#065f46', fontSize: 13.5, lineHeight: 1.6 }}>
        <strong>核心性质：</strong>对应点连线 <strong>AA&apos; ∥ BB&apos; ∥ CC&apos;</strong>（或在同一直线上），且长度完全相等：
        <strong> AA&apos; = BB&apos; = CC&apos; = {dist} px</strong>！
      </div>
    </div>
  );
}
