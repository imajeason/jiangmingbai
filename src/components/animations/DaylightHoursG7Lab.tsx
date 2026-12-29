'use client';

import React, { useState } from 'react';

interface CityDaylight {
  id: string;
  name: string;
  lat: string;
  // Hours at: 春分(3月), 立夏(5月), 夏至(6月), 立秋(8月), 秋分(9月), 立冬(11月), 冬至(12月)
  hours: number[];
}

const LABELS = ['春分', '立夏', '夏至', '立秋', '秋分', '立冬', '冬至'];

const CITIES: CityDaylight[] = [
  { id: 'haikou', name: '海口（低纬 20°N）', lat: '20°N', hours: [12.1, 13.0, 13.3, 12.9, 12.1, 11.2, 10.9] },
  { id: 'beijing', name: '北京（中纬 40°N）', lat: '40°N', hours: [12.1, 14.1, 15.0, 14.0, 12.2, 10.2, 9.3] },
  { id: 'harbin', name: '哈尔滨（较高纬 46°N）', lat: '46°N', hours: [12.1, 14.7, 15.8, 14.5, 12.2, 9.7, 8.6] },
];

export default function DaylightHoursG7Lab() {
  const [cityIdx, setCityIdx] = useState<number>(1);
  const c = CITIES[cityIdx];

  const maxH = Math.max(...c.hours);
  const minH = Math.min(...c.hours);
  const diffH = +(maxH - minH).toFixed(1);

  const mapX = (i: number) => 84 + i * 82;
  const mapY = (h: number) => 204 - ((h - 7) / 10) * 138;

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 285" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={26} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          日昼时长规律探究：夏至最长、冬至最短，纬度越高极差越大！
        </text>

        {/* 12h equinox reference line */}
        <line x1={68} y1={mapY(12)} x2={598} y2={mapY(12)} stroke="#94a3b8" strokeDasharray="5 4" strokeWidth={1.6} />
        <text x={604} y={mapY(12) + 4} fontSize={11} fontWeight={700} fill="#64748b">12h</text>

        {/* Axes */}
        <line x1={68} y1={204} x2={600} y2={204} stroke="#334155" strokeWidth={2} />
        <line x1={68} y1={204} x2={68} y2={48} stroke="#334155" strokeWidth={2} />
        <text x={62} y={44} textAnchor="end" fontSize={11} fontWeight={700} fill="#475569">昼长(h)</text>

        {/* Curve */}
        <polyline
          fill="none"
          stroke="#f59e0b"
          strokeWidth={3.2}
          points={c.hours.map((h, i) => `${mapX(i)},${mapY(h)}`).join(' ')}
        />

        {c.hours.map((h, i) => (
          <g key={LABELS[i]}>
            <circle
              cx={mapX(i)}
              cy={mapY(h)}
              r={i === 2 || i === 6 ? 7.5 : 5.5}
              fill={i === 2 ? '#e11d48' : i === 6 ? '#2563eb' : '#f59e0b'}
              stroke="#ffffff"
              strokeWidth={2}
            />
            <text x={mapX(i)} y={mapY(h) - 10} textAnchor="middle" fontSize={11.5} fontWeight={800} fill="#1e293b">{h}h</text>
            <text x={mapX(i)} y={221} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#475569">{LABELS[i]}</text>
          </g>
        ))}

        {/* Summary panel */}
        <rect x={44} y={232} width={572} height={44} rx={10} fill="#fefce8" stroke="#fde047" />
        <text x={330} y={251} textAnchor="middle" fontSize={13} fontWeight={800} fill="#854d0e">
          {c.name}：夏至最长 {maxH}h，冬至最短 {minH}h，全年昼长极差 = {diffH} 小时
        </text>
        <text x={330} y={268} textAnchor="middle" fontSize={11.5} fontWeight={600} fill="#a16207">
          切换不同纬度城市对比：从海口(2.4h) → 北京(5.7h) → 哈尔滨(7.2h)，纬度越高夏冬昼长差越悬殊！
        </text>
      </svg>

      {/* Controls */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12, alignItems: 'center' }}>
        {CITIES.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setCityIdx(idx)}
            style={{
              padding: '5px 12px',
              borderRadius: 8,
              border: '1px solid',
              borderColor: cityIdx === idx ? '#d97706' : '#cbd5e1',
              background: cityIdx === idx ? '#d97706' : '#ffffff',
              color: cityIdx === idx ? '#ffffff' : '#334155',
              fontWeight: 700,
              fontSize: 13,
              cursor: 'pointer',
            }}
          >
            {item.name}
          </button>
        ))}
      </div>
    </div>
  );
}
