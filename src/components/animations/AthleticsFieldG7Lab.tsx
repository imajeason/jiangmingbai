'use client';

import React, { useState } from 'react';

export default function AthleticsFieldG7Lab() {
  const [race, setRace] = useState<'400' | '200'>('400');
  const [laneWidth, setLaneWidth] = useState<number>(1.22);
  const [laneNum, setLaneNum] = useState<number>(4);

  const pi = 3.1416;
  const perLane = race === '400' ? 2 * pi * laneWidth : pi * laneWidth;
  const totalStagger = Math.round(perLane * (laneNum - 1) * 100) / 100;

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
        <button
          onClick={() => setRace('400')}
          style={{ padding: '6px 14px', borderRadius: 999, border: race === '400' ? '1.5px solid #2563eb' : '1px solid #cbd5e1', background: race === '400' ? '#2563eb' : '#f8fafc', color: race === '400' ? '#fff' : '#0f172a', fontSize: 13, fontWeight: 700, cursor: 'pointer' }}
        >
          400 米赛跑（2 个弯道 = 1 整圆）
        </button>
        <button
          onClick={() => setRace('200')}
          style={{ padding: '6px 14px', borderRadius: 999, border: race === '200' ? '1.5px solid #059669' : '1px solid #cbd5e1', background: race === '200' ? '#059669' : '#f8fafc', color: race === '200' ? '#fff' : '#0f172a', fontSize: 13, fontWeight: 700, cursor: 'pointer' }}
        >
          200 米赛跑（1 个弯道 = 半圆）
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: 12, marginBottom: 14 }}>
        <label style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 10, padding: 10, fontSize: 13 }}>
          <div style={{ fontWeight: 700, marginBottom: 4 }}>道宽 d = {laneWidth.toFixed(2)} 米</div>
          <input type="range" min={1.1} max={1.3} step={0.02} value={laneWidth} onChange={(e) => setLaneWidth(Number(e.target.value))} style={{ width: '100%' }} />
        </label>
        <label style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 10, padding: 10, fontSize: 13 }}>
          <div style={{ fontWeight: 700, marginBottom: 4 }}>查看第 {laneNum} 跑道（比第 1 道提前）</div>
          <input type="range" min={1} max={6} value={laneNum} onChange={(e) => setLaneNum(Number(e.target.value))} style={{ width: '100%' }} />
        </label>
      </div>

      <div style={{ background: '#f8fafc', borderRadius: 12, padding: 12, border: '1px solid #e2e8f0', marginBottom: 12 }}>
        <svg viewBox="0 0 440 160" style={{ width: '100%', height: 'auto', display: 'block' }}>
          {[5, 4, 3, 2, 1, 0].map((idx) => {
            const rad = 28 + idx * 9;
            const active = idx + 1 === laneNum;
            return (
              <path
                key={idx}
                d={`M 120 ${80 - rad} L 320 ${80 - rad} A ${rad} ${rad} 0 0 1 320 ${80 + rad} L 120 ${80 + rad} A ${rad} ${rad} 0 0 1 120 ${80 - rad} Z`}
                fill={idx === 0 ? '#dcfce7' : 'none'}
                stroke={active ? '#dc2626' : '#94a3b8'}
                strokeWidth={active ? 3.5 : 1.3}
              />
            );
          })}
          {/* Finish line */}
          <line x1={120} y1={108} x2={120} y2={155} stroke="#0f172a" strokeWidth={2.5} />
          <text x={220} y={84} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#166534">
            第 {laneNum} 道起跑线需提前 {totalStagger} 米
          </text>
        </svg>
      </div>

      <div style={{ padding: '10px 14px', borderRadius: 10, background: '#eff6ff', color: '#1e3a8a', fontSize: 13.5 }}>
        <strong>公式计算：</strong>相邻每道差 {race === '400' ? '2πd' : 'πd'} ≈ <strong>{perLane.toFixed(2)} m</strong>；
        第 {laneNum} 道比第 1 道提前 {perLane.toFixed(2)} × {laneNum - 1} = <strong>{totalStagger} 米</strong>！
      </div>
    </div>
  );
}
