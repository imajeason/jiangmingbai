'use client';

import React, { useState } from 'react';
import { Sparkles, ArrowDown, ArrowUp, Eye } from 'lucide-react';
import styles from '@/styles/animations.module.css';

interface Preset {
  value: string;
  digits: number[]; // 小数部分各位数字
  integerPart: string;
}

const PRESETS: Preset[] = [
  { value: '0.984', digits: [9, 8, 4], integerPart: '0' },
  { value: '3.456', digits: [4, 5, 6], integerPart: '3' },
  { value: '2.495', digits: [4, 9, 5], integerPart: '2' },
];

const KEEP_OPTIONS = [
  { label: '保留整数', keep: 0 },
  { label: '保留一位小数', keep: 1 },
  { label: '保留两位小数', keep: 2 },
];

export default function DecimalRoundingLab() {
  const [presetIdx, setPresetIdx] = useState(0);
  const [keepCount, setKeepCount] = useState(1);

  const preset = PRESETS[presetIdx];
  const { digits, integerPart } = preset;

  // 决定位：保留 keepCount 位小数，则看第 keepCount+1 位
  const decideDigitIdx = keepCount; // 0-indexed in digits array
  const decideDigit = decideDigitIdx < digits.length ? digits[decideDigitIdx] : 0;
  const shouldRoundUp = decideDigit >= 5;

  // 计算结果
  function computeResult(): string {
    const keptDigits = digits.slice(0, keepCount);
    if (shouldRoundUp) {
      // 进位：对保留部分最后一位 +1，处理连续进位
      let carry = true;
      for (let i = keptDigits.length - 1; i >= 0 && carry; i--) {
        keptDigits[i] += 1;
        if (keptDigits[i] >= 10) {
          keptDigits[i] = 0;
          // carry to integer part
          if (i === 0 && keptDigits.length === 1) {
            // integer part +1
          }
        } else {
          carry = false;
        }
      }
      if (carry) {
        // need to increment integer part
        const newInt = parseInt(integerPart) + 1;
        return keepCount > 0 ? newInt.toString() + '.' + keptDigits.map(String).join('') : newInt.toString();
      }
    }
    let result = integerPart;
    if (keepCount > 0) {
      result += '.' + keptDigits.map(String).join('');
    }
    return result;
  }

  const resultStr = computeResult();
  // 检查末尾是否有0需要强调
  const hasTrailingZero = keepCount > 0 && resultStr.includes('.') && resultStr.split('.')[1]?.endsWith('0');

  const digitColors = digits.map((_, i) => {
    if (i < keepCount) return '#2563eb'; // 保留位 - 蓝色
    if (i === decideDigitIdx) return '#dc2626'; // 决定位 - 红色
    return '#9ca3af'; // 舍去位 - 灰色
  });

  return (
    <div className={styles.labContainer} style={{ padding: 16, maxWidth: 520, margin: '0 auto' }}>
      {/* 工具栏 */}
      <div className={styles.labToolbar} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <Sparkles size={18} color="#2563eb" />
        <span style={{ fontWeight: 700, fontSize: 16, color: '#1e3a8a' }}>小数四舍五入显微镜</span>
      </div>

      {/* 预设选择 */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 12, flexWrap: 'wrap' }}>
        {PRESETS.map((p, i) => (
          <button
            key={i}
            onClick={() => setPresetIdx(i)}
            style={{
              padding: '6px 14px',
              borderRadius: 8,
              border: presetIdx === i ? '2px solid #2563eb' : '1px solid #d1d5db',
              background: presetIdx === i ? '#dbeafe' : '#fff',
              fontWeight: presetIdx === i ? 700 : 400,
              cursor: 'pointer',
              fontSize: 14,
            }}
          >
            {p.value}
          </button>
        ))}
      </div>

      {/* 保留位数切换 */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 16, flexWrap: 'wrap' }}>
        {KEEP_OPTIONS.map((opt) => (
          <button
            key={opt.keep}
            onClick={() => setKeepCount(opt.keep)}
            style={{
              padding: '5px 12px',
              borderRadius: 6,
              border: keepCount === opt.keep ? '2px solid #059669' : '1px solid #d1d5db',
              background: keepCount === opt.keep ? '#d1fae5' : '#fff',
              fontWeight: keepCount === opt.keep ? 700 : 400,
              cursor: 'pointer',
              fontSize: 13,
            }}
          >
            {opt.label}
          </button>
        ))}
      </div>

      {/* SVG 可视化 */}
      <svg viewBox="0 0 444 188" width="100%" style={{ maxHeight: 210, display: 'block', margin: '0 auto' }}>
        {/* 背景 */}
        <rect x="0" y="0" width="444" height="188" rx="12" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="1.5" />

        {/* 标题 */}
        <text x="222" y="22" textAnchor="middle" fontSize="13" fill="#64748b" fontWeight="600">
          {preset.value} → 保留{keepCount === 0 ? '整数' : keepCount + '位小数'}
        </text>

        {/* 整数部分 */}
        <rect x={52} y={56} width={44} height={50} rx="8" fill="#eff6ff" stroke="#2563eb" strokeWidth="2" />
        <text x={74} y={88} textAnchor="middle" fontSize="28" fontWeight="700" fill="#1e3a8a">
          {integerPart}
        </text>

        {/* 小数点 */}
        <text x={106} y={91} textAnchor="middle" fontSize="32" fontWeight="700" fill="#1e293b">.</text>

        {/* 小数各位数字 */}
        {digits.map((d, i) => {
          const xPos = 122 + i * 60;
          const isDecide = i === decideDigitIdx;
          const isKept = i < keepCount;
          return (
            <g key={i}>
              {/* 高亮框 */}
              <rect
                x={xPos}
                y={56}
                width={44}
                height={50}
                rx="8"
                fill={isDecide ? '#fef2f2' : isKept ? '#eff6ff' : '#f9fafb'}
                stroke={digitColors[i]}
                strokeWidth={isDecide ? 3 : 1.5}
              />
              {/* 数字 */}
              <text x={xPos + 22} y={88} textAnchor="middle" fontSize="28" fontWeight="700" fill={digitColors[i]}>
                {d}
              </text>
              {/* 位标签 */}
              <text x={xPos + 22} y={122} textAnchor="middle" fontSize="11" fill="#6b7280">
                {['十分位', '百分位', '千分位'][i] || ''}
              </text>
            </g>
          );
        })}

        {/* 决定位箭头与标注 */}
        {decideDigitIdx < digits.length && (
          <g>
            {/* 决定位徽章（位于数字框上方，绝不遮挡数字） */}
            <rect
              x={122 + decideDigitIdx * 60 - 6}
              y={32}
              width={56}
              height={18}
              rx="4"
              fill="#dc2626"
            />
            <text x={122 + decideDigitIdx * 60 + 22} y={45} textAnchor="middle" fontSize="10" fill="#fff" fontWeight="700">
              👁 决定位
            </text>

            {/* 箭头和判断 */}
            {shouldRoundUp ? (
              <g>
                <ArrowUp size={16} x={122 + decideDigitIdx * 60 + 14} y={132} width={16} height={16} color="#dc2626" />
                <text x={122 + decideDigitIdx * 60 + 22} y={164} textAnchor="middle" fontSize="13" fill="#dc2626" fontWeight="700">
                  {decideDigit} ≥ 5 → 进1！
                </text>
              </g>
            ) : (
              <g>
                <ArrowDown size={16} x={122 + decideDigitIdx * 60 + 14} y={132} width={16} height={16} color="#059669" />
                <text x={122 + decideDigitIdx * 60 + 22} y={164} textAnchor="middle" fontSize="13" fill="#059669" fontWeight="700">
                  {decideDigit} &lt; 5 → 舍去！
                </text>
              </g>
            )}
          </g>
        )}

        {/* 结果 */}
        <text x={324} y={88} textAnchor="middle" fontSize="18" fontWeight="700" fill="#6b7280">≈</text>
        <rect x={342} y={58} width={78} height={46} rx="8" fill="#ecfdf5" stroke="#059669" strokeWidth="2" />
        <text x={381} y={88} textAnchor="middle" fontSize="20" fontWeight="700" fill="#065f46">
          {resultStr}
        </text>
      </svg>

      {/* 末尾零提示徽章 */}
      {hasTrailingZero && (
        <div style={{
          marginTop: 12,
          padding: '8px 16px',
          background: '#fef3c7',
          border: '2px solid #f59e0b',
          borderRadius: 8,
          display: 'flex',
          alignItems: 'center',
          gap: 8,
        }}>
          <Eye size={16} color="#d97706" />
          <span style={{ fontWeight: 700, fontSize: 14, color: '#92400e' }}>
            ⚠️ 末尾 0 必须保留！{resultStr} 中的 0 不能省略，它表示精确度。
          </span>
        </div>
      )}

      {/* 底部结论卡片 */}
      <div style={{
        marginTop: 14,
        padding: '12px 16px',
        background: '#f0fdf4',
        borderRadius: 10,
        border: '1px solid #bbf7d0',
      }}>
        <p style={{ margin: 0, fontSize: 13, color: '#166534', lineHeight: 1.6 }}>
          <strong>📝 算理：</strong>
          {preset.value} 保留{keepCount === 0 ? '整数' : keepCount + '位小数'}，看第{keepCount + 1}位（{'十分位、百分位、千分位'.split('、')[decideDigitIdx] || ''}）上的数字是 <span style={{ color: '#dc2626', fontWeight: 700 }}>{decideDigit}</span>，
          {shouldRoundUp ? ' ≥ 5，向前一位进 1。' : ' < 5，直接舍去后面的数。'}
          所以 {preset.value} ≈ <strong>{resultStr}</strong>
        </p>
      </div>
    </div>
  );
}