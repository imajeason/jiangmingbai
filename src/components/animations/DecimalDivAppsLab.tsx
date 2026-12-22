'use client';

import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';
import styles from '@/styles/animations.module.css';

interface Scenario {
  title: string;
  desc: string;
  total: number;
  unit: number;
  method: 'ceil' | 'floor';
  container: string;
  emoji: string;
  explain: string;
}

const SCENARIOS: Scenario[] = [
  { title: '① 香油分装（进一法）', desc: '2.5 千克香油分装在每瓶 0.4 千克的瓶里，需几个瓶子？', total: 2.5, unit: 0.4, method: 'ceil', container: '个瓶子', emoji: '🫙', explain: '剩下 0.1 千克虽然装不满 1 瓶，但也要单独 1 个瓶子来装！' },
  { title: '② 丝带包礼盒（去尾法）', desc: '25 米丝带每 1.5 米包 1 个礼盒，最多能包几个？', total: 25, unit: 1.5, method: 'floor', container: '个礼盒', emoji: '🎁', explain: '剩下的 1 米不够包 1 个完整礼盒，只能舍去！' },
  { title: '③ 校服裁剪（去尾法）', desc: '19 米布料每 2.2 米做 1 套校服，最多做几套？', total: 19, unit: 2.2, method: 'floor', container: '套校服', emoji: '👕', explain: '剩下的 1.4 米不够再做 1 套完整校服，必须舍去！' },
];

export default function DecimalDivAppsLab() {
  const [si, setSi] = useState(0);
  const s = SCENARIOS[si];

  const exactQ = s.total / s.unit;
  const full = Math.floor(exactQ);
  const rem = Number((s.total - full * s.unit).toFixed(2));
  const finalAns = s.method === 'ceil' && rem > 0 ? full + 1 : full;
  const displayCount = Math.min(finalAns, 10);

  return (
    <div className={styles.labContainer} style={{ padding: 16, maxWidth: 620, margin: '0 auto' }}>
      <div className={styles.labToolbar} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <Sparkles size={18} color="#2563eb" />
        <span style={{ fontWeight: 700, fontSize: 16, color: '#1e3a8a' }}>小数除法应用 · 进一法 vs 去尾法</span>
      </div>

      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 10 }}>
        {SCENARIOS.map((sc, i) => (
          <button key={sc.title} onClick={() => setSi(i)} style={{
            padding: '6px 12px', borderRadius: 8, border: si === i ? '2px solid #2563eb' : '1px solid #cbd5e1',
            background: si === i ? '#dbeafe' : '#fff', color: si === i ? '#1e40af' : '#334155', fontWeight: 600, fontSize: 13, cursor: 'pointer',
          }}>{sc.title}</button>
        ))}
      </div>

      <div style={{ background: '#fef9c3', borderRadius: 8, padding: '8px 12px', fontSize: 13, color: '#713f12', marginBottom: 10 }}>
        📖 {s.desc}
      </div>

      <svg viewBox="0 0 460 176" width="100%" style={{ maxHeight: 200, background: '#f8fafc', borderRadius: 12, border: '1px solid #e2e8f0' }}>
        <text x={230} y={24} textAnchor="middle" fontSize={14} fontWeight={700} fill="#1e3a8a">
          {s.total} ÷ {s.unit} = {exactQ.toFixed(2)}…（整份 {full}，余 {rem}）
        </text>

        {Array.from({ length: displayCount }).map((_, i) => {
          const isExtra = s.method === 'ceil' && i === displayCount - 1;
          const x = 230 - (displayCount * 38) / 2 + i * 38;
          return (
            <g key={i}>
              <rect x={x} y={50} width={32} height={44} rx={6} fill={isExtra ? '#fef3c7' : '#dbeafe'} stroke={isExtra ? '#f59e0b' : '#2563eb'} strokeWidth={isExtra ? 2.5 : 1.5} strokeDasharray={isExtra ? '4 2' : undefined} />
              <text x={x + 16} y={77} textAnchor="middle" fontSize={16}>{s.emoji}</text>
            </g>
          );
        })}

        {finalAns > 10 && (
          <text x={230} y={114} textAnchor="middle" fontSize={11.5} fill="#64748b">（图中展示部分示意图，实际共 {full} 整份{rem > 0 ? `，余 ${rem}` : ''}）</text>
        )}

        <rect x={44} y={128} width={372} height={34} rx={8} fill={s.method === 'ceil' ? '#dbeafe' : '#fef3c7'} stroke={s.method === 'ceil' ? '#2563eb' : '#f59e0b'} strokeWidth={1.8} />
        <text x={230} y={150} textAnchor="middle" fontSize={13.5} fontWeight={800} fill={s.method === 'ceil' ? '#1e40af' : '#92400e'}>
          {s.method === 'ceil' ? `进一法：${full} + 1 = ${finalAns} ${s.container}` : `去尾法：直接舍去余数 = ${finalAns} ${s.container}`}
        </text>
      </svg>

      <div style={{ marginTop: 10, padding: '10px 14px', background: '#eff6ff', borderRadius: 10, border: '1px solid #bfdbfe', fontSize: 13, color: '#1e40af' }}>
        💡 <b>生活判断：</b>{s.explain}
      </div>
    </div>
  );
}
