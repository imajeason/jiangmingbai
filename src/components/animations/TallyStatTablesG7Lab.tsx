'use client';

import React, { useState } from 'react';

const RAW_VOTES = ['A', 'B', 'A', 'C', 'A', 'B', 'A', 'A', 'C', 'B', 'A', 'C', 'B', 'A', 'B', 'C', 'A', 'A', 'B', 'A'];
const ITEMS = [
  { key: 'A', name: '科幻小说', color: '#2563eb' },
  { key: 'B', name: '历史故事', color: '#16a34a' },
  { key: 'C', name: '科普漫画', color: '#f59e0b' },
];

function formatZheng(n: number): string {
  const full = Math.floor(n / 5);
  const rem = n % 5;
  const strokes = ['', '一', '丅', '止(3)', '正-(4)'];
  return '正'.repeat(full) + (rem > 0 ? ` + ${rem}笔(${strokes[rem]})` : full === 0 ? '—' : '');
}

export default function TallyStatTablesG7Lab() {
  const [step, setStep] = useState<number>(12);

  const counted = RAW_VOTES.slice(0, step);
  const counts: Record<string, number> = { A: 0, B: 0, C: 0 };
  counted.forEach((v) => {
    counts[v] = (counts[v] || 0) + 1;
  });

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 285" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={26} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          划记法与统计表：每划一笔勾掉一个原始数据，一个“正”字 = 5！
        </text>

        {/* Raw data strip */}
        <rect x={36} y={40} width={588} height={54} rx={10} fill="#ffffff" stroke="#cbd5e1" />
        <text x={50} y={58} fontSize={11.5} fontWeight={700} fill="#64748b">原始记录（共 20 人，已划记 {step} 人）：</text>
        {RAW_VOTES.map((v, i) => {
          const done = i < step;
          const color = ITEMS.find((x) => x.key === v)?.color || '#334155';
          const cx = 56 + i * 28.5;
          return (
            <g key={i}>
              <circle cx={cx} cy={76} r={10} fill={done ? '#e2e8f0' : color} stroke={color} strokeWidth={1.5} />
              <text x={cx} y={80} textAnchor="middle" fontSize={11} fontWeight={800} fill={done ? '#94a3b8' : '#ffffff'}>{v}</text>
              {done && <line x1={cx - 8} y1={84} x2={cx + 8} y2={68} stroke="#e11d48" strokeWidth={2} />}
            </g>
          );
        })}

        {/* Stat table */}
        <rect x={36} y={108} width={588} height={158} rx={10} fill="#ffffff" stroke="#cbd5e1" />
        <rect x={36} y={108} width={588} height={30} rx={10} fill="#eff6ff" />
        <text x={110} y={128} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#1e40af">图书类别</text>
        <text x={290} y={128} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#1e40af">“正”字划记</text>
        <text x={460} y={128} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#1e40af">频数(人)</text>
        <text x={564} y={128} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#1e40af">占比</text>

        {ITEMS.map((item, idx) => {
          const cnt = counts[item.key];
          const pct = step > 0 ? ((cnt / step) * 100).toFixed(0) : '0';
          const y = 160 + idx * 30;
          return (
            <g key={item.key}>
              <text x={110} y={y} textAnchor="middle" fontSize={13} fontWeight={800} fill={item.color}>{item.key} {item.name}</text>
              <text x={290} y={y} textAnchor="middle" fontSize={13} fontWeight={700} fill="#334155">{formatZheng(cnt)}</text>
              <text x={460} y={y} textAnchor="middle" fontSize={14} fontWeight={900} fill="#1e293b">{cnt}</text>
              <text x={564} y={y} textAnchor="middle" fontSize={13} fontWeight={700} fill="#475569">{pct}%</text>
              <line x1={48} y1={y + 9} x2={612} y2={y + 9} stroke="#f1f5f9" />
            </g>
          );
        })}

        {/* Total verification row */}
        <text x={110} y={252} textAnchor="middle" fontSize={13.5} fontWeight={900} fill="#047857">合计校验</text>
        <text x={290} y={252} textAnchor="middle" fontSize={12} fontWeight={700} fill="#047857">
          {step === 20 ? '✓ 全部 20 条无遗漏无重复！' : `还剩 ${20 - step} 条待划记`}
        </text>
        <text x={460} y={252} textAnchor="middle" fontSize={14} fontWeight={900} fill="#047857">{step}</text>
        <text x={564} y={252} textAnchor="middle" fontSize={13.5} fontWeight={900} fill="#047857">{step > 0 ? '100%' : '0%'}</text>
      </svg>

      {/* Controls */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12, alignItems: 'center' }}>
        <button
          type="button"
          onClick={() => setStep((s) => Math.min(20, s + 1))}
          style={{ padding: '5px 12px', borderRadius: 8, border: '1px solid #0284c7', background: '#0284c7', color: '#ffffff', fontWeight: 700, fontSize: 13, cursor: 'pointer' }}
        >
          划记下一条 (+1)
        </button>
        <button
          type="button"
          onClick={() => setStep(20)}
          style={{ padding: '5px 12px', borderRadius: 8, border: '1px solid #16a34a', background: '#ecfdf5', color: '#047857', fontWeight: 700, fontSize: 13, cursor: 'pointer' }}
        >
          一键划完 20 条
        </button>
        <button
          type="button"
          onClick={() => setStep(0)}
          style={{ padding: '5px 12px', borderRadius: 8, border: '1px solid #cbd5e1', background: '#ffffff', color: '#334155', fontWeight: 700, fontSize: 13, cursor: 'pointer' }}
        >
          重置清零
        </button>
        <label style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 700, color: '#334155' }}>
          进度：{step}/20
          <input type="range" min={0} max={20} step={1} value={step} onChange={(e) => setStep(Number(e.target.value))} />
        </label>
      </div>
    </div>
  );
}
