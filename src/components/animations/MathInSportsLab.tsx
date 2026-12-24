'use client';

import React, { useState } from 'react';

export default function MathInSportsLab() {
  const [tab, setTab] = useState<'match' | 'track'>('match');
  const [teams, setTeams] = useState<number>(6);
  const [laneWidth, setLaneWidth] = useState<number>(1.25);

  const roundRobin = (teams * (teams - 1)) / 2;
  const knockout = teams - 1;
  const stagger = Math.round(2 * 3.14 * laneWidth * 100) / 100;

  // Polygon vertices for round-robin graph
  const cx = 150;
  const cy = 105;
  const rad = 72;
  const pts = Array.from({ length: teams }, (_, i) => {
    const a = (i / teams) * Math.PI * 2 - Math.PI / 2;
    return { x: cx + rad * Math.cos(a), y: cy + rad * Math.sin(a), label: `队${i + 1}` };
  });

  const edges: { x1: number; y1: number; x2: number; y2: number; k: string }[] = [];
  for (let i = 0; i < teams; i++) {
    for (let j = i + 1; j < teams; j++) {
      edges.push({ x1: pts[i].x, y1: pts[i].y, x2: pts[j].x, y2: pts[j].y, k: `${i}-${j}` });
    }
  }

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 14 }}>
        <button
          onClick={() => setTab('match')}
          style={{ padding: '6px 14px', borderRadius: 999, border: tab === 'match' ? '1.5px solid #2563eb' : '1px solid #cbd5e1', background: tab === 'match' ? '#2563eb' : '#f8fafc', color: tab === 'match' ? '#fff' : '#0f172a', fontSize: 13, fontWeight: 700, cursor: 'pointer' }}
        >
          比赛场次（单循环 vs 淘汰赛）
        </button>
        <button
          onClick={() => setTab('track')}
          style={{ padding: '6px 14px', borderRadius: 999, border: tab === 'track' ? '1.5px solid #059669' : '1px solid #cbd5e1', background: tab === 'track' ? '#059669' : '#f8fafc', color: tab === 'track' ? '#fff' : '#0f172a', fontSize: 13, fontWeight: 700, cursor: 'pointer' }}
        >
          400 米跑道起跑线差多少？
        </button>
      </div>

      {tab === 'match' ? (
        <>
          <label style={{ display: 'block', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 10, padding: 10, fontSize: 13, marginBottom: 12 }}>
            <div style={{ fontWeight: 700, marginBottom: 4 }}>参赛队伍数 n = {teams} 支</div>
            <input type="range" min={3} max={8} value={teams} onChange={(e) => setTeams(Number(e.target.value))} style={{ width: '100%' }} />
          </label>

          <div style={{ background: '#f8fafc', borderRadius: 12, padding: 10, border: '1px solid #e2e8f0', textAlign: 'center' }}>
            <svg viewBox="0 0 300 210" style={{ width: '100%', maxWidth: 340, height: 'auto', display: 'block', margin: '0 auto' }}>
              {edges.map((e) => (
                <line key={e.k} x1={e.x1} y1={e.y1} x2={e.x2} y2={e.y2} stroke="#93c5fd" strokeWidth={1.8} />
              ))}
              {pts.map((p) => (
                <g key={p.label}>
                  <circle cx={p.x} cy={p.y} r={14} fill="#2563eb" stroke="#fff" strokeWidth={2} />
                  <text x={p.x} y={p.y + 4} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="#fff">
                    {p.label}
                  </text>
                </g>
              ))}
            </svg>
          </div>

          <div style={{ marginTop: 12, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 10 }}>
            <div style={{ background: '#eff6ff', borderRadius: 10, padding: 12, color: '#1e3a8a', fontSize: 13.5 }}>
              <strong>单循环赛（两两连线）：</strong>{teams}×({teams}-1)÷2 = <strong>{roundRobin} 场</strong>
            </div>
            <div style={{ background: '#ecfdf5', borderRadius: 10, padding: 12, color: '#065f46', fontSize: 13.5 }}>
              <strong>单淘汰赛（每场淘汰 1 队）：</strong>{teams} - 1 = <strong>{knockout} 场</strong>
            </div>
          </div>
        </>
      ) : (
        <>
          <label style={{ display: 'block', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 10, padding: 10, fontSize: 13, marginBottom: 12 }}>
            <div style={{ fontWeight: 700, marginBottom: 4 }}>相邻跑道道宽 d = {laneWidth.toFixed(2)} 米</div>
            <input type="range" min={1.0} max={1.5} step={0.05} value={laneWidth} onChange={(e) => setLaneWidth(Number(e.target.value))} style={{ width: '100%' }} />
          </label>
          <div style={{ background: '#f8fafc', borderRadius: 12, padding: 12, border: '1px solid #e2e8f0' }}>
            <svg viewBox="0 0 420 150" style={{ width: '100%', height: 'auto', display: 'block' }}>
              <path d="M 110 22 L 310 22 A 53 53 0 0 1 310 128 L 110 128 A 53 53 0 0 1 110 22 Z" fill="#fef3c7" stroke="#d97706" strokeWidth={3} />
              <path d="M 110 38 L 310 38 A 37 37 0 0 1 310 112 L 110 112 A 37 37 0 0 1 110 38 Z" fill="#dcfce7" stroke="#059669" strokeWidth={3} />
              <circle cx={110} cy={112} r={5} fill="#059669" />
              <circle cx={148} cy={128} r={5} fill="#d97706" />
              <text x={210} y={78} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#1e3a8a">
                外道每圈多跑 = 2πd = 2 × 3.14 × {laneWidth.toFixed(2)} ≈ {stagger} 米
              </text>
            </svg>
          </div>
          <div style={{ marginTop: 12, padding: '10px 14px', borderRadius: 10, background: '#ecfdf5', color: '#065f46', fontSize: 13.5 }}>
            相邻跑道直道长度完全相同，差距全在弯道：外道起跑线需提前 <strong>{stagger} 米</strong>！
          </div>
        </>
      )}
    </div>
  );
}
