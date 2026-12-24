'use client';

import React, { useState } from 'react';

export default function LineSegmentAxiomsLab() {
  const [tab, setTab] = useState<'shortest' | 'nails'>('shortest');
  const [detourY, setDetourY] = useState<number>(45);
  const [nails, setNails] = useState<number>(1);
  const [tilt, setTilt] = useState<number>(18);

  const ax = 60;
  const ay = 115;
  const bx = 380;
  const by = 115;
  const straightLen = ((bx - ax) / 40).toFixed(1);
  const midX = 220;
  const detourLen = ((Math.hypot(midX - ax, detourY - ay) + Math.hypot(bx - midX, by - detourY)) / 40).toFixed(2);

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 14 }}>
        <button
          onClick={() => setTab('shortest')}
          style={{ padding: '6px 14px', borderRadius: 999, border: tab === 'shortest' ? '1.5px solid #2563eb' : '1px solid #cbd5e1', background: tab === 'shortest' ? '#2563eb' : '#f8fafc', color: tab === 'shortest' ? '#fff' : '#0f172a', fontSize: 13, fontWeight: 700, cursor: 'pointer' }}
        >
          公理二：两点之间，线段最短
        </button>
        <button
          onClick={() => setTab('nails')}
          style={{ padding: '6px 14px', borderRadius: 999, border: tab === 'nails' ? '1.5px solid #059669' : '1px solid #cbd5e1', background: tab === 'nails' ? '#059669' : '#f8fafc', color: tab === 'nails' ? '#fff' : '#0f172a', fontSize: 13, fontWeight: 700, cursor: 'pointer' }}
        >
          公理一：两点确定一条直线
        </button>
      </div>

      {tab === 'shortest' ? (
        <>
          <label style={{ display: 'block', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 10, padding: 10, fontSize: 13, marginBottom: 12 }}>
            <div style={{ fontWeight: 700, marginBottom: 4 }}>拖动绕路拐点 C 的高度，比较折线长度 vs 线段 AB 长度：</div>
            <input type="range" min={22} max={115} value={detourY} onChange={(e) => setDetourY(Number(e.target.value))} style={{ width: '100%' }} />
          </label>
          <div style={{ background: '#f8fafc', borderRadius: 12, padding: 10, border: '1px solid #e2e8f0', marginBottom: 12 }}>
            <svg viewBox="0 0 440 150" style={{ width: '100%', height: 'auto', display: 'block' }}>
              <polyline points={`${ax},${ay} ${midX},${detourY} ${bx},${by}`} fill="none" stroke="#f59e0b" strokeWidth={3.5} strokeDasharray="6 4" />
              <line x1={ax} y1={ay} x2={bx} y2={by} stroke="#059669" strokeWidth={4} />
              <circle cx={ax} cy={ay} r={6} fill="#1d4ed8" />
              <circle cx={bx} cy={by} r={6} fill="#1d4ed8" />
              <circle cx={midX} cy={detourY} r={5.5} fill="#d97706" />
              <text x={ax} y={138} textAnchor="middle" fontSize={13} fontWeight={800} fill="#1e3a8a">A</text>
              <text x={bx} y={138} textAnchor="middle" fontSize={13} fontWeight={800} fill="#1e3a8a">B</text>
              <text x={midX} y={detourY - 10} textAnchor="middle" fontSize={12} fontWeight={700} fill="#b45309">绕路折线 = {detourLen} km</text>
              <text x={midX} y={138} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#047857">线段 AB（距离）= {straightLen} km（最短！）</text>
            </svg>
          </div>
          <div style={{ padding: '10px 14px', borderRadius: 10, background: '#eff6ff', color: '#1e3a8a', fontSize: 13.5 }}>
            <strong>避坑辨析：</strong>A、B 两点间的<strong>距离</strong>是指线段 AB 的<strong>长度（{straightLen} km，一个数值）</strong>，而不是线段本身！
          </div>
        </>
      ) : (
        <>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 12, alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', gap: 8 }}>
              <button onClick={() => setNails(1)} style={{ padding: '6px 14px', borderRadius: 8, border: nails === 1 ? '2px solid #dc2626' : '1px solid #cbd5e1', background: nails === 1 ? '#fee2e2' : '#f8fafc', color: '#991b1b', fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>
                只钉 1 颗钉子（会转！）
              </button>
              <button onClick={() => { setNails(2); setTilt(0); }} style={{ padding: '6px 14px', borderRadius: 8, border: nails === 2 ? '2px solid #059669' : '1px solid #cbd5e1', background: nails === 2 ? '#dcfce7' : '#f8fafc', color: '#065f46', fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>
                钉 2 颗钉子（彻底锁死！）
              </button>
            </div>
            {nails === 1 && (
              <label style={{ fontSize: 13, fontWeight: 700 }}>
                摇晃木条：
                <input type="range" min={-35} max={35} value={tilt} onChange={(e) => setTilt(Number(e.target.value))} />
              </label>
            )}
          </div>
          <div style={{ background: '#f8fafc', borderRadius: 12, padding: 12, border: '1px solid #e2e8f0' }}>
            <svg viewBox="0 0 420 130" style={{ width: '100%', height: 'auto', display: 'block' }}>
              <g transform={`translate(140, 65) rotate(${nails === 1 ? tilt : 0})`}>
                <rect x={-90} y={-12} width={300} height={24} rx={6} fill="#fde68a" stroke="#b45309" strokeWidth={2} />
                <circle cx={0} cy={0} r={6} fill="#dc2626" />
                {nails === 2 && <circle cx={140} cy={0} r={6} fill="#059669" />}
              </g>
              <text x={210} y={118} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={nails === 1 ? '#991b1b' : '#065f46'}>
                {nails === 1 ? '过 1 点可以画无数条直线，木条还能自由旋转！' : '经过两点有且只有一条直线，2 颗钉子就把木条牢牢固定！'}
              </text>
            </svg>
          </div>
        </>
      )}
    </div>
  );
}
