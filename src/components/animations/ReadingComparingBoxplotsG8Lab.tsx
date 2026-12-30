'use client';

import React, { useState } from 'react';

type Focus = 'median' | 'iqr' | 'range';

export default function ReadingComparingBoxplotsG8Lab() {
  const [focus, setFocus] = useState<Focus>('median');

  // Class A: min=60, Q1=74, Q2=82, Q3=88, max=96 -> IQR = 14, range = 36
  // Class B: min=52, Q1=66, Q2=78, Q3=92, max=98 -> IQR = 26, range = 46
  const A = { min: 60, q1: 74, q2: 82, q3: 88, max: 96, iqr: 14, range: 36 };
  const B = { min: 52, q1: 66, q2: 78, q3: 92, max: 98, iqr: 26, range: 46 };

  // Score 45..105 -> x in [72..616]
  const toX = (v: number) => 72 + ((v - 45) / 60) * 544;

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
          双箱线图同屏对比：甲班 vs 乙班数学测试成绩（50~100 分）
        </text>
        <text x="630" y="35" textAnchor="end" fontSize="13" fontWeight="800" fill="#2563eb">
          {focus === 'median' && '中位数：甲(82) > 乙(78)'}
          {focus === 'iqr' && '箱宽 IQR：甲(14) < 乙(26)'}
          {focus === 'range' && '整体跨度：甲(36) < 乙(46)'}
        </text>

        {/* Dual Boxplot Stage */}
        <rect x="20" y="58" width="624" height="154" rx="10" fill="#ffffff" stroke="#cbd5e1" />

        {/* Vertical grid lines */}
        {[50, 60, 70, 80, 90, 100].map((v) => (
          <g key={v}>
            <line x1={toX(v)} y1="66" x2={toX(v)} y2="190" stroke="#f1f5f9" strokeWidth="1.2" />
            <text x={toX(v)} y="205" textAnchor="middle" fontSize="11" fill="#64748b">
              {v}
            </text>
          </g>
        ))}
        <line x1="64" y1="190" x2="624" y2="190" stroke="#64748b" strokeWidth="1.5" />

        {/* Class A Boxplot at y = 98 */}
        <text x="58" y="102" textAnchor="end" fontSize="13" fontWeight="800" fill="#1d4ed8">
          甲班
        </text>
        <line
          x1={toX(A.min)}
          y1="98"
          x2={toX(A.max)}
          y2="98"
          stroke={focus === 'range' ? '#dc2626' : '#64748b'}
          strokeWidth={focus === 'range' ? 3 : 2}
        />
        <line x1={toX(A.min)} y1="86" x2={toX(A.min)} y2="110" stroke="#475569" strokeWidth="2.2" />
        <line x1={toX(A.max)} y1="86" x2={toX(A.max)} y2="110" stroke="#475569" strokeWidth="2.2" />
        <rect
          x={toX(A.q1)}
          y="80"
          width={toX(A.q3) - toX(A.q1)}
          height="36"
          rx="4"
          fill={focus === 'iqr' ? '#93c5fd' : '#dbeafe'}
          stroke="#2563eb"
          strokeWidth={focus === 'iqr' ? 3 : 2}
        />
        <line
          x1={toX(A.q2)}
          y1="80"
          x2={toX(A.q2)}
          y2="116"
          stroke={focus === 'median' ? '#dc2626' : '#1d4ed8'}
          strokeWidth={focus === 'median' ? 4 : 2.5}
        />
        <text x={toX(A.q2)} y="74" textAnchor="middle" fontSize="11" fontWeight="800" fill="#1d4ed8">
          82
        </text>

        {/* Class B Boxplot at y = 156 */}
        <text x="58" y="160" textAnchor="end" fontSize="13" fontWeight="800" fill="#c2410c">
          乙班
        </text>
        <line
          x1={toX(B.min)}
          y1="156"
          x2={toX(B.max)}
          y2="156"
          stroke={focus === 'range' ? '#dc2626' : '#64748b'}
          strokeWidth={focus === 'range' ? 3 : 2}
        />
        <line x1={toX(B.min)} y1="144" x2={toX(B.min)} y2="168" stroke="#475569" strokeWidth="2.2" />
        <line x1={toX(B.max)} y1="144" x2={toX(B.max)} y2="168" stroke="#475569" strokeWidth="2.2" />
        <rect
          x={toX(B.q1)}
          y="138"
          width={toX(B.q3) - toX(B.q1)}
          height="36"
          rx="4"
          fill={focus === 'iqr' ? '#fdba74' : '#ffedd5'}
          stroke="#ea580c"
          strokeWidth={focus === 'iqr' ? 3 : 2}
        />
        <line
          x1={toX(B.q2)}
          y1="138"
          x2={toX(B.q2)}
          y2="174"
          stroke={focus === 'median' ? '#dc2626' : '#c2410c'}
          strokeWidth={focus === 'median' ? 4 : 2.5}
        />
        <text x={toX(B.q2)} y="132" textAnchor="middle" fontSize="11" fontWeight="800" fill="#c2410c">
          78
        </text>

        {/* Bottom Interpretation Bar */}
        <rect x="20" y="220" width="624" height="50" rx="10" fill="#eff6ff" stroke="#93c5fd" />
        <text x="36" y="242" fontSize="13" fontWeight="800" fill="#1e40af">
          {focus === 'median' && '① 比中位数线（红粗线）：甲班 82 > 乙班 78 ⇒ 甲班中等水平更高！'}
          {focus === 'iqr' && '② 比箱体宽窄（IQR = Q₃ - Q₁）：甲班箱宽 14 明显窄于乙班 26 ⇒ 甲班成绩更集中稳定！'}
          {focus === 'range' && '③ 比须长与跨度：乙班最高分 98 略高，但最低分 52 拖尾长 ⇒ 乙班两极分化更严重！'}
        </text>
        <text x="36" y="261" fontSize="11.5" fill="#334155">
          {focus === 'median' && '看箱内那条竖线谁更靠右，谁的整体中心就更高。'}
          {focus === 'iqr' && '箱子装着中间 50% 的同学，箱越短说明成绩越整齐。'}
          {focus === 'range' && '左右须线分别代表最低 25% 与最高 25% 的延展范围。'}
        </text>
      </svg>

      {/* Controls */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 8,
          alignItems: 'center',
          justifyContent: 'center',
          marginTop: 12,
          padding: '10px 14px',
          background: '#f8fafc',
          borderRadius: 10,
          border: '1px solid #e2e8f0',
        }}
      >
        {(
          [
            ['median', '① 比中位数（中心高低）'],
            ['iqr', '② 比箱宽 IQR（集中程度）'],
            ['range', '③ 比全距与须长（两极分化）'],
          ] as const
        ).map(([id, lbl]) => (
          <button
            key={id}
            onClick={() => setFocus(id)}
            style={{
              padding: '6px 13px',
              borderRadius: 8,
              border: focus === id ? '1.5px solid #2563eb' : '1px solid #cbd5e1',
              background: focus === id ? '#eff6ff' : '#ffffff',
              color: focus === id ? '#1d4ed8' : '#334155',
              fontWeight: focus === id ? 700 : 500,
              fontSize: 13,
              cursor: 'pointer',
            }}
          >
            {lbl}
          </button>
        ))}
      </div>
    </div>
  );
}
