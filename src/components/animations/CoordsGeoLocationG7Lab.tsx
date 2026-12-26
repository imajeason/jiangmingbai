'use client';

import React, { useState } from 'react';

const PLACES = [
  { id: 'school', name: '学校（基准）', x: 0, y: 0, color: '#0f172a' },
  { id: 'library', name: '图书馆', x: 3, y: 2, color: '#2563eb' },
  { id: 'park', name: '公园', x: -2, y: 3, color: '#059669' },
  { id: 'home', name: '小明家', x: 2, y: -2, color: '#d97706' },
];

export default function CoordsGeoLocationG7Lab() {
  const [unitMeters, setUnitMeters] = useState<number>(100);
  const [selectedId, setSelectedId] = useState<string>('library');

  const cx = 190;
  const cy = 114;
  const step = 30;
  const target = PLACES.find((p) => p.id === selectedId) || PLACES[1];
  const eastWest = target.x === 0 ? '正中' : target.x > 0 ? `正东 ${target.x * unitMeters} 米` : `正西 ${Math.abs(target.x) * unitMeters} 米`;
  const northSouth = target.y === 0 ? '正中' : target.y > 0 ? `正北 ${target.y * unitMeters} 米` : `正南 ${Math.abs(target.y) * unitMeters} 米`;

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      {/* 比例尺切换 + 地点选择 */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 12, justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {PLACES.filter((p) => p.id !== 'school').map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setSelectedId(p.id)}
              style={{
                padding: '6px 12px', borderRadius: 999, border: '1px solid #cbd5e1', cursor: 'pointer', fontSize: 13, fontWeight: 700,
                background: selectedId === p.id ? p.color : '#f8fafc', color: selectedId === p.id ? '#ffffff' : '#334155',
              }}
            >
              {p.name}
            </button>
          ))}
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {[100, 200].map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setUnitMeters(m)}
              style={{
                padding: '5px 10px', borderRadius: 8, border: '1px solid #94a3b8', cursor: 'pointer', fontSize: 12.5, fontWeight: 700,
                background: unitMeters === m ? '#0f172a' : '#f8fafc', color: unitMeters === m ? '#ffffff' : '#334155',
              }}
            >
              1 格 = {m} 米
            </button>
          ))}
        </div>
      </div>

      {/* 校园周边地图坐标系 */}
      <div style={{ background: '#f8fafc', borderRadius: 12, padding: 10, border: '1px solid #e2e8f0', marginBottom: 12 }}>
        <svg viewBox="0 0 380 220" style={{ width: '100%', maxWidth: 460, height: 'auto', display: 'block', margin: '0 auto' }}>
          {[-4, -3, -2, -1, 0, 1, 2, 3, 4].map((i) => (
            <line key={'gv' + i} x1={cx + i * step} y1={16} x2={cx + i * step} y2={204} stroke="#e2e8f0" strokeWidth={1} />
          ))}
          {[-3, -2, -1, 0, 1, 2, 3].map((j) => (
            <line key={'gh' + j} x1={52} y1={cy - j * step} x2={328} y2={cy - j * step} stroke="#e2e8f0" strokeWidth={1} />
          ))}

          {/* 正东 x 轴、正北 y 轴 */}
          <line x1={46} y1={cy} x2={338} y2={cy} stroke="#0f172a" strokeWidth={2.2} />
          <text x={346} y={cy + 4} fontSize={12} fontWeight={800} fill="#0f172a">东(x)</text>
          <line x1={cx} y1={206} x2={cx} y2={16} stroke="#0f172a" strokeWidth={2.2} />
          <text x={cx + 8} y={24} fontSize={12} fontWeight={800} fill="#0f172a">北(y)</text>

          {/* 选中地点的直角路径 */}
          <line x1={cx} y1={cy} x2={cx + target.x * step} y2={cy} stroke={target.color} strokeWidth={3} strokeDasharray="6 4" />
          <line x1={cx + target.x * step} y1={cy} x2={cx + target.x * step} y2={cy - target.y * step} stroke={target.color} strokeWidth={3} strokeDasharray="6 4" />

          {PLACES.map((p) => {
            const sx = cx + p.x * step;
            const sy = cy - p.y * step;
            const isSel = p.id === selectedId;
            return (
              <g key={p.id}>
                <circle cx={sx} cy={sy} r={isSel ? 7 : 5} fill={p.color} stroke="#ffffff" strokeWidth={2} />
                <text x={sx + 8} y={sy - 6} fontSize={12} fontWeight={800} fill={p.color}>
                  {p.name}({p.x * unitMeters}, {p.y * unitMeters})
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div style={{ padding: '10px 14px', borderRadius: 10, background: '#eff6ff', color: '#1e3a8a', fontSize: 13.5, lineHeight: 1.6 }}>
        <strong>三步定位结果：</strong>以学校为原点 O(0, 0)，正东为 x 轴、正北为 y 轴，比例尺 1 格 = {unitMeters} 米：
        <strong> {target.name}</strong> 位于学校 <strong>{eastWest}、{northSouth}</strong>，坐标为 <strong>({target.x * unitMeters}, {target.y * unitMeters})</strong>！
      </div>
    </div>
  );
}
