'use client';

import React, { useState } from 'react';

export default function PolygonExteriorSumG8Lab() {
  const [n, setN] = useState<number>(5);
  const [shrink, setShrink] = useState<boolean>(false);

  const cx = 178;
  const cy = 144;
  const r = shrink ? 6 : 74;
  const verts = Array.from({ length: n }, (_, i) => {
    const ang = -Math.PI / 2 + (i * 2 * Math.PI) / n;
    return { x: cx + r * Math.cos(ang), y: cy + r * Math.sin(ang) };
  });

  const extDeg = +(360 / n).toFixed(1);
  const intDeg = +(180 - extDeg).toFixed(1);

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 285" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={26} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          多边形外角和定理：无论几边形，外角和永远恒等于 360°（绕一圈正好转一整周）！
        </text>

        {/* Left polygon + extended rays */}
        <polygon
          points={verts.map((v) => `${v.x},${v.y}`).join(' ')}
          fill="rgba(59,130,246,0.14)"
          stroke="#2563eb"
          strokeWidth={2.4}
        />
        {verts.map((v, i) => {
          const next = verts[(i + 1) % n];
          const dx = next.x - v.x;
          const dy = next.y - v.y;
          const len = Math.hypot(dx, dy) || 1;
          const ux = dx / len;
          const uy = dy / len;
          return (
            <line
              key={i}
              x1={next.x}
              y1={next.y}
              x2={next.x + ux * 42}
              y2={next.y + uy * 42}
              stroke="#e11d48"
              strokeWidth={2.2}
              strokeDasharray="4 3"
            />
          );
        })}
        {shrink && (
          <circle cx={cx} cy={cy} r={28} fill="rgba(225,29,72,0.18)" stroke="#e11d48" strokeWidth={2.5} />
        )}
        <text x={cx} y={232} textAnchor="middle" fontSize={12} fontWeight={800} fill="#be123c">
          {shrink ? '缩成一点：所有外角正好拼满一整圆 360°！' : `每个顶点向外转 ${extDeg}°，转 ${n} 次共 360°`}
        </text>

        {/* Right shortcut card */}
        <rect x={312} y={48} width={314} height={184} rx={12} fill="#ffffff" stroke="#cbd5e1" />
        <text x={469} y={76} textAnchor="middle" fontSize={14.5} fontWeight={900} fill="#1e293b">正 {n} 边形内外角速算</text>
        <text x={469} y={108} textAnchor="middle" fontSize={15} fontWeight={900} fill="#e11d48">
          外角和 = 360°（永远不变！）
        </text>
        <text x={469} y={138} textAnchor="middle" fontSize={14} fontWeight={800} fill="#1d4ed8">
          每个外角 = 360° ÷ {n} = {extDeg}°
        </text>
        <text x={469} y={166} textAnchor="middle" fontSize={14} fontWeight={800} fill="#047857">
          每个内角 = 180° - {extDeg}° = {intDeg}°
        </text>
        <rect x={328} y={182} width={282} height={38} rx={8} fill="#fefce8" stroke="#fde047" />
        <text x={469} y={206} textAnchor="middle" fontSize={12} fontWeight={800} fill="#854d0e">
          神技：知内角 {intDeg}° 求边数 ⇒ 360°÷(180°-{intDeg}°) = {n}！
        </text>

        <rect x={36} y={244} width={588} height={30} rx={8} fill="#ecfdf5" stroke="#6ee7b7" />
        <text x={330} y={264} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#065f46">
          做题捷径：遇到正多边形“已知每个内角求边数”，千万别列方程，先用 180° 减出外角再除 360°！
        </text>
      </svg>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 12, alignItems: 'center' }}>
        {[3, 4, 5, 6, 8].map((v) => (
          <button
            key={v}
            type="button"
            onClick={() => setN(v)}
            style={{
              padding: '5px 11px',
              borderRadius: 8,
              border: '1px solid',
              borderColor: n === v ? '#0284c7' : '#cbd5e1',
              background: n === v ? '#0284c7' : '#ffffff',
              color: n === v ? '#ffffff' : '#334155',
              fontWeight: 700,
              fontSize: 13,
              cursor: 'pointer',
            }}
          >
            正 {v} 边形
          </button>
        ))}
        <button
          type="button"
          onClick={() => setShrink((v) => !v)}
          style={{
            marginLeft: 'auto',
            padding: '5px 12px',
            borderRadius: 8,
            border: '1px solid #e11d48',
            background: shrink ? '#e11d48' : '#ffffff',
            color: shrink ? '#ffffff' : '#be123c',
            fontWeight: 700,
            fontSize: 13,
            cursor: 'pointer',
          }}
        >
          {shrink ? '还原多边形' : '一键缩放拼成 360° 圆周'}
        </button>
      </div>
    </div>
  );
}
