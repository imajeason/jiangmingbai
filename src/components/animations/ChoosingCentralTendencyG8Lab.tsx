'use client';

import React, { useState } from 'react';

export default function ChoosingCentralTendencyG8Lab() {
  const [bossSalary, setBossSalary] = useState<number>(40); // 8k .. 50k

  // 7 employees (in 千元): 6 staff + 1 boss
  const salaries = [4, 5, 5, 5, 6, 7, bossSalary];
  const mean = +(salaries.reduce((a, b) => a + b, 0) / salaries.length).toFixed(1);
  const median = 5;
  const mode = 5;

  // Number line for salary 0..52 (千元) -> x in [48..612]
  const toX = (v: number) => 48 + (v / 52) * 564;

  const distorted = mean - median >= 2.5;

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
          识破“被平均”：6 名员工月薪 4k~7k + 老板月薪 {bossSalary}k
        </text>
        <text x="630" y="35" textAnchor="end" fontSize="13" fontWeight="800" fill={distorted ? '#dc2626' : '#15803d'}>
          {distorted ? `⚠ 平均数被拉高到 ${mean}k！` : `数据均衡：三者接近`}
        </text>

        {/* Top: Salary Distribution Number Line */}
        <rect x="20" y="58" width="624" height="122" rx="10" fill="#ffffff" stroke="#cbd5e1" />
        <text x="36" y="79" fontSize="12" fontWeight="700" fill="#475569">
          全公司 7 人月薪分布数轴（千元）：拖动老板工资，观察红、蓝两个标记谁在乱跑！
        </text>

        {/* Axis */}
        <line x1="44" y1="142" x2="620" y2="142" stroke="#64748b" strokeWidth="2" />
        {[0, 5, 10, 20, 30, 40, 50].map((v) => (
          <g key={v}>
            <line x1={toX(v)} y1="136" x2={toX(v)} y2="148" stroke="#64748b" strokeWidth="1.5" />
            <text x={toX(v)} y="164" textAnchor="middle" fontSize="11" fill="#475569">
              {v}k
            </text>
          </g>
        ))}

        {/* Staff dots */}
        {[
          { v: 4, dy: 0 },
          { v: 5, dy: 0 },
          { v: 5, dy: -12 },
          { v: 5, dy: -24 },
          { v: 6, dy: 0 },
          { v: 7, dy: 0 },
        ].map((p, idx) => (
          <circle key={idx} cx={toX(p.v)} cy={132 + p.dy} r="4.5" fill="#2563eb" />
        ))}

        {/* Boss dot */}
        <circle cx={toX(bossSalary)} cy={132} r="7" fill="#dc2626" stroke="#ffffff" strokeWidth="2" />
        <text x={toX(bossSalary)} y="118" textAnchor="middle" fontSize="11" fontWeight="800" fill="#dc2626">
          老板 {bossSalary}k
        </text>

        {/* Median/Mode pointer (fixed at 5k) */}
        <polygon points={`${toX(5)},144 ${toX(5) - 6},155 ${toX(5) + 6},155`} fill="#16a34a" />
        <text x={toX(5) + 28} y="102" textAnchor="middle" fontSize="11" fontWeight="800" fill="#15803d">
          中位数/众数=5k（纹丝不动）
        </text>

        {/* Mean pointer (moves with boss!) */}
        <line x1={toX(mean)} y1="90" x2={toX(mean)} y2="142" stroke="#ea580c" strokeWidth="2" strokeDasharray="3 3" />
        <circle cx={toX(mean)} cy="142" r="5" fill="#ea580c" />
        <text x={Math.max(toX(mean), 150)} y="98" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#c2410c">
          平均数 {mean}k →
        </text>

        {/* Bottom 3 Selection Cards */}
        <rect x="20" y="190" width="200" height="80" rx="10" fill="#fff7ed" stroke="#fdba74" />
        <text x="34" y="212" fontSize="13" fontWeight="800" fill="#c2410c">
          平均数 = {mean}k
        </text>
        <text x="34" y="232" fontSize="11.5" fill="#334155">
          看全体总和，但怕极端值
        </text>
        <text x="34" y="252" fontSize="11" fill="#9a3412" fontWeight="700">
          适用：无极端值时比总体水平
        </text>

        <rect x="232" y="190" width="200" height="80" rx="10" fill="#f0fdf4" stroke="#86efac" strokeWidth="2" />
        <text x="246" y="212" fontSize="13" fontWeight="800" fill="#15803d">
          中位数 = {median}k ★推荐
        </text>
        <text x="246" y="232" fontSize="11.5" fill="#334155">
          抗极端值，真实反映中等水平
        </text>
        <text x="246" y="252" fontSize="11" fill="#166534" fontWeight="700">
          适用：收入水平、成绩中上游
        </text>

        <rect x="444" y="190" width="200" height="80" rx="10" fill="#eff6ff" stroke="#93c5fd" />
        <text x="458" y="212" fontSize="13" fontWeight="800" fill="#1d4ed8">
          众数 = {mode}k
        </text>
        <text x="458" y="232" fontSize="11.5" fill="#334155">
          看出现次数最多（3 人拿 5k）
        </text>
        <text x="458" y="252" fontSize="11" fill="#1e40af" fontWeight="700">
          适用：鞋码/服装进货畅销款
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
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {[8, 20, 40, 50].map((v) => (
            <button
              key={v}
              onClick={() => setBossSalary(v)}
              style={{
                padding: '5px 10px',
                borderRadius: 6,
                border: bossSalary === v ? '1.5px solid #dc2626' : '1px solid #cbd5e1',
                background: bossSalary === v ? '#fef2f2' : '#ffffff',
                color: '#334155',
                fontWeight: 700,
                fontSize: 12,
                cursor: 'pointer',
              }}
            >
              老板 {v}k
            </button>
          ))}
        </div>

        <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: '#dc2626', fontWeight: 700 }}>
          <span>调节老板月薪 = {bossSalary}k</span>
          <input
            type="range"
            min={8}
            max={50}
            step={2}
            value={bossSalary}
            onChange={(e) => setBossSalary(parseInt(e.target.value, 10))}
            style={{ width: 150 }}
          />
        </label>
      </div>
    </div>
  );
}
