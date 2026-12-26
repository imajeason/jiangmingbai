'use client';

import React, { useState } from 'react';

export default function ParallelAxiomG7Lab() {
  const [tab, setTab] = useState<'unique' | 'transitive'>('unique');
  const [deg, setDeg] = useState<number>(12);
  const [bParA, setBParA] = useState<boolean>(true);
  const [cParA, setCParA] = useState<boolean>(true);

  const isParallel = deg === 0;
  const px = 190;
  const py = 64;
  const ay = 148;
  const rad = (deg * Math.PI) / 180;
  const len = 165;
  const x1 = px - len * Math.cos(rad);
  const y1 = py - len * Math.sin(rad);
  const x2 = px + len * Math.cos(rad);
  const y2 = py + len * Math.sin(rad);

  // 如果不平行，算交点位置（若在画布附近可标出）
  const interX = !isParallel ? px + (ay - py) / Math.tan(rad) : null;
  const interVisible = interX !== null && interX >= 14 && interX <= 366;

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
        <button
          type="button"
          onClick={() => setTab('unique')}
          style={{
            padding: '7px 14px', borderRadius: 999, border: '1px solid #cbd5e1', cursor: 'pointer', fontSize: 13.5, fontWeight: 700,
            background: tab === 'unique' ? '#1d4ed8' : '#f8fafc', color: tab === 'unique' ? '#ffffff' : '#334155',
          }}
        >
          实验 1：平行公理（唯一性）
        </button>
        <button
          type="button"
          onClick={() => setTab('transitive')}
          style={{
            padding: '7px 14px', borderRadius: 999, border: '1px solid #cbd5e1', cursor: 'pointer', fontSize: 13.5, fontWeight: 700,
            background: tab === 'transitive' ? '#1d4ed8' : '#f8fafc', color: tab === 'transitive' ? '#ffffff' : '#334155',
          }}
        >
          实验 2：平行公理推论（传递性）
        </button>
      </div>

      {tab === 'unique' ? (
        <>
          <div style={{ background: '#f8fafc', borderRadius: 12, padding: 10, border: '1px solid #e2e8f0', marginBottom: 12 }}>
            <svg viewBox="0 0 380 192" style={{ width: '100%', maxWidth: 460, height: 'auto', display: 'block', margin: '0 auto' }}>
              {/* 已知直线 a */}
              <line x1={18} y1={ay} x2={362} y2={ay} stroke="#1d4ed8" strokeWidth={3.5} />
              <text x={356} y={ay - 8} textAnchor="end" fontSize={13} fontWeight={800} fill="#1d4ed8">已知直线 a</text>

              {/* 旋转中的直线 b */}
              <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={isParallel ? '#10b981' : '#ef4444'} strokeWidth={3.5} />
              <text x={34} y={y1 - 8} fontSize={13} fontWeight={800} fill={isParallel ? '#059669' : '#dc2626'}>
                过点 P 的直线 b
              </text>

              {/* 交点警示 */}
              {interVisible && interX !== null && (
                <>
                  <circle cx={interX} cy={ay} r={6} fill="#ef4444" stroke="#ffffff" strokeWidth={2} />
                  <text x={interX} y={ay + 20} textAnchor="middle" fontSize={12} fontWeight={800} fill="#dc2626">相交了！</text>
                </>
              )}

              {/* 直线外一点 P */}
              <circle cx={px} cy={py} r={6} fill="#0f172a" stroke="#ffffff" strokeWidth={2} />
              <text x={px} y={py - 12} textAnchor="middle" fontSize={13} fontWeight={800} fill="#0f172a">直线外一点 P</text>
            </svg>
          </div>

          <label style={{ display: 'block', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 10, padding: 10, fontSize: 13.5, marginBottom: 12 }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 8, fontWeight: 700, marginBottom: 6 }}>
              <span>旋转过点 P 的直线 b（偏角 {deg}°）</span>
              <button
                type="button"
                onClick={() => setDeg(0)}
                style={{ padding: '2px 10px', borderRadius: 999, border: '1px solid #10b981', background: '#ecfdf5', color: '#047857', fontSize: 12.5, fontWeight: 700, cursor: 'pointer' }}
              >
                调到 0°（平行）
              </button>
            </div>
            <input type="range" min={-28} max={28} value={deg} onChange={(e) => setDeg(Number(e.target.value))} style={{ width: '100%' }} />
          </label>

          <div style={{ padding: '10px 14px', borderRadius: 10, background: isParallel ? '#ecfdf5' : '#fef2f2', color: isParallel ? '#065f46' : '#991b1b', fontSize: 13.5, lineHeight: 1.6 }}>
            {isParallel
              ? '✓ 恰好 0°！经过直线外一点 P，有且只有这一条直线 b 与直线 a 平行（存在且唯一）。'
              : `✗ 只要偏转哪怕 ${Math.abs(deg)}°，直线 b 无限延长后终究会和直线 a 相交！`}
          </div>
        </>
      ) : (
        <>
          <div style={{ background: '#f8fafc', borderRadius: 12, padding: 10, border: '1px solid #e2e8f0', marginBottom: 12 }}>
            <svg viewBox="0 0 380 192" style={{ width: '100%', maxWidth: 460, height: 'auto', display: 'block', margin: '0 auto' }}>
              <line x1={30} y1={bParA ? 44 : 26} x2={350} y2={bParA ? 44 : 62} stroke="#059669" strokeWidth={3.5} />
              <text x={356} y={bParA ? 48 : 66} fontSize={13} fontWeight={800} fill="#059669">b</text>

              <line x1={30} y1={98} x2={350} y2={98} stroke="#1d4ed8" strokeWidth={3.5} />
              <text x={356} y={102} fontSize={13} fontWeight={800} fill="#1d4ed8">a</text>

              <line x1={30} y1={cParA ? 152 : 170} x2={350} y2={cParA ? 152 : 134} stroke="#d97706" strokeWidth={3.5} />
              <text x={356} y={cParA ? 156 : 138} fontSize={13} fontWeight={800} fill="#d97706">c</text>
            </svg>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 12 }}>
            <button
              type="button"
              onClick={() => setBParA((v) => !v)}
              style={{
                padding: '7px 14px', borderRadius: 10, border: '1px solid #10b981', cursor: 'pointer', fontSize: 13.5, fontWeight: 700,
                background: bParA ? '#10b981' : '#f8fafc', color: bParA ? '#ffffff' : '#047857',
              }}
            >
              {bParA ? '✓ b ∥ a' : '✗ b 不平行于 a'}
            </button>
            <button
              type="button"
              onClick={() => setCParA((v) => !v)}
              style={{
                padding: '7px 14px', borderRadius: 10, border: '1px solid #f59e0b', cursor: 'pointer', fontSize: 13.5, fontWeight: 700,
                background: cParA ? '#f59e0b' : '#f8fafc', color: cParA ? '#ffffff' : '#b45309',
              }}
            >
              {cParA ? '✓ c ∥ a' : '✗ c 不平行于 a'}
            </button>
          </div>

          <div style={{ padding: '10px 14px', borderRadius: 10, background: bParA && cParA ? '#ecfdf5' : '#f8fafc', color: bParA && cParA ? '#065f46' : '#334155', fontSize: 13.5, lineHeight: 1.6 }}>
            {bParA && cParA
              ? '✓ 传递性成立：因为 b ∥ a 且 c ∥ a，所以一定有 b ∥ c！（如果两条直线都与第三条直线平行，那么这两条直线也互相平行）'
              : '只有当 b 和 c 同时平行于同一条基准直线 a 时，才能直接推出 b ∥ c。'}
          </div>
        </>
      )}
    </div>
  );
}
