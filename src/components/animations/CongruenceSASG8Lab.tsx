'use client';

import React, { useState } from 'react';

export default function CongruenceSASG8Lab() {
  const [mode, setMode] = useState<'sas' | 'ssa'>('ssa');
  const [ssaChoice, setSsaChoice] = useState<'obtuse' | 'acute'>('acute');

  // SSA Counterexample geometry:
  // Point B at (90, 200), ray BC along y=200.
  // Angle B = 35 deg, side c = BA = 170 => A = (90 + 170*cos35, 200 - 170*sin35) ≈ (229, 102.5)
  // Radius a = 115 (> 97.5 altitude, < 170) intersects y=200 at two points!
  // dx = sqrt(115^2 - 97.5^2) ≈ 61 -> C1 = 229 - 61 = 168 (obtuse!), C2 = 229 + 61 = 290 (acute!)
  const bx = 86;
  const by = 202;
  const ax = 225;
  const ay = 104;
  const c1x = 164; // obtuse
  const c2x = 286; // acute
  const activeCx = ssaChoice === 'obtuse' ? c1x : c2x;

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 285" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={26} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          {mode === 'sas'
            ? '边角边（SAS）：两边及其【夹角】唯一确定一个三角形！'
            : '⚠️ 震撼反例：为什么“边边角（SSA）”不能判定全等？'}
        </text>

        {mode === 'sas' ? (
          <>
            <polygon points="150,76 92,196 270,196" fill="rgba(16,185,129,0.18)" stroke="#059669" strokeWidth={3} />
            <line x1={92} y1={196} x2={150} y2={76} stroke="#2563eb" strokeWidth={4} />
            <line x1={92} y1={196} x2={270} y2={196} stroke="#2563eb" strokeWidth={4} />
            <path d="M 126 196 A 34 34 0 0 0 107 166" fill="rgba(225,29,72,0.22)" stroke="#e11d48" strokeWidth={2.5} />
            <text x={150} y={66} textAnchor="middle" fontSize={13} fontWeight={900} fill="#1e293b">A</text>
            <text x={80} y={208} fontSize={13} fontWeight={900} fill="#e11d48">B (夹角)</text>
            <text x={278} y={208} fontSize={13} fontWeight={900} fill="#1e293b">C</text>

            <rect x={324} y={56} width={300} height={156} rx={12} fill="#ffffff" stroke="#cbd5e1" />
            <text x={474} y={84} textAnchor="middle" fontSize={14.5} fontWeight={900} fill="#047857">SAS 唯一锁定原理</text>
            <text x={344} y={116} fontSize={13} fontWeight={700} fill="#334155">1. 先固定两边 BA、BC 长度</text>
            <text x={344} y={144} fontSize={13} fontWeight={700} fill="#334155">2. 再用夹角 ∠B 把两根边“锁死角度”</text>
            <text x={344} y={172} fontSize={13} fontWeight={800} fill="#1d4ed8">3. 端点 A、C 位置彻底钉死 ⇒ 第三边 AC 唯一！</text>
            <text x={474} y={198} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#059669">✓ 一定全等（SAS）</text>
          </>
        ) : (
          <>
            {/* Ray from B */}
            <line x1={bx} y1={by} x2={346} y2={by} stroke="#94a3b8" strokeWidth={2} strokeDasharray="5 4" />
            {/* Circle arc centered at A with radius 115 */}
            <path
              d="M 146 187 A 115 115 0 0 0 304 187"
              fill="none"
              stroke="#f59e0b"
              strokeWidth={2.2}
              strokeDasharray="5 4"
            />
            {/* Active triangle */}
            <polygon
              points={`${ax},${ay} ${bx},${by} ${activeCx},${by}`}
              fill={ssaChoice === 'acute' ? 'rgba(37,99,235,0.16)' : 'rgba(225,29,72,0.18)'}
              stroke={ssaChoice === 'acute' ? '#2563eb' : '#e11d48'}
              strokeWidth={3}
            />
            {/* Both candidate radii */}
            <line x1={ax} y1={ay} x2={c1x} y2={by} stroke="#e11d48" strokeWidth={ssaChoice === 'obtuse' ? 3.5 : 1.5} strokeDasharray={ssaChoice === 'obtuse' ? undefined : '4 3'} />
            <line x1={ax} y1={ay} x2={c2x} y2={by} stroke="#2563eb" strokeWidth={ssaChoice === 'acute' ? 3.5 : 1.5} strokeDasharray={ssaChoice === 'acute' ? undefined : '4 3'} />

            <circle cx={c1x} cy={by} r={6} fill="#e11d48" />
            <circle cx={c2x} cy={by} r={6} fill="#2563eb" />
            <text x={ax} y={ay - 10} textAnchor="middle" fontSize={13} fontWeight={900} fill="#1e293b">A</text>
            <text x={bx - 12} y={by + 14} fontSize={13} fontWeight={900} fill="#1e293b">B (35°)</text>
            <text x={c1x} y={by + 18} textAnchor="middle" fontSize={12} fontWeight={900} fill="#be123c">C₁(钝角)</text>
            <text x={c2x} y={by + 18} textAnchor="middle" fontSize={12} fontWeight={900} fill="#1d4ed8">C₂(锐角)</text>

            {/* Right explanation */}
            <rect x={368} y={54} width={258} height={162} rx={12} fill="#fff1f2" stroke="#fda4af" />
            <text x={497} y={80} textAnchor="middle" fontSize={14} fontWeight={900} fill="#be123c">看！两组完全相等的 SSA：</text>
            <text x={384} y={108} fontSize={12.5} fontWeight={700} fill="#334155">• ∠B = 35°（同一角）</text>
            <text x={384} y={132} fontSize={12.5} fontWeight={700} fill="#334155">• BA 边长度相同</text>
            <text x={384} y={156} fontSize={12.5} fontWeight={700} fill="#334155">• 对边 AC₁ = AC₂（同为圆弧半径）</text>
            <text x={497} y={188} textAnchor="middle" fontSize={13} fontWeight={900} fill="#e11d48">
              却拼出 △ABC₁ 与 △ABC₂ 两个不同三角形！
            </text>
            <text x={497} y={206} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#9f1239">
              所以“边边角 (SSA)”绝对不能判定全等！
            </text>
          </>
        )}

        <rect x={36} y={232} width={588} height={40} rx={10} fill="#eff6ff" stroke="#93c5fd" />
        <text x={330} y={257} textAnchor="middle" fontSize={13} fontWeight={800} fill="#1e40af">
          记忆铁律：SAS 的字母 A 夹在两个 S 中间 ⇒ 必须是“两边夹一角”，绝不能是“边边角”！
        </text>
      </svg>

      {/* Controls */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12, alignItems: 'center' }}>
        <button
          type="button"
          onClick={() => setMode('sas')}
          style={{
            padding: '5px 12px',
            borderRadius: 8,
            border: '1px solid',
            borderColor: mode === 'sas' ? '#16a34a' : '#cbd5e1',
            background: mode === 'sas' ? '#16a34a' : '#ffffff',
            color: mode === 'sas' ? '#ffffff' : '#334155',
            fontWeight: 700,
            fontSize: 13,
            cursor: 'pointer',
          }}
        >
          SAS 正确示范（夹角）
        </button>
        <button
          type="button"
          onClick={() => setMode('ssa')}
          style={{
            padding: '5px 12px',
            borderRadius: 8,
            border: '1px solid',
            borderColor: mode === 'ssa' ? '#e11d48' : '#cbd5e1',
            background: mode === 'ssa' ? '#e11d48' : '#ffffff',
            color: mode === 'ssa' ? '#ffffff' : '#334155',
            fontWeight: 700,
            fontSize: 13,
            cursor: 'pointer',
          }}
        >
          SSA 反例演示（不唯一！）
        </button>

        {mode === 'ssa' && (
          <div style={{ marginLeft: 'auto', display: 'flex', gap: 6 }}>
            <button
              type="button"
              onClick={() => setSsaChoice('acute')}
              style={{
                padding: '5px 10px',
                borderRadius: 8,
                border: '1px solid #2563eb',
                background: ssaChoice === 'acute' ? '#2563eb' : '#ffffff',
                color: ssaChoice === 'acute' ? '#ffffff' : '#1d4ed8',
                fontWeight: 700,
                fontSize: 12.5,
                cursor: 'pointer',
              }}
            >
              看锐角 △ABC₂
            </button>
            <button
              type="button"
              onClick={() => setSsaChoice('obtuse')}
              style={{
                padding: '5px 10px',
                borderRadius: 8,
                border: '1px solid #e11d48',
                background: ssaChoice === 'obtuse' ? '#e11d48' : '#ffffff',
                color: ssaChoice === 'obtuse' ? '#ffffff' : '#be123c',
                fontWeight: 700,
                fontSize: 12.5,
                cursor: 'pointer',
              }}
            >
              看钝角 △ABC₁
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
