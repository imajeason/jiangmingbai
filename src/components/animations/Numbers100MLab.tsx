'use client';

import React, { useState } from 'react';
import { Sparkles, Minus, Plus } from 'lucide-react';
import styles from '@/styles/animations.module.css';

const PRESETS = [30400000, 50080200, 21893095];
const DIGIT_NAMES = ['个', '十', '百', '千', '万', '十万', '百万', '千万'];

function numberToChinese(num: number): string {
  if (num === 0) return '零';
  const digits = '零一二三四五六七八九'.split('');
  const lower = num % 10000;
  const upper = Math.floor(num / 10000);

  function readSection(n: number): string {
    if (n === 0) return '';
    let result = '';
    let zeroCount = 0;
    for (let i = 3; i >= 0; i--) {
      const d = Math.floor(n / Math.pow(10, i)) % 10;
      if (d === 0) {
        if (result.length > 0) zeroCount++;
      } else {
        if (zeroCount > 0) { result += '零'; zeroCount = 0; }
        result += digits[d] + DIGIT_NAMES[i];
      }
    }
    return result;
  }

  let res = '';
  if (upper > 0) {
    res = readSection(upper) + '万';
    if (lower > 0 && lower < 1000) res += '零';
  }
  if (lower > 0) res += readSection(lower);
  return res || '零';
}

function getZeroInfo(num: number): { mustRead: boolean[]; notRead: boolean[] } {
  const s = num.toString().padStart(8, '0');
  const mustRead: boolean[] = [];
  const notRead: boolean[] = [];
  let prevNonZero = false;
  for (let i = 0; i < 8; i++) {
    if (s[i] === '0') {
      if (!prevNonZero) { mustRead.push(false); notRead.push(true); }
      else { mustRead.push(true); notRead.push(false); }
    } else {
      prevNonZero = true;
      mustRead.push(false);
      notRead.push(false);
    }
  }
  return { mustRead, notRead };
}

export default function Numbers100MLab() {
  const [num, setNum] = useState(30400000);
  const clampedNum = Math.max(0, Math.min(99999999, num));
  const chineseReading = numberToChinese(clampedNum);
  const { mustRead, notRead } = getZeroInfo(clampedNum);

  const handlePreset = (v: number) => setNum(v);
  const adjust = (delta: number) => setNum((prev) => Math.max(0, Math.min(99999999, prev + delta)));

  const cellW = 62;
  const startX = 50;
  const rowY = 80;
  const cellH = 70;

  return (
    <div className={styles.labContainer} style={{ padding: 16, maxWidth: 640, margin: '0 auto' }}>
      <div className={styles.labToolbar} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <Sparkles size={18} color="#2563eb" />
        <span style={{ fontWeight: 700, fontSize: 16, color: '#1e3a8a' }}>亿以内数分级读数器</span>
      </div>

      {/* Preset buttons */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 12, flexWrap: 'wrap' }}>
        {PRESETS.map((p, i) => (
          <button
            key={i}
            onClick={() => handlePreset(p)}
            style={{
              padding: '6px 14px', borderRadius: 8, border: clampedNum === p ? '2px solid #2563eb' : '1px solid #cbd5e1',
              background: clampedNum === p ? '#dbeafe' : '#f8fafc', cursor: 'pointer', fontSize: 14, fontWeight: 600, color: '#1e40af'
            }}
          >
            {p.toLocaleString()}
          </button>
        ))}
      </div>

      {/* +/- controls */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
        <button onClick={() => adjust(-1)} style={{ padding: '4px 10px', borderRadius: 6, border: '1px solid #94a3b8', cursor: 'pointer', background: '#f1f5f9' }}>
          <Minus size={16} />
        </button>
        <span style={{ fontSize: 22, fontWeight: 700, color: '#0f172a', fontVariantNumeric: 'tabular-nums' }}>{clampedNum.toLocaleString()}</span>
        <button onClick={() => adjust(1)} style={{ padding: '4px 10px', borderRadius: 6, border: '1px solid #94a3b8', cursor: 'pointer', background: '#f1f5f9' }}>
          <Plus size={16} />
        </button>
      </div>

      {/* SVG digit table */}
      <svg viewBox="0 0 580 230" width="100%" style={{ maxHeight: 270, display: 'block', margin: '0 auto' }}>
        {/* Background card */}
        <rect x="30" y="30" width={cellW * 8 + 40} height={cellH + 60} rx="12" fill="#f0f9ff" stroke="#bae6fd" strokeWidth="2" />

        {/* Red divider line between 万级 and 个级 */}
        <line x1={startX + cellW * 4} y1={rowY - 30} x2={startX + cellW * 4} y2={rowY + cellH + 20} stroke="#dc2626" strokeWidth="2.5" strokeDasharray="6 3" />

        {/* Labels for levels */}
        <text x={startX + cellW * 2} y={rowY - 14} textAnchor="middle" fontSize="14" fontWeight="700" fill="#dc2626">万级</text>
        <text x={startX + cellW * 6} y={rowY - 14} textAnchor="middle" fontSize="14" fontWeight="700" fill="#2563eb">个级</text>

        {/* Digit cells */}
        {Array.from({ length: 8 }).map((_, i) => {
          const digit = clampedNum.toString().padStart(8, '0')[i];
          const x = startX + i * cellW;
          const isZero = digit === '0';
          const mustReadThis = isZero && mustRead[i];
          const notReadThis = isZero && notRead[i];

          let bgColor = '#ffffff';
          if (mustReadThis) bgColor = '#fef3c7';
          if (notReadThis) bgColor = '#e2e8f0';

          return (
            <g key={i}>
              <rect x={x} y={rowY} width={cellW - 4} height={cellH} rx="6" fill={bgColor} stroke="#94a3b8" strokeWidth="1" />
              <text x={x + (cellW - 4) / 2} y={rowY + 30} textAnchor="middle" fontSize="26" fontWeight="700" fill="#0f172a">
                {digit}
              </text>
              <text x={x + (cellW - 4) / 2} y={rowY + 55} textAnchor="middle" fontSize="11" fill="#64748b">
                {DIGIT_NAMES[7 - i]}
              </text>
            </g>
          );
        })}

        {/* Legend */}
        <rect x="50" y="195" width="14" height="14" rx="3" fill="#fef3c7" stroke="#f59e0b" strokeWidth="1" />
        <text x="70" y="206" fontSize="12" fill="#92400e">要读（连续0只读一个"零"）</text>
        <rect x="300" y="195" width="14" height="14" rx="3" fill="#e2e8f0" stroke="#64748b" strokeWidth="1" />
        <text x="320" y="206" fontSize="12" fill="#475569">末尾0不读</text>
      </svg>

      {/* Reading result */}
      <div style={{ marginTop: 16, padding: '14px 18px', borderRadius: 10, background: '#ecfdf5', border: '2px solid #6ee7b7' }}>
        <span style={{ fontSize: 13, color: '#065f46', fontWeight: 600 }}>正确读法：</span>
        <span style={{ fontSize: 20, fontWeight: 700, color: '#047857', marginLeft: 8 }}>{chineseReading}</span>
      </div>

      {/* Tip card */}
      <div style={{ marginTop: 12, padding: '12px 16px', borderRadius: 8, background: '#fefce8', border: '1px solid #fde047', fontSize: 13, color: '#854d0e', lineHeight: 1.7 }}>
        <strong>📖 读数规则：</strong><br />
        ① 从高位读起，先读万级再加"万"字，再读个级。<br />
        ② 每级末尾的0不读；其他数位有一个0或连续几个0都只读一个"零"。
      </div>
    </div>
  );
}