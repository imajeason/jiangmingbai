'use client';

import React, { useState } from 'react';

type ChartKind = 'bar' | 'pie' | 'line';

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ec4899'];
const LABELS = ['篮球', '足球', '乒乓球', '跑步'];

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

function describeSlice(cx: number, cy: number, r: number, startAngle: number, endAngle: number) {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const largeArc = endAngle - startAngle > 180 ? 1 : 0;
  return `M ${cx} ${cy} L ${start.x} ${start.y} A ${r} ${r} 0 ${largeArc} 0 ${end.x} ${end.y} Z`;
}

export default function PieBarLineChartsG7Lab() {
  const [chart, setChart] = useState<ChartKind>('pie');
  const [basketball, setBasketball] = useState<number>(20);

  const counts = [basketball, 15, 10, 5];
  const total = counts.reduce((s, v) => s + v, 0);

  // Precompute pie slices
  let accAngle = 0;
  const slices = counts.map((cnt, i) => {
    const pct = (cnt / total) * 100;
    const deg = (cnt / total) * 360;
    const start = accAngle;
    accAngle += deg;
    return { label: LABELS[i], count: cnt, pct, deg, start, end: accAngle, color: COLORS[i] };
  });

  // Monthly trend for line chart (school sports club members from Mar to Jul)
  const months = ['3月', '4月', '5月', '6月', '7月'];
  const trend = [28, 35, 42, 39, total];

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 285" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={26} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          三大统计图分工：条形看“多少”，扇形看“占比”，折线看“趋势”
        </text>

        {chart === 'bar' && (
          <>
            <line x1={76} y1={222} x2={410} y2={222} stroke="#334155" strokeWidth={2} />
            <line x1={76} y1={222} x2={76} y2={58} stroke="#334155" strokeWidth={2} />
            {slices.map((s, i) => {
              const bx = 104 + i * 74;
              const bh = (s.count / 35) * 144;
              return (
                <g key={s.label}>
                  <rect x={bx} y={222 - bh} width={44} height={bh} rx={6} fill={s.color} />
                  <text x={bx + 22} y={214 - bh} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#1e293b">{s.count}人</text>
                  <text x={bx + 22} y={240} textAnchor="middle" fontSize={12} fontWeight={700} fill="#475569">{s.label}</text>
                </g>
              );
            })}
            <rect x={436} y={62} width={192} height={176} rx={10} fill="#ffffff" stroke="#cbd5e1" />
            <text x={532} y={90} textAnchor="middle" fontSize={14} fontWeight={800} fill="#1d4ed8">条形统计图优势</text>
            <text x={532} y={120} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#334155">一眼看清每组具体人数</text>
            <text x={532} y={146} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#334155">总人数 = {total} 人</text>
            <text x={532} y={182} textAnchor="middle" fontSize={12} fontWeight={700} fill="#047857">适合：比较各类别数量高低</text>
            <text x={532} y={212} textAnchor="middle" fontSize={11.5} fill="#64748b">拖动下方滑块改变篮球人数</text>
          </>
        )}

        {chart === 'pie' && (
          <>
            {slices.map((s) => (
              <path key={s.label} d={describeSlice(178, 152, 84, s.start, s.end)} fill={s.color} stroke="#ffffff" strokeWidth={2} />
            ))}
            <rect x={300} y={54} width={324} height={198} rx={10} fill="#ffffff" stroke="#cbd5e1" />
            <text x={462} y={78} textAnchor="middle" fontSize={13.5} fontWeight={800} fill="#1e293b">
              扇形图核心：圆心角 = 360° × 百分比（总人数 {total}）
            </text>
            {slices.map((s, i) => (
              <g key={s.label} transform={`translate(318, ${96 + i * 30})`}>
                <rect width={14} height={14} rx={3} fill={s.color} />
                <text x={22} y={12} fontSize={12.5} fontWeight={700} fill="#334155">
                  {s.label}：{s.count}人 | {s.pct.toFixed(1)}% | 圆心角 {s.deg.toFixed(1)}°
                </text>
              </g>
            ))}
            <text x={462} y={236} textAnchor="middle" fontSize={12} fontWeight={800} fill="#be123c">
              联动公式：总人数 = {basketball} ÷ {slices[0].pct.toFixed(1)}% = {total} 人
            </text>
          </>
        )}

        {chart === 'line' && (
          <>
            <line x1={76} y1={222} x2={410} y2={222} stroke="#334155" strokeWidth={2} />
            <line x1={76} y1={222} x2={76} y2={58} stroke="#334155" strokeWidth={2} />
            <polyline
              fill="none"
              stroke="#0284c7"
              strokeWidth={3}
              points={trend.map((v, i) => `${106 + i * 70},${222 - (v / 70) * 150}`).join(' ')}
            />
            {trend.map((v, i) => {
              const cx = 106 + i * 70;
              const cy = 222 - (v / 70) * 150;
              return (
                <g key={months[i]}>
                  <circle cx={cx} cy={cy} r={6} fill="#0284c7" stroke="#ffffff" strokeWidth={2} />
                  <text x={cx} y={cy - 12} textAnchor="middle" fontSize={12} fontWeight={800} fill="#0369a1">{v}</text>
                  <text x={cx} y={240} textAnchor="middle" fontSize={12} fontWeight={700} fill="#475569">{months[i]}</text>
                </g>
              );
            })}
            <rect x={436} y={62} width={192} height={176} rx={10} fill="#ffffff" stroke="#cbd5e1" />
            <text x={532} y={90} textAnchor="middle" fontSize={14} fontWeight={800} fill="#0284c7">折线统计图优势</text>
            <text x={532} y={120} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#334155">既能看数量，更能看</text>
            <text x={532} y={144} textAnchor="middle" fontSize={13} fontWeight={800} fill="#047857">随时间的增减变化趋势</text>
            <text x={532} y={180} textAnchor="middle" fontSize={12} fill="#475569">线段越陡，变化越剧烈！</text>
            <text x={532} y={210} textAnchor="middle" fontSize={11.5} fill="#64748b">7月总人数联动：{total} 人</text>
          </>
        )}
      </svg>

      {/* Controls */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12, alignItems: 'center' }}>
        <button
          type="button"
          onClick={() => setChart('bar')}
          style={{
            padding: '5px 12px',
            borderRadius: 8,
            border: '1px solid',
            borderColor: chart === 'bar' ? '#0284c7' : '#cbd5e1',
            background: chart === 'bar' ? '#0284c7' : '#ffffff',
            color: chart === 'bar' ? '#ffffff' : '#334155',
            fontWeight: 700,
            fontSize: 13,
            cursor: 'pointer',
          }}
        >
          条形图（比数量）
        </button>
        <button
          type="button"
          onClick={() => setChart('pie')}
          style={{
            padding: '5px 12px',
            borderRadius: 8,
            border: '1px solid',
            borderColor: chart === 'pie' ? '#0284c7' : '#cbd5e1',
            background: chart === 'pie' ? '#0284c7' : '#ffffff',
            color: chart === 'pie' ? '#ffffff' : '#334155',
            fontWeight: 700,
            fontSize: 13,
            cursor: 'pointer',
          }}
        >
          扇形图（看占比与圆心角）
        </button>
        <button
          type="button"
          onClick={() => setChart('line')}
          style={{
            padding: '5px 12px',
            borderRadius: 8,
            border: '1px solid',
            borderColor: chart === 'line' ? '#0284c7' : '#cbd5e1',
            background: chart === 'line' ? '#0284c7' : '#ffffff',
            color: chart === 'line' ? '#ffffff' : '#334155',
            fontWeight: 700,
            fontSize: 13,
            cursor: 'pointer',
          }}
        >
          折线图（看趋势）
        </button>

        <label style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 700, color: '#334155' }}>
          篮球人数 = {basketball}
          <input type="range" min={5} max={35} step={5} value={basketball} onChange={(e) => setBasketball(Number(e.target.value))} />
        </label>
      </div>
    </div>
  );
}
