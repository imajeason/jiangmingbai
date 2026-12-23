'use client';

import React, { useState, useEffect } from 'react';

type Mode = 'wheel' | 'semi' | 'track';

export default function CircleCircumferenceAppsLab() {
  const [mode, setMode] = useState<Mode>('wheel');
  const [diameter, setDiameter] = useState<number>(60); // cm in wheel, m in semi/track
  const [turns, setTurns] = useState<number>(3);
  const [progress, setProgress] = useState<number>(1); // 0..1
  const [playing, setPlaying] = useState<boolean>(false);

  useEffect(() => {
    if (mode !== 'wheel' || !playing) return;
    const timer = window.setInterval(() => {
      setProgress((p) => {
        if (p + 0.02 >= 1) {
          setPlaying(false);
          return 1;
        }
        return p + 0.02;
      });
    }, 30);
    return () => window.clearInterval(timer);
  }, [mode, playing]);

  const startRoll = () => {
    setProgress(0);
    setPlaying(true);
  };

  const pi = 3.14;
  const r = diameter / 2;
  const cOne = Math.round(pi * diameter * 100) / 100;
  const wheelDistM = Math.round(((cOne * turns) / 100) * 100) / 100;
  const semiArc = Math.round(pi * r * 100) / 100;
  const semiTotal = Math.round((semiArc + diameter) * 100) / 100;
  const trackStraight = 100;
  const trackTotal = Math.round((2 * trackStraight + cOne) * 100) / 100;

  // Synchronized rolling wheel geometry (fits cleanly inside 460px width)
  const wheelStartX = 56;
  const maxTravelPx = 340;
  const wheelR = Math.max(18, Math.min(34, diameter * 0.34));
  const curDistPx = maxTravelPx * progress;
  const wheelCx = wheelStartX + curDistPx;
  const wheelCy = 92 - wheelR;
  const rotDeg = turns * progress * 360;

  // Dynamic semicircle radius
  const semiRPx = Math.max(40, Math.min(95, diameter * 0.9));

  // Dynamic track end radius
  const trackRPx = Math.max(24, Math.min(46, diameter * 0.45));

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 14, justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {([
            ['wheel', '车轮滚几圈'],
            ['semi', '半圆周长（易错！）'],
            ['track', '操场跑道一圈'],
          ] as const).map(([k, label]) => (
            <button
              key={k}
              onClick={() => {
                setMode(k);
                setPlaying(false);
              }}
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

        {mode === 'wheel' && (
          <button
            onClick={startRoll}
            style={{
              padding: '6px 14px',
              borderRadius: 999,
              border: 'none',
              background: '#059669',
              color: '#fff',
              fontSize: 12.5,
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            {playing ? '滚动中…' : '播放滚动动画'}
          </button>
        )}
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
            <input
              type="range"
              min={1}
              max={8}
              value={turns}
              onChange={(e) => {
                setTurns(Number(e.target.value));
                setProgress(1);
                setPlaying(false);
              }}
              style={{ width: '100%' }}
            />
          </label>
        )}
      </div>

      <div style={{ background: '#f8fafc', borderRadius: 12, padding: 12, border: '1px solid #e2e8f0' }}>
        {mode === 'wheel' && (
          <svg viewBox="0 0 460 128" style={{ width: '100%', height: 'auto', display: 'block' }}>
            <line x1={26} y1={92} x2={434} y2={92} stroke="#334155" strokeWidth={2} />
            {/* Tick marks per turn */}
            {Array.from({ length: turns + 1 }).map((_, i) => {
              const tx = wheelStartX + (maxTravelPx * i) / turns;
              return (
                <g key={i}>
                  <line x1={tx} y1={87} x2={tx} y2={97} stroke="#475569" strokeWidth={1.6} />
                  <text x={tx} y={114} textAnchor="middle" fontSize={11} fill="#475569">
                    {i}圈
                  </text>
                </g>
              );
            })}
            {/* Distance bar */}
            <line x1={wheelStartX} y1={92} x2={wheelCx} y2={92} stroke="#10b981" strokeWidth={6} strokeLinecap="round" />
            {/* Rolling wheel */}
            <g transform={`translate(${wheelCx}, ${wheelCy}) rotate(${rotDeg})`}>
              <circle cx={0} cy={0} r={wheelR} fill="#dbeafe" stroke="#1d4ed8" strokeWidth={2.5} />
              <line x1={0} y1={0} x2={0} y2={wheelR} stroke="#ef4444" strokeWidth={2.8} />
              <circle cx={0} cy={wheelR} r={3.5} fill="#ef4444" />
              <circle cx={0} cy={0} r={3} fill="#1e3a8a" />
            </g>
            <text x={230} y={20} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#065f46">
              已滚 {(turns * progress).toFixed(1)} 圈 ≈ {(wheelDistM * progress).toFixed(2)} m（红点每碰地面 1 次 = 1 圈）
            </text>
          </svg>
        )}

        {mode === 'semi' && (
          <svg viewBox="0 0 420 156" style={{ width: '100%', height: 'auto', display: 'block' }}>
            <path
              d={`M ${210 - semiRPx} 118 A ${semiRPx} ${semiRPx} 0 0 1 ${210 + semiRPx} 118`}
              fill="#dbeafe"
              stroke="#1d4ed8"
              strokeWidth={4}
            />
            <line x1={210 - semiRPx} y1={118} x2={210 + semiRPx} y2={118} stroke="#ef4444" strokeWidth={4} />
            <text x={210} y={Math.max(18, 118 - semiRPx - 10)} textAnchor="middle" fontSize={13} fontWeight={700} fill="#1d4ed8">
              弯曲弧长 = πr = {semiArc} m
            </text>
            <text x={210} y={142} textAnchor="middle" fontSize={13} fontWeight={800} fill="#b91c1c">
              + 底部直径 d = {diameter} m（总长 {semiTotal} m）
            </text>
          </svg>
        )}

        {mode === 'track' && (
          <svg viewBox="0 0 460 150" style={{ width: '100%', height: 'auto', display: 'block' }}>
            <path
              d={`M 130 ${76 - trackRPx} L 330 ${76 - trackRPx} A ${trackRPx} ${trackRPx} 0 0 1 330 ${76 + trackRPx} L 130 ${76 + trackRPx} A ${trackRPx} ${trackRPx} 0 0 1 130 ${76 - trackRPx} Z`}
              fill="#dcfce7"
              stroke="#059669"
              strokeWidth={3}
            />
            <line x1={130} y1={76 - trackRPx} x2={130} y2={76 + trackRPx} stroke="#1d4ed8" strokeWidth={1.5} strokeDasharray="4 4" />
            <line x1={330} y1={76 - trackRPx} x2={330} y2={76 + trackRPx} stroke="#1d4ed8" strokeWidth={1.5} strokeDasharray="4 4" />
            <text x={230} y={Math.max(18, 76 - trackRPx - 8)} textAnchor="middle" fontSize={12} fontWeight={700} fill="#065f46">
              直道 {trackStraight} m
            </text>
            <text x={230} y={Math.min(144, 76 + trackRPx + 16)} textAnchor="middle" fontSize={12} fontWeight={700} fill="#065f46">
              直道 {trackStraight} m
            </text>
            <text x={230} y={80} textAnchor="middle" fontSize={12} fontWeight={700} fill="#1d4ed8">
              两弯合为 1 个圆（C={cOne}m）
            </text>
          </svg>
        )}
      </div>

      <div style={{ marginTop: 12, padding: '10px 14px', borderRadius: 10, background: '#eff6ff', color: '#1e3a8a', fontSize: 13.5 }}>
        {mode === 'wheel' && (
          <>1 圈周长 C = 3.14 × {diameter} = <strong>{cOne} cm</strong>；滚 {turns} 圈前进 = {cOne} × {turns} = {Math.round(cOne * turns)} cm = <strong>{wheelDistM} m</strong></>
        )}
        {mode === 'semi' && (
          <>半圆周长 = πr + d = {semiArc} + {diameter} = <strong>{semiTotal} m</strong>（≈ 5.14r，千万别漏掉直径！）</>
        )}
        {mode === 'track' && (
          <>操场一圈 = 2 × {trackStraight} + π × {diameter} = 200 + {cOne} = <strong>{trackTotal} m</strong></>
        )}
      </div>
    </div>
  );
}
