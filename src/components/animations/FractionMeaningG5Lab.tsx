'use client';

import React, { useState } from 'react';
import { Sparkles, CheckCircle2 } from 'lucide-react';
import styles from '@/styles/animations.module.css';

export default function FractionMeaningG5Lab() {
  const [totalLen, setTotalLen] = useState(3); // 绳子总米数
  const [parts, setParts] = useState(5);       // 平均剪成的段数

  const segW = 360 / parts;
  const x0 = 50;

  return (
    <div className={styles.labContainer} style={{ padding: 16, maxWidth: 620, margin: '0 auto' }}>
      <div className={styles.labToolbar} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <Sparkles size={18} color="#2563eb" />
        <span style={{ fontWeight: 700, fontSize: 16, color: '#1e3a8a' }}>分数的意义 · 具体数量 vs 分率</span>
      </div>

      <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginBottom: 12 }}>
        <label style={{ flex: 1, minWidth: 160, fontSize: 13.5, fontWeight: 700, color: '#334155' }}>
          绳子总长度：{totalLen} 米
          <input type="range" min={1} max={6} value={totalLen} onChange={(e) => setTotalLen(+e.target.value)} style={{ width: '100%' }} />
        </label>
        <label style={{ flex: 1, minWidth: 160, fontSize: 13.5, fontWeight: 700, color: '#334155' }}>
          平均剪成：{parts} 段
          <input type="range" min={2} max={8} value={parts} onChange={(e) => setParts(+e.target.value)} style={{ width: '100%' }} />
        </label>
      </div>

      <svg viewBox="0 0 460 206" width="100%" style={{ maxHeight: 230, background: '#f8fafc', borderRadius: 12, border: '1px solid #e2e8f0' }}>
        <text x={230} y={26} textAnchor="middle" fontSize={13.5} fontWeight={700} fill="#1e3a8a">
          把 {totalLen} 米绳子（单位“1”）平均分成 {parts} 段
        </text>

        {/* Rope segments */}
        {Array.from({ length: parts }).map((_, i) => (
          <g key={i}>
            <rect
              x={x0 + i * segW + 2} y={58} width={segW - 4} height={42} rx={6}
              fill={i === 0 ? '#f97316' : '#dbeafe'} stroke={i === 0 ? '#c2410c' : '#3b82f6'} strokeWidth={2}
            />
            <text x={x0 + i * segW + segW / 2} y={84} textAnchor="middle" fontSize={12} fontWeight={700} fill={i === 0 ? '#fff' : '#1e40af'}>
              1/{parts}
            </text>
          </g>
        ))}

        {/* Two comparison cards */}
        <rect x={28} y={120} width={192} height={68} rx={10} fill="#eff6ff" stroke="#3b82f6" strokeWidth={1.8} />
        <text x={124} y={142} textAnchor="middle" fontSize={12} fontWeight={700} fill="#1d4ed8">① 每段占全长的几分之几？（无单位）</text>
        <text x={124} y={170} textAnchor="middle" fontSize={18} fontWeight={800} fill="#1e3a8a">1 ÷ {parts} = 1/{parts}</text>

        <rect x={240} y={120} width={192} height={68} rx={10} fill="#fff7ed" stroke="#f97316" strokeWidth={1.8} />
        <text x={336} y={142} textAnchor="middle" fontSize={12} fontWeight={700} fill="#c2410c">② 每段长多少米？（带单位！）</text>
        <text x={336} y={170} textAnchor="middle" fontSize={18} fontWeight={800} fill="#9a3412">{totalLen} ÷ {parts} = {totalLen}/{parts} 米</text>
      </svg>

      <div style={{ marginTop: 10, padding: '10px 14px', background: '#fefce8', borderRadius: 10, border: '1px solid #fde047', fontSize: 13, color: '#854d0e', display: 'flex', gap: 8, alignItems: 'center' }}>
        <CheckCircle2 size={16} color="#ca8a04" style={{ flexShrink: 0 }} />
        <span>秒杀口诀：<b>问占比用 1 ÷ 段数（不带单位）；问长度用 总米数 ÷ 段数（带单位）！</b></span>
      </div>
    </div>
  );
}
