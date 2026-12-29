'use client';

import React, { useState } from 'react';

type Mode = 'top60' | 'base60' | 'props';

export default function EquilateralTriG8Lab() {
  const [mode, setMode] = useState<Mode>('top60');

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 285" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={26} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          等边三角形最常用判定：有一个角是 60° 的【等腰】三角形必是等边三角形！
        </text>

        {/* Equilateral triangle */}
        <polygon points="184,60 100,206 268,206" fill="rgba(16,185,129,0.16)" stroke="#059669" strokeWidth={3} />
        <text x={184} y={50} textAnchor="middle" fontSize={13} fontWeight={900} fill="#047857">A</text>
        <text x={88} y={214} fontSize={13} fontWeight={900} fill="#047857">B</text>
        <text x={274} y={214} fontSize={13} fontWeight={900} fill="#047857">C</text>

        {/* Angle tags */}
        <text x={184} y={96} textAnchor="middle" fontSize={14} fontWeight={900} fill={mode === 'top60' ? '#e11d48' : '#047857'}>60°</text>
        <text x={130} y={196} textAnchor="middle" fontSize={14} fontWeight={900} fill={mode === 'base60' ? '#e11d48' : '#047857'}>60°</text>
        <text x={238} y={196} textAnchor="middle" fontSize={14} fontWeight={900} fill={mode === 'base60' ? '#e11d48' : '#047857'}>60°</text>

        {/* Equal side tick marks */}
        <text x={130} y={132} fontSize={12} fontWeight={800} fill="#2563eb">AB</text>
        <text x={226} y={132} fontSize={12} fontWeight={800} fill="#2563eb">AC</text>
        <text x={184} y={222} textAnchor="middle" fontSize={12} fontWeight={800} fill="#059669">BC = AB = AC</text>

        {/* Right deduction card */}
        <rect x={318} y={48} width={306} height={178} rx={12} fill="#ffffff" stroke="#cbd5e1" />
        {mode === 'top60' && (
          <>
            <text x={471} y={76} textAnchor="middle" fontSize={14.5} fontWeight={900} fill="#be123c">情形①：等腰三角形顶角 = 60°</text>
            <text x={338} y={108} fontSize={13} fontWeight={700} fill="#334155">已知：AB = AC，且顶角 ∠A = 60°</text>
            <text x={338} y={136} fontSize={13} fontWeight={700} fill="#1d4ed8">推得：∠B = ∠C = (180° - 60°) ÷ 2 = 60°</text>
            <text x={338} y={164} fontSize={13} fontWeight={800} fill="#047857">结论：∠A = ∠B = ∠C = 60°</text>
            <text x={338} y={194} fontSize={13.5} fontWeight={900} fill="#059669">∴ △ABC 一定是等边三角形！</text>
          </>
        )}
        {mode === 'base60' && (
          <>
            <text x={471} y={76} textAnchor="middle" fontSize={14.5} fontWeight={900} fill="#be123c">情形②：等腰三角形底角 = 60°</text>
            <text x={338} y={108} fontSize={13} fontWeight={700} fill="#334155">已知：AB = AC，且底角 ∠B = 60°</text>
            <text x={338} y={136} fontSize={13} fontWeight={700} fill="#1d4ed8">推得：∠C = ∠B = 60°（等边对等角）</text>
            <text x={338} y={164} fontSize={13} fontWeight={800} fill="#047857">再由内角和：∠A = 180° - 60° - 60° = 60°</text>
            <text x={338} y={194} fontSize={13.5} fontWeight={900} fill="#059669">∴ △ABC 同样一定是等边三角形！</text>
          </>
        )}
        {mode === 'props' && (
          <>
            <text x={471} y={76} textAnchor="middle" fontSize={14.5} fontWeight={900} fill="#047857">等边三角形三大性质与三大判定</text>
            <text x={338} y={106} fontSize={12.5} fontWeight={700} fill="#334155">• 性质：三边等、三角均为 60°、3 条对称轴</text>
            <text x={338} y={134} fontSize={12.5} fontWeight={700} fill="#1d4ed8">• 判定1：三边都相等的三角形</text>
            <text x={338} y={162} fontSize={12.5} fontWeight={700} fill="#1d4ed8">• 判定2：三个角都相等的三角形</text>
            <text x={338} y={190} fontSize={12.5} fontWeight={800} fill="#be123c">• 判定3：有一个角是 60° 的【等腰】三角形</text>
          </>
        )}

        <rect x={36} y={238} width={588} height={34} rx={8} fill="#fefce8" stroke="#fde047" />
        <text x={330} y={260} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#854d0e">
          切记：仅“有一个角是 60°”的普通三角形（如 60°-30°-90°）不是等边三角形，必须先证明是等腰！
        </text>
      </svg>

      {/* Controls */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12, alignItems: 'center' }}>
        {([
          { k: 'top60' as const, l: '等腰 + 顶角 60°' },
          { k: 'base60' as const, l: '等腰 + 底角 60°' },
          { k: 'props' as const, l: '性质与三大判定汇总' },
        ]).map((it) => (
          <button
            key={it.k}
            type="button"
            onClick={() => setMode(it.k)}
            style={{
              padding: '5px 12px',
              borderRadius: 8,
              border: '1px solid',
              borderColor: mode === it.k ? '#059669' : '#cbd5e1',
              background: mode === it.k ? '#059669' : '#ffffff',
              color: mode === it.k ? '#ffffff' : '#334155',
              fontWeight: 700,
              fontSize: 13,
              cursor: 'pointer',
            }}
          >
            {it.l}
          </button>
        ))}
      </div>
    </div>
  );
}
