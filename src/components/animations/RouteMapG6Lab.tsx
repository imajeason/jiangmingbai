'use client';

import React, { useState } from 'react';

interface Segment {
  from: string;
  to: string;
  goDir: string;
  backDir: string;
  dist: number;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

const SEGMENTS: Segment[] = [
  { from: '家', to: '书店', goDir: '东偏北 30°', backDir: '西偏南 30°', dist: 300, x1: 60, y1: 145, x2: 190, y2: 75 },
  { from: '书店', to: '公园', goDir: '正东', backDir: '正西', dist: 250, x1: 190, y1: 75, x2: 325, y2: 75 },
  { from: '公园', to: '学校', goDir: '东偏南 40°', backDir: '西偏北 40°', dist: 400, x1: 325, y1: 75, x2: 430, y2: 155 },
];

export default function RouteMapG6Lab() {
  const [direction, setDirection] = useState<'go' | 'back'>('go');
  const [step, setStep] = useState<number>(0);

  const ordered = direction === 'go' ? SEGMENTS : [...SEGMENTS].reverse();
  const cur = ordered[step];
  const totalDist = ordered.reduce((s, x) => s + x.dist, 0);

  const activeX1 = direction === 'go' ? cur.x1 : cur.x2;
  const activeY1 = direction === 'go' ? cur.y1 : cur.y2;
  const activeX2 = direction === 'go' ? cur.x2 : cur.x1;
  const activeY2 = direction === 'go' ? cur.y2 : cur.y1;

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 12, justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', gap: 8 }}>
          <button
            onClick={() => {
              setDirection('go');
              setStep(0);
            }}
            style={{
              padding: '6px 14px',
              borderRadius: 999,
              border: direction === 'go' ? '1.5px solid #2563eb' : '1px solid #cbd5e1',
              background: direction === 'go' ? '#2563eb' : '#f8fafc',
              color: direction === 'go' ? '#fff' : '#0f172a',
              fontSize: 13,
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            去程：家 → 学校
          </button>
          <button
            onClick={() => {
              setDirection('back');
              setStep(0);
            }}
            style={{
              padding: '6px 14px',
              borderRadius: 999,
              border: direction === 'back' ? '1.5px solid #d97706' : '1px solid #cbd5e1',
              background: direction === 'back' ? '#d97706' : '#f8fafc',
              color: direction === 'back' ? '#fff' : '#0f172a',
              fontSize: 13,
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            返程：学校 → 家
          </button>
        </div>

        <div style={{ display: 'flex', gap: 6 }}>
          {ordered.map((_, i) => (
            <button
              key={i}
              onClick={() => setStep(i)}
              style={{
                padding: '5px 12px',
                borderRadius: 8,
                border: step === i ? '2px solid #0f172a' : '1px solid #cbd5e1',
                background: step === i ? '#0f172a' : '#f8fafc',
                color: step === i ? '#fff' : '#334155',
                fontSize: 12.5,
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              第 {i + 1} 段
            </button>
          ))}
        </div>
      </div>

      <div style={{ background: '#f8fafc', borderRadius: 12, padding: 10, border: '1px solid #e2e8f0' }}>
        <svg viewBox="0 0 490 190" style={{ width: '100%', height: 'auto', display: 'block' }}>
          {/* All route segments */}
          {SEGMENTS.map((s) => (
            <line key={s.from} x1={s.x1} y1={s.y1} x2={s.x2} y2={s.y2} stroke="#cbd5e1" strokeWidth={5} strokeLinecap="round" />
          ))}
          {/* Highlighted active segment */}
          <line
            x1={activeX1}
            y1={activeY1}
            x2={activeX2}
            y2={activeY2}
            stroke={direction === 'go' ? '#2563eb' : '#d97706'}
            strokeWidth={6}
            strokeLinecap="round"
          />
          {/* Small compass crosshair at current observation point */}
          <line x1={activeX1} y1={activeY1 - 24} x2={activeX1} y2={activeY1 + 24} stroke="#ef4444" strokeWidth={1.5} strokeDasharray="3 3" />
          <line x1={activeX1 - 24} y1={activeY1} x2={activeX1 + 24} y2={activeY1} stroke="#ef4444" strokeWidth={1.5} strokeDasharray="3 3" />
          {/* Nodes */}
          {[
            { name: '家', x: 60, y: 145 },
            { name: '书店', x: 190, y: 75 },
            { name: '公园', x: 325, y: 75 },
            { name: '学校', x: 430, y: 155 },
          ].map((pt) => {
            const isStart = pt.x === activeX1 && pt.y === activeY1;
            const isEnd = pt.x === activeX2 && pt.y === activeY2;
            return (
              <g key={pt.name}>
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={isStart ? 10 : 8}
                  fill={isStart ? '#ef4444' : isEnd ? '#10b981' : '#ffffff'}
                  stroke="#0f172a"
                  strokeWidth={2}
                />
                <text x={pt.x} y={pt.y + 26} textAnchor="middle" fontSize={13} fontWeight={800} fill="#0f172a">
                  {pt.name}
                </text>
              </g>
            );
          })}
          {/* Segment midpoint distances */}
          {SEGMENTS.map((s) => (
            <text key={`${s.from}-d`} x={(s.x1 + s.x2) / 2} y={(s.y1 + s.y2) / 2 - 10} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#475569">
              {s.dist}m
            </text>
          ))}
        </svg>
      </div>

      <div style={{ marginTop: 12, padding: '10px 14px', borderRadius: 10, background: '#eff6ff', color: '#1e3a8a', fontSize: 13.5, lineHeight: 1.6 }}>
        <div>
          <strong>第 {step + 1} 段（红圈是新观测点）：</strong>
          从 <strong>{direction === 'go' ? cur.from : cur.to}</strong> 出发，向{' '}
          <strong>{direction === 'go' ? cur.goDir : cur.backDir}</strong> 方向走 <strong>{cur.dist} 米</strong>，到达{' '}
          <strong>{direction === 'go' ? cur.to : cur.from}</strong>。
        </div>
        <div style={{ fontSize: 12.5, color: '#0369a1' }}>
          全程总路程：{totalDist} 米。返程时，<strong>段序倒过来、方向变相反、角度和距离不变！</strong>
        </div>
      </div>
    </div>
  );
}
