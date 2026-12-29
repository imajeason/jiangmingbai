'use client';

import React, { useState } from 'react';

export default function CompassPerpBisectorG8Lab() {
  // Segment AB length = 160 (from x=110 to x=270, y=144), half = 80.
  // Adjustable compass radius r from 60 to 115!
  const [radius, setRadius] = useState<number>(100);

  const ax = 110;
  const bx = 270;
  const cy = 144;
  const half = (bx - ax) / 2; // 80
  const mx = (ax + bx) / 2; // 190
  const canIntersect = radius > half;
  const dy = canIntersect ? Math.sqrt(radius * radius - half * half) : 0;

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 285" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={26} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          尺规作线段垂直平分线：圆规半径必须【大于 ½AB】，才能交出两点 C、D！
        </text>

        {/* Left drawing area */}
        <rect x={36} y={44} width={308} height={192} rx={12} fill="#ffffff" stroke="#cbd5e1" />

        {/* Two compass circles */}
        <circle cx={ax} cy={cy} r={radius} fill="none" stroke="#3b82f6" strokeWidth={1.8} strokeDasharray="5 4" />
        <circle cx={bx} cy={cy} r={radius} fill="none" stroke="#10b981" strokeWidth={1.8} strokeDasharray="5 4" />

        {/* Segment AB */}
        <line x1={ax} y1={cy} x2={bx} y2={cy} stroke="#1e293b" strokeWidth={3.5} />
        <circle cx={ax} cy={cy} r={5} fill="#1d4ed8" />
        <circle cx={bx} cy={cy} r={5} fill="#047857" />
        <text x={ax - 12} y={cy + 4} textAnchor="end" fontSize={13} fontWeight={900} fill="#1d4ed8">A</text>
        <text x={bx + 10} y={cy + 4} fontSize={13} fontWeight={900} fill="#047857">B</text>

        {canIntersect && (
          <g>
            <line x1={mx} y1={cy - dy - 18} x2={mx} y2={cy + dy + 18} stroke="#e11d48" strokeWidth={3} />
            <circle cx={mx} cy={cy - dy} r={5.5} fill="#e11d48" />
            <circle cx={mx} cy={cy + dy} r={5.5} fill="#e11d48" />
            <circle cx={mx} cy={cy} r={4.5} fill="#1e293b" />
            <text x={mx + 10} y={cy - dy + 4} fontSize={12.5} fontWeight={900} fill="#be123c">C</text>
            <text x={mx + 10} y={cy + dy + 4} fontSize={12.5} fontWeight={900} fill="#be123c">D</text>
            <text x={mx + 8} y={cy - 6} fontSize={11.5} fontWeight={800} fill="#1e293b">O(中点)</text>
          </g>
        )}

        {/* Right status panel */}
        <rect
          x={360}
          y={44}
          width={264}
          height={192}
          rx={12}
          fill={canIntersect ? '#ecfdf5' : '#fff1f2'}
          stroke={canIntersect ? '#16a34a' : '#e11d48'}
          strokeWidth={1.8}
        />
        <text x={492} y={76} textAnchor="middle" fontSize={14.5} fontWeight={900} fill={canIntersect ? '#065f46' : '#be123c'}>
          {canIntersect ? '✓ 两弧相交于 C、D！' : '✗ 两弧不相交，作图失败！'}
        </text>
        <text x={492} y={108} textAnchor="middle" fontSize={13.5} fontWeight={800} fill="#1e293b">
          当前半径 r = {(radius / 20).toFixed(1)} cm（½AB = 4.0 cm）
        </text>
        <text x={378} y={142} fontSize={12.5} fontWeight={700} fill="#334155">
          {canIntersect ? '• CA = CB 且 DA = DB' : '• 当 r < ½AB 时两圆相离'}
        </text>
        <text x={378} y={168} fontSize={12.5} fontWeight={700} fill="#334155">
          {canIntersect ? '• 两点确定一条直线 CD' : '• 当 r = ½AB 时仅切于中点 O，'}
        </text>
        <text x={378} y={194} fontSize={12.5} fontWeight={800} fill={canIntersect ? '#047857' : '#be123c'}>
          {canIntersect ? '• 直线 CD 既垂直平分 AB，又定中点 O' : '  只有一个点无法画出垂直直线！'}
        </text>

        <rect x={36} y={244} width={588} height={32} rx={8} fill="#eff6ff" stroke="#93c5fd" />
        <text x={330} y={265} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#1e40af">
          一举两得：学会作中垂线，就同时学会了“尺规找线段中点”和“找对称轴”！
        </text>
      </svg>

      {/* Controls */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 12, alignItems: 'center' }}>
        <label style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13, fontWeight: 700, color: '#334155', flex: 1 }}>
          调节圆规半径 r = {(radius / 20).toFixed(1)} cm（½AB = 4.0 cm，试试拉到 ≤ 4.0！）：
          <input type="range" min={60} max={110} step={5} value={radius} onChange={(e) => setRadius(Number(e.target.value))} />
        </label>
      </div>
    </div>
  );
}
