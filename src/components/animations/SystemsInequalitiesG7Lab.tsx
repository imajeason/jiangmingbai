'use client';

import React, { useState } from 'react';

type RuleType = 'both-gt' | 'both-lt' | 'between' | 'none';

interface RuleCase {
  key: RuleType;
  label: string;
  eq1: string;
  eq2: string;
  a: number;
  dir1: 'right' | 'left';
  b: number;
  dir2: 'right' | 'left';
  result: string;
  motto: string;
}

const RULES: RuleCase[] = [
  {
    key: 'both-gt',
    label: '同大取大',
    eq1: '① x > -1',
    eq2: '② x > 2',
    a: -1,
    dir1: 'right',
    b: 2,
    dir2: 'right',
    result: '公共解集：x > 2',
    motto: '两条射线都向右，重叠部分从更大的数 2 开始！',
  },
  {
    key: 'both-lt',
    label: '同小取小',
    eq1: '① x < -1',
    eq2: '② x < 2',
    a: -1,
    dir1: 'left',
    b: 2,
    dir2: 'left',
    result: '公共解集：x < -1',
    motto: '两条射线都向左，重叠部分只剩更小的数 -1 左边！',
  },
  {
    key: 'between',
    label: '大小小大中间找',
    eq1: '① x > -1',
    eq2: '② x < 2',
    a: -1,
    dir1: 'right',
    b: 2,
    dir2: 'left',
    result: '公共解集：-1 < x < 2',
    motto: '大于小数(-1)且小于大数(2)，正好夹在中间！',
  },
  {
    key: 'none',
    label: '大大小小无解',
    eq1: '① x < -1',
    eq2: '② x > 2',
    a: -1,
    dir1: 'left',
    b: 2,
    dir2: 'right',
    result: '公共解集：无解（空集）',
    motto: '大于大数(2)又小于小数(-1)，背道而驰没有公共部分！',
  },
];

export default function SystemsInequalitiesG7Lab() {
  const [ruleKey, setRuleKey] = useState<RuleType>('between');
  const r = RULES.find((x) => x.key === ruleKey) || RULES[2];

  const mapX = (v: number) => 330 + (v / 5) * 250;
  const xA = mapX(r.a);
  const xB = mapX(r.b);

  // Overlap region X bounds
  let ovLeft: number | null = null;
  let ovRight: number | null = null;
  if (r.key === 'both-gt') {
    ovLeft = xB;
    ovRight = 602;
  } else if (r.key === 'both-lt') {
    ovLeft = 58;
    ovRight = xA;
  } else if (r.key === 'between') {
    ovLeft = xA;
    ovRight = xB;
  }

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 280" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={28} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          一元一次不等式组：同一数轴画两条射线，找“双层重叠区”
        </text>

        {/* System badge */}
        <rect x={44} y={42} width={572} height={40} rx={10} fill="#eff6ff" stroke="#93c5fd" />
        <text x={330} y={67} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e3a8a">
          {r.eq1}（蓝线）   且   {r.eq2}（橙线）   ⇒   口诀：{r.label}
        </text>

        {/* Overlap highlight */}
        {ovLeft !== null && ovRight !== null && (
          <rect
            x={ovLeft}
            y={104}
            width={ovRight - ovLeft}
            height={74}
            fill="rgba(16, 185, 129, 0.2)"
            stroke="#10b981"
            strokeDasharray="4 3"
          />
        )}

        {/* Ray 1 (Blue, higher) */}
        <line x1={xA} y1={178} x2={xA} y2={112} stroke="#2563eb" strokeWidth={2.5} />
        <line x1={xA} y1={112} x2={r.dir1 === 'right' ? 600 : 60} y2={112} stroke="#2563eb" strokeWidth={3.5} />
        <text x={xA} y={103} textAnchor="middle" fontSize={11.5} fontWeight={800} fill="#1d4ed8">{r.eq1}</text>

        {/* Ray 2 (Orange, middle) */}
        <line x1={xB} y1={178} x2={xB} y2={138} stroke="#ea580c" strokeWidth={2.5} />
        <line x1={xB} y1={138} x2={r.dir2 === 'right' ? 600 : 60} y2={138} stroke="#ea580c" strokeWidth={3.5} />
        <text x={xB} y={131} textAnchor="middle" fontSize={11.5} fontWeight={800} fill="#c2410c">{r.eq2}</text>

        {/* Number line */}
        <line x1={52} y1={178} x2={608} y2={178} stroke="#334155" strokeWidth={2.5} />
        <polygon points="606,173 616,178 606,183" fill="#334155" />

        {[-4, -3, -2, -1, 0, 1, 2, 3, 4].map((v) => (
          <g key={v}>
            <line x1={mapX(v)} y1={172} x2={mapX(v)} y2={184} stroke="#475569" strokeWidth={v === 0 ? 2.2 : 1.4} />
            <text x={mapX(v)} y={200} textAnchor="middle" fontSize={11.5} fontWeight={v === r.a || v === r.b ? 800 : 500} fill="#475569">
              {v}
            </text>
          </g>
        ))}

        {/* Hollow endpoints */}
        <circle cx={xA} cy={178} r={6.5} fill="#ffffff" stroke="#2563eb" strokeWidth={2.5} />
        <circle cx={xB} cy={178} r={6.5} fill="#ffffff" stroke="#ea580c" strokeWidth={2.5} />

        {/* Result bar */}
        <rect
          x={44}
          y={214}
          width={572}
          height={52}
          rx={10}
          fill={r.key === 'none' ? '#fff1f2' : '#ecfdf5'}
          stroke={r.key === 'none' ? '#fda4af' : '#6ee7b7'}
        />
        <text x={330} y={237} textAnchor="middle" fontSize={15} fontWeight={900} fill={r.key === 'none' ? '#be123c' : '#065f46'}>
          {r.result}
        </text>
        <text x={330} y={256} textAnchor="middle" fontSize={12} fontWeight={600} fill="#475569">
          {r.motto}
        </text>
      </svg>

      {/* Controls */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12, alignItems: 'center' }}>
        {RULES.map((item) => (
          <button
            key={item.key}
            type="button"
            onClick={() => setRuleKey(item.key)}
            style={{
              padding: '6px 12px',
              borderRadius: 8,
              border: '1px solid',
              borderColor: ruleKey === item.key ? '#0284c7' : '#cbd5e1',
              background: ruleKey === item.key ? '#0284c7' : '#ffffff',
              color: ruleKey === item.key ? '#ffffff' : '#334155',
              fontWeight: 700,
              fontSize: 13,
              cursor: 'pointer',
            }}
          >
            {item.label}
          </button>
        ))}
      </div>
    </div>
  );
}
