'use client';

import React, { useState } from 'react';

export default function MisleadingChartsG7Lab() {
  const [truncated, setTruncated] = useState<boolean>(true);

  // True data: Brand A = 98%, Brand B = 95%
  const valA = 98;
  const valB = 95;
  const yMin = truncated ? 94 : 0;
  const yMax = 100;

  const hA = ((valA - yMin) / (yMax - yMin)) * 140;
  const hB = ((valB - yMin) / (yMax - yMin)) * 140;
  const visualRatio = (hA / hB).toFixed(1);

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 285" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={26} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          识破“会撒谎的统计图”：同一组数据（98% vs 95%），截断纵轴瞬间夸大 4 倍！
        </text>

        {/* Chart frame */}
        <line x1={96} y1={206} x2={376} y2={206} stroke="#334155" strokeWidth={2} />
        <line x1={96} y1={206} x2={96} y2={58} stroke="#334155" strokeWidth={2} />

        {/* Y axis labels */}
        <text x={86} y={210} textAnchor="end" fontSize={12} fontWeight={800} fill={truncated ? '#e11d48' : '#059669'}>{yMin}%</text>
        <text x={86} y={70} textAnchor="end" fontSize={12} fontWeight={700} fill="#475569">100%</text>

        {/* Bars */}
        <rect x={148} y={206 - hA} width={66} height={hA} rx={6} fill="#2563eb" />
        <text x={181} y={198 - hA} textAnchor="middle" fontSize={13.5} fontWeight={900} fill="#1d4ed8">98%</text>
        <text x={181} y={224} textAnchor="middle" fontSize={13} fontWeight={800} fill="#334155">甲品牌</text>

        <rect x={256} y={206 - hB} width={66} height={hB} rx={6} fill="#94a3b8" />
        <text x={289} y={198 - hB} textAnchor="middle" fontSize={13.5} fontWeight={900} fill="#475569">95%</text>
        <text x={289} y={224} textAnchor="middle" fontSize={13} fontWeight={800} fill="#334155">乙品牌</text>

        {/* Right diagnosis card */}
        <rect
          x={402}
          y={54}
          width={224}
          height={172}
          rx={12}
          fill={truncated ? '#fff1f2' : '#dcfce7'}
          stroke={truncated ? '#e11d48' : '#16a34a'}
          strokeWidth={2}
        />
        <text x={514} y={84} textAnchor="middle" fontSize={14.5} fontWeight={900} fill={truncated ? '#be123c' : '#15803d'}>
          {truncated ? '⚠️ 误导视图（截断纵轴）' : '✓ 规范视图（从 0 开始）'}
        </text>
        <text x={514} y={118} textAnchor="middle" fontSize={13} fontWeight={800} fill="#1e293b">
          真实差距：仅差 3 个百分点
        </text>
        <text x={514} y={148} textAnchor="middle" fontSize={14} fontWeight={900} fill={truncated ? '#be123c' : '#047857'}>
          视觉柱高比：{visualRatio} : 1
        </text>
        <text x={514} y={182} textAnchor="middle" fontSize={12} fontWeight={700} fill="#475569">
          {truncated ? '纵轴从 94% 起步，让甲品牌' : '纵轴从 0% 起步，直观呈现'}
        </text>
        <text x={514} y={202} textAnchor="middle" fontSize={12} fontWeight={700} fill="#475569">
          {truncated ? '看起来比乙品牌高出 4 倍！' : '两家好评率其实非常接近！'}
        </text>

        {/* Bottom motto */}
        <rect x={44} y={240} width={572} height={34} rx={8} fill="#eff6ff" stroke="#93c5fd" />
        <text x={330} y={262} textAnchor="middle" fontSize={13} fontWeight={800} fill="#1e40af">
          防骗第一步：看任何条形图先扫一眼纵轴起点是不是 0，刻度间隔均不均匀！
        </text>
      </svg>

      {/* Controls */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12, alignItems: 'center' }}>
        <button
          type="button"
          onClick={() => setTruncated(true)}
          style={{
            padding: '6px 14px',
            borderRadius: 8,
            border: '1px solid #e11d48',
            background: truncated ? '#e11d48' : '#ffffff',
            color: truncated ? '#ffffff' : '#be123c',
            fontWeight: 800,
            fontSize: 13,
            cursor: 'pointer',
          }}
        >
          看广告误导图（纵轴从 94% 起）
        </button>
        <button
          type="button"
          onClick={() => setTruncated(false)}
          style={{
            padding: '6px 14px',
            borderRadius: 8,
            border: '1px solid #16a34a',
            background: !truncated ? '#16a34a' : '#ffffff',
            color: !truncated ? '#ffffff' : '#047857',
            fontWeight: 800,
            fontSize: 13,
            cursor: 'pointer',
          }}
        >
          一键还原规范图（纵轴从 0% 起）
        </button>
      </div>
    </div>
  );
}
