'use client';

import React, { useState } from 'react';
import { Sparkles, Zap, Calculator } from 'lucide-react';
import styles from '@/styles/animations.module.css';

const scenarios = [
  {
    id: 0,
    title: '超市凑整',
    expression: '0.6 + 7.91 + 3.4 + 0.09',
    smartTitle: '凑整巧算',
    steps: ['(0.6 + 3.4) + (7.91 + 0.09)', '= 4 + 8', '= 12'],
    pairs: [[0, 2], [1, 3]],
    pairOp: '+',
    nums: ['0.6', '7.91', '3.4', '0.09'],
    color: '#f59e0b',
  },
  {
    id: 1,
    title: '连续找零',
    expression: '50 - 12.8 - 17.2',
    smartTitle: '凑整巧算',
    steps: ['50 - (12.8 + 17.2)', '= 50 - 30', '= 20'],
    pairs: [[1, 2]],
    pairOp: '+',
    nums: ['50', '12.8', '17.2'],
    color: '#10b981',
  },
  {
    id: 2,
    title: '身高差计算',
    expression: '1.56 - (1.42 - 0.15)',
    smartTitle: '去括号巧算',
    steps: ['1.56 - 1.42 + 0.15', '= 0.14 + 0.15', '= 0.29'],
    pairs: [[0, 1]],
    pairOp: '−',
    nums: ['1.56', '1.42', '0.15'],
    color: '#8b5cf6',
  },
];

export default function DecimalAppsLab() {
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [magicOn, setMagicOn] = useState(true);
  const scenario = scenarios[scenarioIdx];

  const handleSwitch = (idx: number) => {
    setScenarioIdx(idx);
    setMagicOn(false);
  };

  const handleMagic = () => {
    setMagicOn(true);
  };

  return (
    <div className={styles.labContainer} style={{ padding: 16, maxWidth: 600, margin: '0 auto' }}>
      {/* Toolbar */}
      <div className={styles.labToolbar} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <Sparkles size={18} color="#2563eb" />
        <span style={{ fontWeight: 700, fontSize: 16, color: '#1e3a8a' }}>小数凑整购物结账台</span>
      </div>

      {/* Scenario tabs */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
        {scenarios.map((s, i) => (
          <button
            key={s.id}
            onClick={() => handleSwitch(i)}
            className={styles.labBadge}
            style={{
              padding: '6px 14px',
              borderRadius: 8,
              border: scenarioIdx === i ? `2px solid ${s.color}` : '2px solid #e5e7eb',
              background: scenarioIdx === i ? s.color + '22' : '#f9fafb',
              fontWeight: scenarioIdx === i ? 700 : 400,
              color: scenarioIdx === i ? s.color : '#374151',
              cursor: 'pointer',
              fontSize: 14,
            }}
          >
            {s.title}
          </button>
        ))}
      </div>

      {/* Expression display */}
      <div style={{ background: '#f0f9ff', borderRadius: 10, padding: '12px 16px', marginBottom: 12, textAlign: 'center' }}>
        <span style={{ fontSize: 18, fontWeight: 700, color: '#1e40af' }}>{scenario.expression}</span>
      </div>

      {/* Magic button */}
      <div style={{ textAlign: 'center', marginBottom: 12 }}>
        <button
          onClick={handleMagic}
          disabled={magicOn}
          style={{
            padding: '10px 24px',
            borderRadius: 10,
            border: 'none',
            background: magicOn ? '#d1d5db' : 'linear-gradient(135deg, #6366f1, #8b5cf6)',
            color: '#fff',
            fontWeight: 700,
            fontSize: 15,
            cursor: magicOn ? 'default' : 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
          }}
        >
          <Zap size={16} />
          {magicOn ? '✨ 魔法已开启！' : '开启凑整/打包魔法'}
        </button>
      </div>

      {/* SVG Canvas */}
      <svg viewBox="0 0 500 280" width="100%" style={{ maxHeight: 320, display: 'block', margin: '0 auto' }}>
        {/* Background */}
        <rect x="0" y="0" width="500" height="280" rx="12" fill="#fefefe" stroke="#e5e7eb" strokeWidth="1" />

        {/* Left side: 按顺序硬算 */}
        <text x="125" y="30" textAnchor="middle" fontSize="14" fontWeight="700" fill="#dc2626">按顺序硬算</text>
        <rect x="30" y="40" width="190" height="100" rx="8" fill="#fef2f2" stroke="#fca5a5" strokeWidth="1" />
        <text x="125" y="65" textAnchor="middle" fontSize="13" fill="#991b1b">一步一步算，麻烦！</text>
        {scenario.nums.map((n, i) => (
          <g key={`left-${i}`}>
            <rect x={45 + i * 48} y={80} width="42" height="26" rx="4" fill="#fff" stroke="#fca5a5" />
            <text x={66 + i * 48} y={97} textAnchor="middle" fontSize="12" fill="#374151">{n}</text>
          </g>
        ))}
        <text x="125" y="128" textAnchor="middle" fontSize="12" fill="#6b7280">需逐步计算…</text>

        {/* Right side: 凑整巧算 */}
        <text x="375" y="30" textAnchor="middle" fontSize="14" fontWeight="700" fill={scenario.color}>
          {scenario.smartTitle}
        </text>
        <rect x="280" y="40" width="190" height="100" rx="8" fill="#f0fdf4" stroke="#86efac" strokeWidth="1" />

        {/* Pairs visualization */}
        {magicOn && scenario.pairs.map((pair, pi) => {
          const [a, b] = pair;
          if (a === undefined || b === undefined) return null;
          const numA = scenario.nums[a];
          const numB = scenario.nums[b];
          if (!numA || !numB) return null;
          return (
            <g key={`pair-${pi}`}>
              <rect x={295 + pi * 90} y={55} width="80" height="30" rx="6" fill="#dcfce7" stroke="#16a34a" strokeWidth="2" />
              <text x={335 + pi * 90} y={74} textAnchor="middle" fontSize="11" fontWeight="700" fill="#166534">
                ({numA}{scenario.pairOp}{numB})
              </text>
            </g>
          );
        })}

        {!magicOn && (
          <text x="375" y="95" textAnchor="middle" fontSize="12" fill="#6b7280">点击按钮展示巧算</text>
        )}

        {magicOn && (
          <>
            <text x="375" y="110" textAnchor="middle" fontSize="12" fontWeight="600" fill="#166534">凑成整数，秒算！</text>
            {/* Connection lines */}
            {scenario.pairs.map((pair, pi) => {
              const [a, b] = pair;
              if (a === undefined || b === undefined) return null;
              const x1 = 45 + a * 48 + 21;
              const y1 = 93;
              const x2 = 295 + pi * 90 + 40;
              const y2 = 70;
              return (
                <line
                  key={`line-${pi}`}
                  x1={x1} y1={y1} x2={x2} y2={y2}
                  stroke="#16a34a" strokeWidth="2" strokeDasharray="4 2"
                />
              );
            })}
          </>
        )}

        {/* Divider */}
        <line x1="250" y1="20" x2="250" y2="150" stroke="#d1d5db" strokeWidth="1" strokeDasharray="4 3" />

        {/* VS badge */}
        <circle cx="250" cy="90" r="16" fill="#fff" stroke="#6366f1" strokeWidth="2" />
        <text x="250" y="95" textAnchor="middle" fontSize="12" fontWeight="700" fill="#6366f1">VS</text>

        {/* Bottom: Steps */}
        <rect x="30" y="160" width="440" height={magicOn ? 105 : 50} rx="8" fill="#eff6ff" stroke="#93c5fd" strokeWidth="1" />
        <text x="250" y="180" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1e40af">
          {magicOn ? '✅ 巧算步骤' : '👆 点击魔法按钮查看巧算步骤'}
        </text>

        {magicOn && scenario.steps.map((step, i) => (
          <g key={`step-${i}`}>
            <rect x="60" y={192 + i * 28} width="380" height="24" rx="4" fill="#fff" stroke="#bfdbfe" />
            <text x="250" y={208 + i * 28} textAnchor="middle" fontSize="13" fontWeight="600" fill="#1e40af">
              {step}
            </text>
          </g>
        ))}

        {!magicOn && (
          <text x="250" y="200" textAnchor="middle" fontSize="11" fill="#6b7280">
            凑整法：把能凑成整数的小数先加在一起，计算更简单！
          </text>
        )}
      </svg>

      {/* Conclusion card */}
      <div style={{ marginTop: 12, background: '#fefce8', border: '1px solid #fde047', borderRadius: 10, padding: '12px 16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
          <Calculator size={16} color="#a16207" />
          <span style={{ fontWeight: 700, fontSize: 14, color: '#854d0e' }}>凑整小窍门</span>
        </div>
        <p style={{ margin: 0, fontSize: 13, color: '#713f12', lineHeight: 1.6 }}>
          {scenarioIdx === 0 && '观察小数部分：0.6+3.4=4，7.91+0.09=8，凑成整数后再加，又快又准！'}
          {scenarioIdx === 1 && '连续减去两个数 = 减去它们的和。12.8+17.2=30，50-30=20，一步到位！'}
          {scenarioIdx === 2 && '去括号时注意变号：-(1.42-0.15) = -1.42+0.15，先算1.56-1.42=0.14更简单。'}
        </p>
      </div>
    </div>
  );
}