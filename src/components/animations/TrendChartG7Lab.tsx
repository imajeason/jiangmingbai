'use client';

import React, { useState } from 'react';

interface TrendDataset {
  id: string;
  label: string;
  unit: string;
  xLabels: string[];
  values: number[];
  forecast: number;
  summary: string;
  caution: string;
}

const DATASETS: TrendDataset[] = [
  {
    id: 'ev',
    label: '新能源车年销量（上升趋势）',
    unit: '万辆',
    xLabels: ['2020', '2021', '2022', '2023', '2024', '2025(预测)'],
    values: [137, 352, 688, 949, 1280],
    forecast: 1550,
    summary: '趋势特征：连续五年快速增长，年均增量接近 285 万辆，呈明显上升趋势。',
    caution: '短期外推预测合理，但市场趋近饱和后不会永远直线暴涨！',
  },
  {
    id: 'temp',
    label: '城市月均气温（周期波动）',
    unit: '℃',
    xLabels: ['1月', '3月', '5月', '7月', '9月', '11月'],
    values: [2, 11, 22, 30, 23],
    forecast: 10,
    summary: '趋势特征：上半年持续升温、7月达到峰值 30℃，随后逐月回落，呈年度周期规律。',
    caution: '切忌只看前 4 个月上升就盲目直线外推“年底 50℃”！',
  },
];

export default function TrendChartG7Lab() {
  const [idx, setIdx] = useState<number>(0);
  const [showForecast, setShowForecast] = useState<boolean>(true);

  const d = DATASETS[idx];
  const allVals = [...d.values, d.forecast];
  const maxV = Math.max(...allVals) * 1.15;

  const mapX = (i: number) => 86 + i * 96;
  const mapY = (v: number) => 206 - (v / maxV) * 136;

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 285" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={26} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          趋势图：观察随时间变化的走向与拐点，科学做预测
        </text>

        {/* Axes */}
        <line x1={68} y1={206} x2={606} y2={206} stroke="#334155" strokeWidth={2} />
        <line x1={68} y1={206} x2={68} y2={48} stroke="#334155" strokeWidth={2} />
        <text x={62} y={44} textAnchor="end" fontSize={11} fontWeight={700} fill="#475569">{d.unit}</text>

        {/* Historical polyline */}
        <polyline
          fill="none"
          stroke="#0284c7"
          strokeWidth={3.2}
          points={d.values.map((v, i) => `${mapX(i)},${mapY(v)}`).join(' ')}
        />

        {/* Dashed forecast segment */}
        {showForecast && (
          <line
            x1={mapX(4)}
            y1={mapY(d.values[4])}
            x2={mapX(5)}
            y2={mapY(d.forecast)}
            stroke="#f59e0b"
            strokeWidth={3}
            strokeDasharray="6 4"
          />
        )}

        {/* Data points */}
        {d.values.map((v, i) => (
          <g key={i}>
            <circle cx={mapX(i)} cy={mapY(v)} r={6} fill="#0284c7" stroke="#ffffff" strokeWidth={2} />
            <text x={mapX(i)} y={mapY(v) - 11} textAnchor="middle" fontSize={11.5} fontWeight={800} fill="#0369a1">{v}</text>
            <text x={mapX(i)} y={222} textAnchor="middle" fontSize={11} fontWeight={700} fill="#475569">{d.xLabels[i]}</text>
          </g>
        ))}

        {/* Forecast point */}
        {showForecast && (
          <g>
            <circle cx={mapX(5)} cy={mapY(d.forecast)} r={7} fill="#f59e0b" stroke="#ffffff" strokeWidth={2} />
            <text x={mapX(5)} y={mapY(d.forecast) - 12} textAnchor="middle" fontSize={12} fontWeight={900} fill="#b45309">
              ≈{d.forecast}
            </text>
            <text x={mapX(5)} y={222} textAnchor="middle" fontSize={11} fontWeight={800} fill="#b45309">{d.xLabels[5]}</text>
          </g>
        )}

        {/* Insight box */}
        <rect x={44} y={232} width={572} height={44} rx={10} fill="#eff6ff" stroke="#93c5fd" />
        <text x={330} y={250} textAnchor="middle" fontSize={12} fontWeight={800} fill="#1e40af">{d.summary}</text>
        <text x={330} y={268} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#be123c">⚠️ 预测提醒：{d.caution}</text>
      </svg>

      {/* Controls */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12, alignItems: 'center' }}>
        {DATASETS.map((item, i) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setIdx(i)}
            style={{
              padding: '5px 11px',
              borderRadius: 8,
              border: '1px solid',
              borderColor: idx === i ? '#0284c7' : '#cbd5e1',
              background: idx === i ? '#0284c7' : '#ffffff',
              color: idx === i ? '#ffffff' : '#334155',
              fontWeight: 700,
              fontSize: 13,
              cursor: 'pointer',
            }}
          >
            {item.label}
          </button>
        ))}
        <button
          type="button"
          onClick={() => setShowForecast((v) => !v)}
          style={{
            marginLeft: 'auto',
            padding: '5px 12px',
            borderRadius: 8,
            border: '1px solid #f59e0b',
            background: showForecast ? '#fef3c7' : '#ffffff',
            color: '#b45309',
            fontWeight: 700,
            fontSize: 13,
            cursor: 'pointer',
          }}
        >
          {showForecast ? '隐藏虚线预测点' : '显示趋势预测点'}
        </button>
      </div>
    </div>
  );
}
