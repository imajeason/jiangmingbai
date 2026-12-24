'use client';

import React, { useState } from 'react';

export default function PerpendicularLinesG7Lab() {
  const [footX, setFootX] = useState<number>(290); // moving point Q on line l

  const px = 210;
  const py = 36;
  const lineY = 140;
  const perpDist = ((lineY - py) / 26).toFixed(2); // 4.00 m
  const slantDist = (Math.hypot(footX - px, lineY - py) / 26).toFixed(2);
  const isPerp = Math.abs(footX - px) < 4;

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <label style={{ display: 'block', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 10, padding: 10, fontSize: 13.5, marginBottom: 12 }}>
        <div style={{ fontWeight: 700, marginBottom: 4 }}>
          在河岸直线 l 上拖动点 Q，寻找从村庄 P 到河边最短的水渠！
        </div>
        <input type="range" min={50} max={370} value={footX} onChange={(e) => setFootX(Number(e.target.value))} style={{ width: '100%' }} />
      </label>

      <div style={{ background: '#f8fafc', borderRadius: 12, padding: 10, border: '1px solid #e2e8f0', marginBottom: 12 }}>
        <svg viewBox="0 0 420 175" style={{ width: '100%', maxWidth: 460, height: 'auto', display: 'block', margin: '0 auto' }}>
          {/* River line l */}
          <line x1={20} y1={lineY} x2={400} y2={lineY} stroke="#0284c7" strokeWidth={4} />
          <text x={392} y={lineY + 20} textAnchor="end" fontSize={12.5} fontWeight={700} fill="#0369a1">河岸直线 l</text>

          {/* True perpendicular segment PH */}
          <line x1={px} y1={py} x2={px} y2={lineY} stroke="#059669" strokeWidth={3} strokeDasharray="6 3" />
          <rect x={px} y={lineY - 12} width={12} height={12} fill="none" stroke="#059669" strokeWidth={2} />
          <circle cx={px} cy={lineY} r={4.5} fill="#059669" />
          <text x={px} y={lineY + 20} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#047857">垂足 H</text>

          {/* Moving slant segment PQ */}
          <line x1={px} y1={py} x2={footX} y2={lineY} stroke={isPerp ? '#059669' : '#f59e0b'} strokeWidth={3.5} />
          <circle cx={px} cy={py} r={6.5} fill="#1d4ed8" />
          <circle cx={footX} cy={lineY} r={6} fill={isPerp ? '#059669' : '#d97706'} />
          <text x={px} y={py - 12} textAnchor="middle" fontSize={13} fontWeight={800} fill="#1e3a8a">村庄 P</text>
          <text x={footX} y={lineY + 20} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={isPerp ? '#047857' : '#b45309'}>
            {isPerp ? '' : 'Q'}
          </text>
          <text x={(px + footX) / 2 + (footX >= px ? 32 : -32)} y={(py + lineY) / 2} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={isPerp ? '#047857' : '#b45309'}>
            PQ = {slantDist} m
          </text>
        </svg>
      </div>

      <div style={{ padding: '10px 14px', borderRadius: 10, background: isPerp ? '#dcfce7' : '#eff6ff', color: isPerp ? '#166534' : '#1e3a8a', fontSize: 13.5 }}>
        {isPerp ? (
          <>✓ <strong>找到最短路线！</strong>当 PQ 与垂线段 PH 重合时最短，长度 = <strong>{perpDist} m</strong>（这就是点 P 到直线 l 的<strong>距离</strong>！）。</>
        ) : (
          <>当前斜线段 PQ = <strong>{slantDist} m</strong> &gt; 垂线段 PH = <strong>{perpDist} m</strong>（记住：<strong>垂线段最短</strong>！）。</>
        )}
      </div>
    </div>
  );
}
