'use client';

import React, { useState } from 'react';

type Mode = 'asa' | 'aas' | 'aaa';

export default function CongruenceASAG8Lab() {
  const [mode, setMode] = useState<Mode>('asa');
  const [scale, setScale] = useState<number>(1.35);

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 285" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={26} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          ASA、AAS 与 AAA 辨析：有两角再配任意一边就能锁死全等，只有三角不行！
        </text>

        {mode !== 'aaa' ? (
          <>
            {/* Triangle ABC */}
            <polygon points="196,68 92,198 308,198" fill="rgba(59,130,246,0.12)" stroke="#1e293b" strokeWidth={2.5} />
            {/* Highlight side */}
            {mode === 'asa' ? (
              <line x1={92} y1={198} x2={308} y2={198} stroke="#e11d48" strokeWidth={4.5} />
            ) : (
              <line x1={196} y1={68} x2={92} y2={198} stroke="#e11d48" strokeWidth={4.5} />
            )}
            <circle cx={92} cy={198} r={10} fill="rgba(37,99,235,0.28)" stroke="#2563eb" strokeWidth={2} />
            <circle cx={308} cy={198} r={10} fill="rgba(22,163,74,0.28)" stroke="#16a34a" strokeWidth={2} />
            {mode === 'aas' && (
              <circle cx={196} cy={68} r={10} fill="rgba(245,158,11,0.28)" stroke="#d97706" strokeWidth={2} strokeDasharray="3 2" />
            )}

            <text x={196} y={56} textAnchor="middle" fontSize={13} fontWeight={900} fill="#d97706">
              A {mode === 'aas' ? '(自动=70°)' : ''}
            </text>
            <text x={78} y={214} fontSize={13} fontWeight={900} fill="#2563eb">B(50°)</text>
            <text x={294} y={214} fontSize={13} fontWeight={900} fill="#16a34a">C(60°)</text>

            {/* Right explanation */}
            <rect x={346} y={50} width={280} height={164} rx={12} fill="#ffffff" stroke="#cbd5e1" />
            <text x={486} y={78} textAnchor="middle" fontSize={14.5} fontWeight={900} fill="#047857">
              {mode === 'asa' ? '角边角（ASA）' : '角角边（AAS）'}
            </text>
            <text x={364} y={108} fontSize={12.5} fontWeight={700} fill="#334155">
              {mode === 'asa' ? '• 已知 ∠B=50°，∠C=60°' : '• 已知 ∠B=50°，∠C=60°'}
            </text>
            <text x={364} y={134} fontSize={12.5} fontWeight={800} fill="#be123c">
              {mode === 'asa' ? '• 已知它们的夹边 BC 相等' : '• 已知 ∠C 的对边 AB 相等'}
            </text>
            <text x={364} y={162} fontSize={12} fontWeight={700} fill="#1d4ed8">
              {mode === 'asa'
                ? '两条射线从 B、C 出发唯一交于点 A！'
                : '由内角和 180° 立即算出 ∠A=70° ⇒ 转化为 ASA！'}
            </text>
            <text x={486} y={196} textAnchor="middle" fontSize={13} fontWeight={900} fill="#059669">
              ✓ 形状大小唯一确定！
            </text>
          </>
        ) : (
          <>
            {/* Small triangle */}
            <polygon points="140,104 90,192 200,192" fill="rgba(37,99,235,0.16)" stroke="#2563eb" strokeWidth={2.5} />
            <text x={145} y={210} textAnchor="middle" fontSize={12} fontWeight={800} fill="#1d4ed8">原三角形 (50°, 60°, 70°)</text>

            {/* Scaled triangle */}
            <polygon
              points={`${370},${192 - 88 * scale} ${370 - 50 * scale},192 ${370 + 60 * scale},192`}
              fill="rgba(225,29,72,0.16)"
              stroke="#e11d48"
              strokeWidth={2.5}
            />
            <text x={370} y={210} textAnchor="middle" fontSize={12} fontWeight={800} fill="#be123c">
              放大 {scale.toFixed(2)} 倍：三个角仍完全相等，但绝不全等！
            </text>
          </>
        )}

        <rect x={36} y={232} width={588} height={40} rx={10} fill={mode === 'aaa' ? '#fff1f2' : '#ecfdf5'} stroke={mode === 'aaa' ? '#fda4af' : '#6ee7b7'} />
        <text x={330} y={257} textAnchor="middle" fontSize={13} fontWeight={800} fill={mode === 'aaa' ? '#be123c' : '#065f46'}>
          {mode === 'aaa'
            ? '⚠️ AAA 反例：三个角都相等只能保证“形状相似”，没有至少一条边锁住尺寸，可以任意缩放！'
            : '结论：只要有两角 + 任意一组对应边相等（无论夹边 ASA 还是对边 AAS），必全等！'}
        </text>
      </svg>

      {/* Controls */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12, alignItems: 'center' }}>
        {([
          { k: 'asa' as const, l: 'ASA（两角夹一边）' },
          { k: 'aas' as const, l: 'AAS（两角一对边）' },
          { k: 'aaa' as const, l: 'AAA 反例（只缩放不全等）' },
        ]).map((item) => (
          <button
            key={item.k}
            type="button"
            onClick={() => setMode(item.k)}
            style={{
              padding: '5px 11px',
              borderRadius: 8,
              border: '1px solid',
              borderColor: mode === item.k ? (item.k === 'aaa' ? '#e11d48' : '#0284c7') : '#cbd5e1',
              background: mode === item.k ? (item.k === 'aaa' ? '#e11d48' : '#0284c7') : '#ffffff',
              color: mode === item.k ? '#ffffff' : '#334155',
              fontWeight: 700,
              fontSize: 13,
              cursor: 'pointer',
            }}
          >
            {item.l}
          </button>
        ))}

        {mode === 'aaa' && (
          <label style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 700, color: '#be123c' }}>
            缩放倍数 {scale.toFixed(2)}×
            <input type="range" min={0.6} max={1.5} step={0.05} value={scale} onChange={(e) => setScale(Number(e.target.value))} />
          </label>
        )}
      </div>
    </div>
  );
}
