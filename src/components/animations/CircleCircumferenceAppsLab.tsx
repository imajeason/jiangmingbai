'use client';

import React, { useState } from 'react';

type Mode = 'wheel' | 'semi' | 'track';

export default function CircleCircumferenceAppsLab() {
  const [mode, setMode] = useState<Mode>('wheel');
  const [diameter, setDiameter] = useState<number>(60); // cm or m
  const [turns, setTurns] = useState<number>(5);

  const pi = 3.14;
  const r = diameter / 2;
  const cOne = Math.round(pi * diameter * 100) / 100;
  const wheelDistM = Math.round((cOne * turns) / 100 * 100) / 100;
  const semiArc = Math.round(pi * r * 100) / 100;
  const semiTotal = Math.round((semiArc + diameter) * 100) / 100;
  const trackStraight = 100;
  const trackTotal = Math.round((2 * trackStraight + cOne) * 100) / 100;

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 14 }}>
        {([
          ['wheel', '车轮滚几圈'],
          ['semi', '半圆周长（易错！）'],
          ['track', '操场跑道一圈'],
        ] as const).map(([k, label]) => (
          <button
            key={k}
            onClick={() => setMode(k)}
            style={{
              padding: '6px 12px',
              borderRadius: 999,
              border: mode === k ? '1.5px solid #2563eb' : '1px solid #cbd5e1',
              background: mode === k ? '#2563eb' : '#f8fafc',
              color: mode === k ? '#fff' : '#0f172a',
              fontSize: 13,
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            {label}
          </button>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: 12, marginBottom: 14 }}>
        <label style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 10, padding: 10, fontSize: 13 }}>
          <div style={{ fontWeight: 700, marginBottom: 4 }}>
            直径 d = {diameter} {mode === 'wheel' ? 'cm' : 'm'}
          </div>
          <input type="range" min={20} max={100} step={10} value={diameter} onChange={(e) => setDiameter(Number(e.target.value))} style={{ width: '100%' }} />
        </label>
        {mode === 'wheel' && (
          <label style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 10, padding: 10, fontSize: 13 }}>
            <div style={{ fontWeight: 700, marginBottom: 4 }}>滚动圈数：{turns} 圈</div>
            <input type="range" min={1} max={10} value={turns} onChange={(e) => setTurns(Number(e.target.value))} style={{ width: '100%' }} />
          </label>
        )}
      </div>

      <div style={{ background: '#f8fafc', borderRadius: 12, padding: 12, border: '1px solid #e2e8f0' }}>
        {mode === 'wheel' && (
          <svg viewBox="0 0 460 120" style={{ width: '100%', height: 'auto', display: 'block' }}>
            <line x1={30} y1={90} x2={430} y2={90} stroke="#334155" strokeWidth={2} />
            <circle cx={70} cy={58} r={32} fill="#dbeafe" stroke="#1d4ed8" strokeWidth={2.5} />
            <line x1={70} y1={58} x2={70} y2={90} stroke="#ef4444" strokeWidth={2.5} />
            <line x1={70} y1={90} x2={70 + turns * 32} y2={90} stroke="#10b981" strokeWidth={6} strokeLinecap="round" />
            <text x={70 + (turns * 32) / 2} y={78} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#065f46">
              {cOne} cm × {turns} 圈 = {wheelDistM} m
            </text>
            <text x={70} y={18} textAnchor="middle" fontSize={12} fill="#1e3a8a" fontWeight={700}>d={diameter}cm</text>
          </svg>
        )}
        {mode === 'semi' && (
          <svg viewBox="0 0 420 140" style={{ width: '100%', height: 'auto', display: 'block' }}>
            <path d="M 110 105 A 100 100 0 0 1 310 105" fill="#dbeafe" stroke="#1d4ed8" strokeWidth={4} />
            <line x1={110} y1={105} x2={310} y2={105} stroke="#ef4444" strokeWidth={4} />
            <text x={210} y={40} textAnchor="middle" fontSize={13} fontWeight={700} fill="#1d4ed8">
              弧长（圆周长一半）= πr = {semiArc} m
            </text>
            <text x={210} y={128} textAnchor="middle" fontSize={13} fontWeight={800} fill="#b91c1c">
              + 必须加上底部直径 d = {diameter} m ！
            </text>
          </svg>
        )}
        {mode === 'track' && (
          <svg viewBox="0 0 460 140" style={{ width: '100%', height: 'auto', display: 'block' }}>
            <path d="M 130 30 L 330 30 A 45 45 0 0 1 330 120 L 130 120 A 45 45 0 0 1 130 30 Z" fill="#dcfce7" stroke="#059669" strokeWidth={3} />
            <text x={230} y={22} textAnchor="middle" fontSize={12} fontWeight={700} fill="#065f46">直道 {trackStraight} m</text>
            <text x={230} y={136} textAnchor="middle" fontSize={12} fontWeight={700} fill="#065f46">直道 {trackStraight} m</text>
            <text x={230} y={79} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#1d4ed8">左右两弯合起来 = 1 个整圆（C={cOne}m）</text>
          </svg>
        )}
      </div>

      <div style={{ marginTop: 12, padding: '10px 14px', borderRadius: 10, background: '#eff6ff', color: '#1e3a8a', fontSize: 13.5 }}>
        {mode === 'wheel' && <>1 圈周长 C = 3.14 × {diameter} = <strong>{cOne} cm</strong>；滚 {turns} 圈前进 = {cOne} × {turns} = {Math.round(cOne * turns)} cm = <strong>{wheelDistM} m</strong></>}
        {mode === 'semi' && <>半圆周长 = πr + d = {semiArc} + {diameter} = <strong>{semiTotal} m</strong>（别漏掉直径！）</>}
        {mode === 'track' && <>操场一圈 = 2 × {trackStraight} + π × {diameter} = 200 + {cOne} = <strong>{trackTotal} m</strong></>}
      </div>
    </div>
  );
}
