'use client';

import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';
import styles from '@/styles/animations.module.css';

interface Dataset {
  title: string;
  labelA: string;
  labelB: string;
  colorA: string;
  colorB: string;
  cats: string[];
  a: number[];
  b: number[];
}

const DATASETS: Dataset[] = [
  { title: '最爱社团（男生 vs 女生）', labelA: '男生', labelB: '女生', colorA: '#2563eb', colorB: '#ec4899', cats: ['篮球', '编程', '绘画', '合唱'], a: [26, 20, 8, 10], b: [10, 14, 24, 22] },
  { title: '图书借阅量（去年 vs 今年）', labelA: '去年', labelB: '今年', colorA: '#64748b', colorB: '#10b981', cats: ['绘本', '科普', '小说', '漫画'], a: [18, 22, 16, 24], b: [20, 32, 26, 18] },
];

export default function DoubleBarChartLab() {
  const [di, setDi] = useState(0);
  const [merged, setMerged] = useState(true);
  const d = DATASETS[di];

  const maxV = Math.max(...d.a, ...d.b, 30);
  const axisMax = Math.ceil(maxV / 10) * 10;
  const diffs = d.cats.map((cat, i) => ({ cat, diff: Math.abs(d.a[i] - d.b[i]) }));
  const maxDiff = diffs.reduce((m, x) => (x.diff > m.diff ? x : m), diffs[0]);
  const minDiff = diffs.reduce((m, x) => (x.diff < m.diff ? x : m), diffs[0]);

  const yTop = 44;
  const yBot = 200;
  const chartH = yBot - yTop;

  return (
    <div className={styles.labContainer} style={{ padding: 16, maxWidth: 640, margin: '0 auto' }}>
      <div className={styles.labToolbar} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <Sparkles size={18} color="#2563eb" />
        <span style={{ fontWeight: 700, fontSize: 16, color: '#1e3a8a' }}>复式条形统计图对比站</span>
      </div>

      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 12 }}>
        {DATASETS.map((ds, i) => (
          <button key={ds.title} onClick={() => setDi(i)} style={{
            padding: '6px 12px', borderRadius: 8, border: di === i ? '2px solid #2563eb' : '1px solid #cbd5e1',
            background: di === i ? '#dbeafe' : '#fff', color: di === i ? '#1e40af' : '#334155', fontWeight: 600, fontSize: 13, cursor: 'pointer',
          }}>{ds.title}</button>
        ))}
        <button onClick={() => setMerged((m) => !m)} style={{
          marginLeft: 'auto', padding: '6px 12px', borderRadius: 8, border: '2px solid #f59e0b',
          background: '#fffbeb', color: '#b45309', fontWeight: 700, fontSize: 13, cursor: 'pointer',
        }}>{merged ? '切换：分开单式图' : '切换：合并复式图'}</button>
      </div>

      {merged ? (
        <svg viewBox="0 0 460 236" width="100%" style={{ maxHeight: 260, background: '#f8fafc', borderRadius: 12, border: '1px solid #e2e8f0' }}>
          <text x={200} y={20} textAnchor="middle" fontSize={13} fontWeight={700} fill="#1e3a8a">{d.title}</text>
          {/* Legend */}
          <rect x={312} y={8} width={12} height={12} rx={2} fill={d.colorA} />
          <text x={328} y={18} fontSize={11.5} fontWeight={600} fill="#334155">{d.labelA}</text>
          <rect x={372} y={8} width={12} height={12} rx={2} fill={d.colorB} />
          <text x={388} y={18} fontSize={11.5} fontWeight={600} fill="#334155">{d.labelB}</text>

          {[0, 0.25, 0.5, 0.75, 1].map((t) => {
            const val = Math.round(axisMax * t);
            const y = yBot - t * chartH;
            return (
              <g key={t}>
                <line x1={48} y1={y} x2={436} y2={y} stroke={t === 0 ? '#334155' : '#cbd5e1'} strokeWidth={t === 0 ? 2 : 1} strokeDasharray={t === 0 ? undefined : '4 3'} />
                <text x={40} y={y + 4} textAnchor="end" fontSize={11} fill="#475569">{val}</text>
              </g>
            );
          })}
          <line x1={48} y1={yTop} x2={48} y2={yBot} stroke="#334155" strokeWidth={2} />

          {d.cats.map((cat, i) => {
            const xBase = 74 + i * 90;
            const hA = (d.a[i] / axisMax) * chartH;
            const hB = (d.b[i] / axisMax) * chartH;
            return (
              <g key={cat}>
                <rect x={xBase} y={yBot - hA} width={28} height={hA} rx={3} fill={d.colorA} />
                <text x={xBase + 14} y={yBot - hA - 4} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={d.colorA}>{d.a[i]}</text>
                <rect x={xBase + 32} y={yBot - hB} width={28} height={hB} rx={3} fill={d.colorB} />
                <text x={xBase + 46} y={yBot - hB - 4} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={d.colorB}>{d.b[i]}</text>
                <text x={xBase + 30} y={yBot + 18} textAnchor="middle" fontSize={12} fontWeight={600} fill="#334155">{cat}</text>
              </g>
            );
          })}
        </svg>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 10 }}>
          {[{ lbl: d.labelA, vals: d.a, color: d.colorA }, { lbl: d.labelB, vals: d.b, color: d.colorB }].map((grp) => (
            <svg key={grp.lbl} viewBox="0 0 240 160" width="100%" style={{ background: '#f8fafc', borderRadius: 10, border: '1px solid #e2e8f0' }}>
              <text x={120} y={18} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={grp.color}>{grp.lbl} 单式条形图</text>
              <line x1={26} y1={132} x2={224} y2={132} stroke="#334155" strokeWidth={1.5} />
              {d.cats.map((cat, i) => {
                const bh = (grp.vals[i] / axisMax) * 90;
                const x = 36 + i * 46;
                return (
                  <g key={cat}>
                    <rect x={x} y={132 - bh} width={28} height={bh} rx={3} fill={grp.color} />
                    <text x={x + 14} y={128 - bh} textAnchor="middle" fontSize={10} fontWeight={700} fill={grp.color}>{grp.vals[i]}</text>
                    <text x={x + 14} y={148} textAnchor="middle" fontSize={10.5} fill="#334155">{cat}</text>
                  </g>
                );
              })}
            </svg>
          ))}
        </div>
      )}

      <div style={{ marginTop: 10, padding: '10px 14px', background: '#ecfdf5', borderRadius: 10, border: '1px solid #a7f3d0', fontSize: 13, color: '#065f46' }}>
        📊 <b>对比结论：</b>差距最大的是 <b>{maxDiff.cat}</b>（相差 {maxDiff.diff}），差距最小的是 <b>{minDiff.cat}</b>（相差 {minDiff.diff}）。合并成复式图后，并排对比一目了然！
      </div>
    </div>
  );
}
