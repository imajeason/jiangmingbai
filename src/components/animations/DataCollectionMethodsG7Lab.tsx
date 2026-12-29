'use client';

import React, { useState } from 'react';

interface MethodCase {
  id: string;
  task: string;
  bestMethod: 'survey' | 'experiment' | 'archive';
  explain: string;
}

const TASKS: MethodCase[] = [
  {
    id: 't1',
    task: '了解全校同学最喜欢的社团类型及每周参加意愿',
    bestMethod: 'survey',
    explain: '涉及人的主观喜好与意愿，最适合采用【问卷调查 / 访谈】（问题不能带引导性！）。',
  },
  {
    id: 't2',
    task: '研究不同水温下绿豆种子 48 小时的发芽率',
    bestMethod: 'experiment',
    explain: '需要控制变量并记录真实自然现象数据，必须采用【实验观测法】！',
  },
  {
    id: 't3',
    task: '对比我国近 20 年粮食总产量的年度变化趋势',
    bestMethod: 'archive',
    explain: '属于跨度长达 20 年的宏观历史权威数据，无法靠个人重测，应【查阅国家统计局年鉴/文献资料】！',
  },
  {
    id: 't4',
    task: '测试某种新型节能灯连续点亮的耗电量数据',
    bestMethod: 'experiment',
    explain: '通过仪器实际通电计量获得客观指标，属于典型的【实验测量法】！',
  },
];

const METHODS = [
  { key: 'survey' as const, label: '📝 问卷调查 / 访谈', color: '#2563eb' },
  { key: 'experiment' as const, label: '🔬 实验 / 实地观测', color: '#16a34a' },
  { key: 'archive' as const, label: '📚 查阅文献 / 权威数据库', color: '#d97706' },
];

export default function DataCollectionMethodsG7Lab() {
  const [taskIdx, setTaskIdx] = useState<number>(0);
  const [picked, setPicked] = useState<'survey' | 'experiment' | 'archive' | null>(null);

  const cur = TASKS[taskIdx];
  const ok = picked === cur.bestMethod;

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 280" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={28} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          数据收集三大渠道匹配器：问观点用问卷，测规律做实验，查历史翻资料！
        </text>

        <rect x={44} y={46} width={572} height={74} rx={12} fill="#eff6ff" stroke="#93c5fd" strokeWidth={1.6} />
        <text x={330} y={72} textAnchor="middle" fontSize={13} fontWeight={700} fill="#1d4ed8">
          研究任务 {taskIdx + 1}/4
        </text>
        <text x={330} y={102} textAnchor="middle" fontSize={16} fontWeight={900} fill="#1e3a8a">
          “{cur.task}”
        </text>

        {/* Three method cards */}
        {METHODS.map((m, i) => {
          const x = 44 + i * 196;
          const selected = picked === m.key;
          return (
            <g key={m.key}>
              <rect
                x={x}
                y={136}
                width={180}
                height={50}
                rx={10}
                fill={selected ? m.color : '#ffffff'}
                stroke={m.color}
                strokeWidth={selected ? 2.5 : 1.4}
              />
              <text x={x + 90} y={166} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={selected ? '#ffffff' : m.color}>
                {m.label}
              </text>
            </g>
          );
        })}

        {/* Feedback */}
        <rect
          x={44}
          y={202}
          width={572}
          height={62}
          rx={10}
          fill={picked === null ? '#f1f5f9' : ok ? '#dcfce7' : '#fff1f2'}
          stroke={picked === null ? '#cbd5e1' : ok ? '#16a34a' : '#e11d48'}
        />
        <text x={330} y={228} textAnchor="middle" fontSize={14} fontWeight={900} fill={picked === null ? '#64748b' : ok ? '#15803d' : '#be123c'}>
          {picked === null ? '点击下方方法按钮，为该研究任务挑选最合适的数据收集方式' : ok ? '✓ 选择正确！' : '✗ 这个渠道不太合适，再试试！'}
        </text>
        {picked !== null && (
          <text x={330} y={252} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#334155">{cur.explain}</text>
        )}
      </svg>

      {/* Controls */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12, alignItems: 'center' }}>
        {METHODS.map((m) => (
          <button
            key={m.key}
            type="button"
            onClick={() => setPicked(m.key)}
            style={{
              padding: '5px 11px',
              borderRadius: 8,
              border: '1px solid',
              borderColor: m.color,
              background: picked === m.key ? m.color : '#ffffff',
              color: picked === m.key ? '#ffffff' : m.color,
              fontWeight: 700,
              fontSize: 13,
              cursor: 'pointer',
            }}
          >
            {m.label}
          </button>
        ))}

        <div style={{ marginLeft: 'auto', display: 'flex', gap: 6 }}>
          {TASKS.map((t, i) => (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                setTaskIdx(i);
                setPicked(null);
              }}
              style={{
                padding: '5px 9px',
                borderRadius: 8,
                border: '1px solid',
                borderColor: taskIdx === i ? '#0284c7' : '#cbd5e1',
                background: taskIdx === i ? '#0284c7' : '#ffffff',
                color: taskIdx === i ? '#ffffff' : '#334155',
                fontWeight: 700,
                fontSize: 12,
                cursor: 'pointer',
              }}
            >
              任务{i + 1}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
