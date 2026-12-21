'use client';

import React, { useState } from 'react';
import { Sparkles, CheckCircle } from 'lucide-react';
import styles from '@/styles/animations.module.css';

const presets = [
  { label: '整万改写', value: 5000000 },
  { label: '四舍', value: 12756 },
  { label: '五入', value: 1389000 },
  { label: '连续进位', value: 996500 },
];

const digitColors = ['#ef4444','#f97316','#eab308','#22c55e','#06b6d4','#3b82f6','#8b5cf6'];
const digitNames = ['个','十','百','千','万','十万','百万'];

export default function LargeNumberRoundingLab() {
  const [numStr, setNumStr] = useState('12756');
  const [tailDigit, setTailDigit] = useState(2);

  const digits = numStr.split('').map(Number);
  const len = digits.length;
  const keyIdx = len >= 4 ? len - 4 : 0; // 千位(index from left, 省略万位后尾数看千位)
  const effectiveNumStr = numStr.slice(0, keyIdx) + String(tailDigit) + numStr.slice(keyIdx + 1);
  const effectiveNum = parseInt(effectiveNumStr, 10);
  const isRoundUp = tailDigit >= 5;

  // 省略万位后面的尾数：看千位四舍五入
  const wanPart = Math.floor(effectiveNum / 10000);
  const roundedWan = isRoundUp ? wanPart + 1 : wanPart;
  const roundedNum = roundedWan * 10000;
  const isExact = roundedNum === effectiveNum;
  const symbol = isExact ? '=' : '≈';

  const handlePreset = (v: number) => {
    const s = String(v);
    setNumStr(s);
    const kIdx = s.length >= 4 ? s.length - 4 : 0;
    setTailDigit(Number(s[kIdx]));
  };

  const cellW = 68;
  const svgW = Math.max(len * cellW + 40, 300);

  return (
    <div className={styles.labContainer} style={{ padding: 16, maxWidth: 720, margin: '0 auto' }}>
      <div className={styles.labToolbar} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <Sparkles size={18} color="#2563eb" />
        <span style={{ fontWeight: 700, fontSize: 16, color: '#1e3a8a' }}>四舍五入大数改写实验室</span>
      </div>

      {/* Preset buttons */}
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 12 }}>
        {presets.map((p) => (
          <button
            key={p.label}
            className={styles.labBadge}
            onClick={() => handlePreset(p.value)}
            style={{
              padding: '6px 14px', borderRadius: 8, border: '2px solid #93c5fd',
              background: numStr === String(p.value) ? '#dbeafe' : '#f0f9ff',
              cursor: 'pointer', fontWeight: 600, fontSize: 14, color: '#1e40af',
            }}
          >
            {p.label}：{p.value.toLocaleString()}
          </button>
        ))}
      </div>

      {/* Tail digit slider */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
        <span style={{ fontWeight: 600, color: '#374151', fontSize: 14 }}>尾数滑块（千位数字）：</span>
        <input
          type="range" min={0} max={9} value={tailDigit}
          onChange={(e) => setTailDigit(Number(e.target.value))}
          style={{ width: 200, accentColor: isRoundUp ? '#ef4444' : '#22c55e' }}
        />
        <span style={{
          fontWeight: 700, fontSize: 18, padding: '2px 10px', borderRadius: 6,
          background: isRoundUp ? '#fee2e2' : '#dcfce7',
          color: isRoundUp ? '#dc2626' : '#16a34a',
        }}>
          {tailDigit}
        </span>
      </div>

      {/* SVG Visualization */}
      <svg viewBox={`0 0 ${svgW} 220`} width="100%" style={{ maxHeight: 280, display: 'block', margin: '0 auto' }}>
        {/* Digit boxes */}
        {digits.map((d, i) => {
          const x = 20 + i * cellW;
          const isKey = i === keyIdx;
          return (
            <g key={i}>
              <rect
                x={x} y={40} width={cellW - 6} height={56} rx={8}
                fill={isKey ? '#fef3c7' : digitColors[i % digitColors.length] + '22'}
                stroke={isKey ? '#f59e0b' : digitColors[i % digitColors.length]}
                strokeWidth={isKey ? 3 : 1.5}
              />
              <text x={x + (cellW - 6) / 2} y={74} textAnchor="middle" fontSize={28} fontWeight={700} fill="#1e293b">
                {isKey ? tailDigit : d}
              </text>
              <text x={x + (cellW - 6) / 2} y={115} textAnchor="middle" fontSize={13} fill="#64748b">
                {digitNames[len - 1 - i] || ''}
              </text>
            </g>
          );
        })}

        {/* Red highlight box on key digit */}
        <rect
          x={20 + keyIdx * cellW - 4} y={34} width={cellW + 2} height={68} rx={10}
          fill="none" stroke="#ef4444" strokeWidth={3} strokeDasharray="6 3"
        />
        <text x={20 + keyIdx * cellW + (cellW - 6) / 2} y={28} textAnchor="middle" fontSize={12} fill="#ef4444" fontWeight={600}>
          关键决定位
        </text>

        {/* Arrow and rule */}
        <g transform={`translate(${svgW / 2 - 60}, 145)`}>
          <rect x={-10} y={-8} width={200} height={36} rx={8} fill={isRoundUp ? '#fef2f2' : '#f0fdf4'} stroke={isRoundUp ? '#fca5a5' : '#86efac'} strokeWidth={1.5} />
          <text x={90} y={16} textAnchor="middle" fontSize={15} fontWeight={700} fill={isRoundUp ? '#dc2626' : '#16a34a'}>
            {tailDigit >= 5 ? '≥ 5 → 进 1（五入）↑' : '< 5 → 舍去（四舍）↓'}
          </text>
        </g>

        {/* Result line */}
        <text x={svgW / 2} y={200} textAnchor="middle" fontSize={18} fontWeight={700}>
          <tspan fill="#1e3a8a">{effectiveNum.toLocaleString()}</tspan>
          <tspan fill="#f59e0b">{'  '}{symbol}{'  '}</tspan>
          <tspan fill="#059669">{roundedWan}万（{roundedNum.toLocaleString()}）</tspan>
        </text>
      </svg>

      {/* Conclusion card */}
      <div style={{
        marginTop: 12, padding: '14px 18px', borderRadius: 12,
        background: isRoundUp ? '#fef2f2' : '#f0fdf4',
        border: `2px solid ${isRoundUp ? '#fca5a5' : '#86efac'}`,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
          <CheckCircle size={18} color={isRoundUp ? '#dc2626' : '#16a34a'} />
          <span style={{ fontWeight: 700, fontSize: 15, color: isRoundUp ? '#991b1b' : '#166534' }}>
            {isRoundUp ? '五入' : '四舍'}规则
          </span>
        </div>
        <p style={{ margin: 0, fontSize: 14, color: '#374151', lineHeight: 1.6 }}>
          千位数字为 <strong>{tailDigit}</strong>，{isRoundUp ? '≥ 5，向前一位进 1' : '< 5，直接舍去'}。
          {symbol === '≈' ? ' 结果用"≈"表示近似值。' : ' 结果恰好等于原数，用"="。'}
        </p>
      </div>
    </div>
  );
}