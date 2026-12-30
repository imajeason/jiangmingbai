'use client';

import React, { useState } from 'react';

type SceneKey = 'constV' | 'constS' | 'circle';

export default function VariablesConstantsG8Lab() {
  const [scene, setScene] = useState<SceneKey>('constV');
  const [val, setVal] = useState<number>(3);

  // Train position for constV: x from 70 to 530 as val goes 1..5
  const trainX = 76 + ((val - 1) / 4) * 390;
  // Speed for constS: v = val * 60 (60..300), time = 1200/v (20h..4h)
  const speed = val * 60;
  const timeH = 1200 / speed;
  // Circle radius for circle: r = val (1..5) -> px radius 16..60
  const rPx = 14 + val * 9;

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 285" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={26} textAnchor="middle" fontSize={14.5} fontWeight={800} fill="#1e293b">
          变量与常量动态场景：同一公式 s = v·t，场景不同，谁变谁不变立刻互换！
        </text>

        {scene === 'constV' && (
          <>
            {/* Track visual */}
            <rect x={44} y={44} width={572} height={96} rx={12} fill="#ffffff" stroke="#cbd5e1" />
            <line x1={68} y1={108} x2={590} y2={108} stroke="#94a3b8" strokeWidth={4} strokeLinecap="round" />
            <line x1={68} y1={108} x2={trainX + 34} y2={108} stroke="#0284c7" strokeWidth={5} strokeLinecap="round" />
            {/* Train */}
            <rect x={trainX} y={76} width={68} height={28} rx={8} fill="#2563eb" />
            <text x={trainX + 34} y={95} textAnchor="middle" fontSize={12} fontWeight={900} fill="#ffffff">🚄 300</text>
            <text x={trainX + 34} y={66} textAnchor="middle" fontSize={12} fontWeight={800} fill="#1d4ed8">t={val}h，s={300 * val}km</text>
            <text x={68} y={128} fontSize={11} fontWeight={700} fill="#64748b">0 km</text>
            <text x={590} y={128} textAnchor="end" fontSize={11} fontWeight={700} fill="#64748b">1500 km</text>

            {/* Const vs Var cards */}
            <rect x={44} y={152} width={274} height={64} rx={10} fill="#fef3c7" stroke="#f59e0b" />
            <text x={181} y={176} textAnchor="middle" fontSize={13} fontWeight={900} fill="#b45309">常量（匀速不变）</text>
            <text x={181} y={202} textAnchor="middle" fontSize={16} fontWeight={900} fill="#92400e">v = 300 km/h</text>

            <rect x={342} y={152} width={274} height={64} rx={10} fill="#dcfce7" stroke="#16a34a" />
            <text x={479} y={176} textAnchor="middle" fontSize={13} fontWeight={900} fill="#15803d">变量（随时间变化）</text>
            <text x={479} y={202} textAnchor="middle" fontSize={15} fontWeight={900} fill="#065f46">t = {val}h，s = {300 * val} km</text>
          </>
        )}

        {scene === 'constS' && (
          <>
            <rect x={44} y={44} width={572} height={96} rx={12} fill="#ffffff" stroke="#cbd5e1" />
            <text x={330} y={68} textAnchor="middle" fontSize={13.5} fontWeight={800} fill="#1e3a8a">
              北京 ━━━━━━━━━━ 固定路程 s = 1200 km ━━━━━━━━━━ 上海
            </text>
            {/* Time bar */}
            <text x={68} y={108} fontSize={13} fontWeight={800} fill="#334155">车速 {speed} km/h 耗时：</text>
            <rect x={218} y={90} width={(timeH / 20) * 300} height={26} rx={6} fill="#10b981" />
            <text x={228 + (timeH / 20) * 300} y={108} fontSize={13.5} fontWeight={900} fill="#047857">{timeH.toFixed(1)} 小时</text>

            <rect x={44} y={152} width={274} height={64} rx={10} fill="#fef3c7" stroke="#f59e0b" />
            <text x={181} y={176} textAnchor="middle" fontSize={13} fontWeight={900} fill="#b45309">常量（两城距离不变）</text>
            <text x={181} y={202} textAnchor="middle" fontSize={16} fontWeight={900} fill="#92400e">s = 1200 km</text>

            <rect x={342} y={152} width={274} height={64} rx={10} fill="#dcfce7" stroke="#16a34a" />
            <text x={479} y={176} textAnchor="middle" fontSize={13} fontWeight={900} fill="#15803d">变量（越快越省时）</text>
            <text x={479} y={202} textAnchor="middle" fontSize={15} fontWeight={900} fill="#065f46">v = {speed}，t = {timeH.toFixed(1)}h</text>
          </>
        )}

        {scene === 'circle' && (
          <>
            <rect x={44} y={44} width={274} height={172} rx={12} fill="#ffffff" stroke="#cbd5e1" />
            <circle cx={181} cy={130} r={rPx} fill="rgba(59,130,246,0.2)" stroke="#2563eb" strokeWidth={2.8} />
            <line x1={181} y1={130} x2={181 + rPx} y2={130} stroke="#e11d48" strokeWidth={2.5} />
            <text x={181 + rPx / 2} y={124} textAnchor="middle" fontSize={11.5} fontWeight={900} fill="#be123c">r={val}</text>

            <rect x={342} y={44} width={274} height={78} rx={10} fill="#fef3c7" stroke="#f59e0b" />
            <text x={479} y={72} textAnchor="middle" fontSize={13.5} fontWeight={900} fill="#b45309">永远的常量（不是变量！）</text>
            <text x={479} y={102} textAnchor="middle" fontSize={17} fontWeight={900} fill="#92400e">圆周率 π ≈ 3.14159…</text>

            <rect x={342} y={134} width={274} height={82} rx={10} fill="#dcfce7" stroke="#16a34a" />
            <text x={479} y={162} textAnchor="middle" fontSize={13.5} fontWeight={900} fill="#15803d">变量（半径 r 与面积 S）</text>
            <text x={479} y={194} textAnchor="middle" fontSize={15} fontWeight={900} fill="#065f46">S = {val * val}π ≈ {(Math.PI * val * val).toFixed(1)}</text>
          </>
        )}

        <rect x={44} y={228} width={572} height={42} rx={10} fill="#fff1f2" stroke="#fda4af" />
        <text x={330} y={254} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#be123c">
          核心辨析：别看是不是字母，看数值在当前过程里“变不变”！π 永远是常量，写常量要带负号！
        </text>
      </svg>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12, alignItems: 'center' }}>
        {([
          { k: 'constV' as const, l: '🚄 匀速 s=300t' },
          { k: 'constS' as const, l: '⏱️ 定距 t=1200/v' },
          { k: 'circle' as const, l: '🔵 圆面积 S=πr²' },
        ]).map((it) => (
          <button
            key={it.k}
            type="button"
            onClick={() => setScene(it.k)}
            style={{
              padding: '5px 12px',
              borderRadius: 8,
              border: '1px solid',
              borderColor: scene === it.k ? '#0284c7' : '#cbd5e1',
              background: scene === it.k ? '#0284c7' : '#ffffff',
              color: scene === it.k ? '#ffffff' : '#334155',
              fontWeight: 700,
              fontSize: 13,
              cursor: 'pointer',
            }}
          >
            {it.l}
          </button>
        ))}

        <label style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 700, color: '#047857' }}>
          拖动自变量变化：
          <input type="range" min={1} max={5} step={1} value={val} onChange={(e) => setVal(Number(e.target.value))} />
        </label>
      </div>
    </div>
  );
}
