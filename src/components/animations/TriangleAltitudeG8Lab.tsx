'use client';

import React, { useState } from 'react';

type TriType = 'acute' | 'right' | 'obtuse';

export default function TriangleAltitudeG8Lab() {
  const [kind, setKind] = useState<TriType>('obtuse');

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 285" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={26} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          三角形的高：钝角三角形有两条高落在外部延长线上！
        </text>

        {kind === 'acute' && (
          <g>
            {/* Acute triangle A(210, 62), B(110, 212), C(320, 212) */}
            <polygon points="210,62 110,212 320,212" fill="rgba(59,130,246,0.12)" stroke="#2563eb" strokeWidth={2.5} />
            {/* Altitude AD to BC */}
            <line x1={210} y1={62} x2={210} y2={212} stroke="#e11d48" strokeWidth={2.5} />
            <rect x={210} y={200} width={12} height={12} fill="none" stroke="#e11d48" strokeWidth={1.6} />
            {/* Orthocenter dot */}
            <circle cx={210} cy={144} r={5} fill="#16a34a" />
            <text x={210} y={54} textAnchor="middle" fontSize={13} fontWeight={900} fill="#1d4ed8">A</text>
            <text x={98} y={220} fontSize={13} fontWeight={900} fill="#1d4ed8">B</text>
            <text x={328} y={220} fontSize={13} fontWeight={900} fill="#1d4ed8">C</text>
            <text x={210} y={228} textAnchor="middle" fontSize={12} fontWeight={800} fill="#be123c">D（垂足在边 BC 上）</text>
          </g>
        )}

        {kind === 'right' && (
          <g>
            {/* Right triangle at B(130, 210), A(130, 68), C(330, 210) */}
            <polygon points="130,68 130,210 330,210" fill="rgba(59,130,246,0.12)" stroke="#2563eb" strokeWidth={2.5} />
            {/* Right angle mark at B */}
            <rect x={130} y={196} width={14} height={14} fill="none" stroke="#e11d48" strokeWidth={2} />
            {/* Altitude from B to AC */}
            <line x1={130} y1={210} x2={197} y2={115} stroke="#e11d48" strokeWidth={2.5} />
            <line x1={130} y1={68} x2={130} y2={210} stroke="#e11d48" strokeWidth={3.5} />
            <circle cx={130} cy={210} r={6} fill="#16a34a" />
            <text x={130} y={58} textAnchor="middle" fontSize={13} fontWeight={900} fill="#1d4ed8">A</text>
            <text x={112} y={224} fontSize={13} fontWeight={900} fill="#16a34a">B(垂心)</text>
            <text x={338} y={220} fontSize={13} fontWeight={900} fill="#1d4ed8">C</text>
          </g>
        )}

        {kind === 'obtuse' && (
          <g>
            {/* Obtuse at B: A(96, 70), B(180, 206), C(320, 206) */}
            <polygon points="96,70 180,206 320,206" fill="rgba(59,130,246,0.12)" stroke="#2563eb" strokeWidth={2.5} />
            {/* Extension of CB leftward to D(96, 206) */}
            <line x1={76} y1={206} x2={180} y2={206} stroke="#64748b" strokeWidth={2} strokeDasharray="5 4" />
            {/* External altitude AD */}
            <line x1={96} y1={70} x2={96} y2={206} stroke="#e11d48" strokeWidth={3} />
            <rect x={96} y={194} width={12} height={12} fill="none" stroke="#e11d48" strokeWidth={1.8} />
            <text x={96} y={60} textAnchor="middle" fontSize={13} fontWeight={900} fill="#1d4ed8">A</text>
            <text x={180} y={224} textAnchor="middle" fontSize={13} fontWeight={900} fill="#1d4ed8">B(钝角)</text>
            <text x={328} y={220} fontSize={13} fontWeight={900} fill="#1d4ed8">C</text>
            <text x={96} y={226} textAnchor="middle" fontSize={12} fontWeight={800} fill="#be123c">D（在延长线上！）</text>
          </g>
        )}

        {/* Right summary box */}
        <rect x={368} y={50} width={256} height={178} rx={12} fill="#ffffff" stroke="#cbd5e1" />
        <text x={496} y={78} textAnchor="middle" fontSize={14.5} fontWeight={900} fill="#1e293b">
          {kind === 'acute' ? '锐角三角形的三条高' : kind === 'right' ? '直角三角形的三条高' : '钝角三角形的三条高'}
        </text>
        <text x={386} y={110} fontSize={12.5} fontWeight={700} fill="#334155">
          {kind === 'acute' && '• 3 条高全部落在三角形内部'}
          {kind === 'right' && '• 2 条高恰好就是两条直角边'}
          {kind === 'obtuse' && '• 1 条高在内部，2 条高在外部！'}
        </text>
        <text x={386} y={138} fontSize={12.5} fontWeight={700} fill="#334155">
          {kind === 'acute' && '• 三条高交于内部一点（垂心）'}
          {kind === 'right' && '• 三条高交于直角顶点 B'}
          {kind === 'obtuse' && '• 需先画对边延长线再作垂线'}
        </text>
        <text x={386} y={166} fontSize={12.5} fontWeight={700} fill="#be123c">
          • 牢记：高是一条【线段】！
        </text>
        <text x={386} y={196} fontSize={12} fontWeight={800} fill="#047857">
          等面积法：S = ½ a·h₁ = ½ b·h₂
        </text>

        <rect x={36} y={240} width={588} height={34} rx={8} fill="#eff6ff" stroke="#93c5fd" />
        <text x={330} y={262} textAnchor="middle" fontSize={13} fontWeight={800} fill="#1e40af">
          画高三步：找准顶点 → 找准对边（钝角先画虚线延长）→ 三角尺作垂线标直角符号！
        </text>
      </svg>

      {/* Controls */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12, alignItems: 'center' }}>
        {([
          { k: 'acute' as const, l: '锐角三角形（全在内部）' },
          { k: 'right' as const, l: '直角三角形（交于直角顶点）' },
          { k: 'obtuse' as const, l: '钝角三角形（外部延长线）' },
        ]).map((item) => (
          <button
            key={item.k}
            type="button"
            onClick={() => setKind(item.k)}
            style={{
              padding: '6px 12px',
              borderRadius: 8,
              border: '1px solid',
              borderColor: kind === item.k ? '#0284c7' : '#cbd5e1',
              background: kind === item.k ? '#0284c7' : '#ffffff',
              color: kind === item.k ? '#ffffff' : '#334155',
              fontWeight: 700,
              fontSize: 13,
              cursor: 'pointer',
            }}
          >
            {item.l}
          </button>
        ))}
      </div>
    </div>
  );
}
