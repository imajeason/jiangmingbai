'use client';

import React, { useState } from 'react';

export default function StudentFitnessSurveyG8Lab() {
  const [weeks, setWeeks] = useState<number>(6); // 0 .. 8 weeks of daily jump-rope training

  // Simulated class 1-min jump rope distribution evolving with training weeks
  const mean = Math.round(126 + weeks * 4.5); // 126 -> 162
  const variance = +(280 - weeks * 22).toFixed(0); // 280 -> 104 (more consistent!)
  const excRate = Math.round(28 + weeks * 7.5); // 28% -> 88%

  // 4 grade buckets (sum = 40 students)
  const low = Math.max(1, Math.round(10 - weeks * 1.1));
  const pass = Math.max(3, Math.round(12 - weeks * 0.9));
  const good = Math.max(6, Math.round(10 - weeks * 0.2));
  const exc = 40 - low - pass - good;
  const buckets = [
    { name: '待提高', count: low, color: '#ef4444' },
    { name: '及格', count: pass, color: '#f59e0b' },
    { name: '良好', count: good, color: '#3b82f6' },
    { name: '优秀', count: exc, color: '#16a34a' },
  ];

  return (
    <div style={{ width: '100%' }}>
      <svg
        viewBox="0 0 660 285"
        style={{
          width: '100%',
          height: 'auto',
          display: 'block',
          background: 'linear-gradient(180deg, #f8fafc 0%, #f1f5f9 100%)',
          borderRadius: 12,
          border: '1px solid #e2e8f0',
        }}
      >
        {/* Header */}
        <rect x="16" y="12" width="628" height="36" rx="8" fill="#ffffff" stroke="#e2e8f0" />
        <text x="30" y="35" fontSize="14" fontWeight="700" fill="#0f172a">
          体质健康调查追踪：全班 40 人 1 分钟跳绳（坚持锻炼第 {weeks} 周）
        </text>
        <text x="630" y="35" textAnchor="end" fontSize="13" fontWeight="800" fill="#15803d">
          均分 {mean} 次 ｜ 优秀 {exc} 人
        </text>

        {/* Left: Grade Distribution Bar Chart */}
        <rect x="20" y="58" width="376" height="212" rx="10" fill="#ffffff" stroke="#cbd5e1" />
        <text x="36" y="80" fontSize="12" fontWeight="700" fill="#475569">
          体质等级人数分布变化（总样本 n = 40 人）
        </text>
        <line x1="46" y1="234" x2="378" y2="234" stroke="#64748b" strokeWidth="1.5" />

        {buckets.map((b, i) => {
          const bx = 66 + i * 78;
          const bh = (b.count / 30) * 130;
          const by = 234 - bh;
          return (
            <g key={b.name}>
              <rect x={bx} y={by} width="46" height={bh} rx="6" fill={b.color} opacity="0.88" />
              <text x={bx + 23} y={by - 7} textAnchor="middle" fontSize="13" fontWeight="800" fill={b.color}>
                {b.count}人
              </text>
              <text x={bx + 23} y="254" textAnchor="middle" fontSize="12" fontWeight="700" fill="#334155">
                {b.name}
              </text>
            </g>
          );
        })}

        {/* Right: Multi-Statistic Diagnosis */}
        <rect x="408" y="58" width="236" height="212" rx="10" fill="#ffffff" stroke="#cbd5e1" />
        <text x="422" y="82" fontSize="13" fontWeight="800" fill="#0f172a">
          用统计量写调查结论
        </text>

        <rect x="420" y="94" width="212" height="48" rx="8" fill="#eff6ff" stroke="#bfdbfe" />
        <text x="432" y="113" fontSize="11.5" fontWeight="700" fill="#1d4ed8">
          ① 整体水平（平均数）
        </text>
        <text x="432" y="133" fontSize="13" fontWeight="800" fill="#0f172a">
          {mean} 次/分（较初测 +{mean - 126}）
        </text>

        <rect x="420" y="150" width="212" height="48" rx="8" fill="#f0fdf4" stroke="#bbf7d0" />
        <text x="432" y="169" fontSize="11.5" fontWeight="700" fill="#15803d">
          ② 两极分化（方差 s²）
        </text>
        <text x="432" y="189" fontSize="13" fontWeight="800" fill="#0f172a">
          s² = {variance}（{weeks >= 4 ? '差异明显缩小 ✓' : '分化较大'}）
        </text>

        <rect x="420" y="206" width="212" height="52" rx="8" fill="#fff7ed" stroke="#fed7aa" />
        <text x="432" y="226" fontSize="11.5" fontWeight="700" fill="#c2410c">
          ③ 数据驱动建议
        </text>
        <text x="432" y="246" fontSize="11" fill="#334155">
          {low >= 5 ? `重点帮扶 ${low} 名待提高同学` : `良优率达 ${Math.round(((good + exc) / 40) * 100)}%，保持锻炼！`}
        </text>
      </svg>

      {/* Controls */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 10,
          alignItems: 'center',
          justifyContent: 'space-between',
          marginTop: 12,
          padding: '10px 14px',
          background: '#f8fafc',
          borderRadius: 10,
          border: '1px solid #e2e8f0',
        }}
      >
        <div style={{ display: 'flex', gap: 6 }}>
          {[0, 4, 8].map((w) => (
            <button
              key={w}
              onClick={() => setWeeks(w)}
              style={{
                padding: '5px 10px',
                borderRadius: 6,
                border: weeks === w ? '1.5px solid #16a34a' : '1px solid #cbd5e1',
                background: weeks === w ? '#f0fdf4' : '#ffffff',
                color: '#334155',
                fontWeight: 700,
                fontSize: 12,
                cursor: 'pointer',
              }}
            >
              {w === 0 ? '锻炼前 (0周)' : `锻炼 ${w} 周`}
            </button>
          ))}
        </div>

        <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: '#15803d', fontWeight: 700 }}>
          <span>每日坚持跳绳：第 {weeks} 周</span>
          <input
            type="range"
            min={0}
            max={8}
            step={1}
            value={weeks}
            onChange={(e) => setWeeks(parseInt(e.target.value, 10))}
            style={{ width: 150 }}
          />
        </label>
      </div>
    </div>
  );
}
