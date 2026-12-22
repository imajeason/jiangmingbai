'use client';

import React, { useState } from 'react';
import { Sparkles, AlertTriangle } from 'lucide-react';
import styles from '@/styles/animations.module.css';

type FamilyKey = 'add' | 'sub' | 'mul' | 'div';
type SlotKey = 0 | 1 | 2;

interface FamilyConfig {
  label: string;
  topLabel: string;
  leftLabel: string;
  rightLabel: string;
  topColor: string;
  bottomColor: string;
  formula: (hidden: SlotKey) => string;
  example: (hidden: SlotKey) => string;
}

const FAMILIES: Record<FamilyKey, FamilyConfig> = {
  add: {
    label: '加法家族',
    topLabel: '和',
    leftLabel: '加数A',
    rightLabel: '加数B',
    topColor: '#2563eb',
    bottomColor: '#16a34a',
    formula: (h) => {
      if (h === 0) return '和 = 加数A + 加数B';
      if (h === 1) return '加数A = 和 − 另一个加数B';
      return '加数B = 和 − 另一个加数A';
    },
    example: (h) => {
      if (h === 0) return '例：? = 3 + 5 → ? = 8';
      if (h === 1) return '例：? = 8 − 5 → ? = 3';
      return '例：? = 8 − 3 → ? = 5';
    },
  },
  sub: {
    label: '减法家族',
    topLabel: '被减数',
    leftLabel: '减数',
    rightLabel: '差',
    topColor: '#dc2626',
    bottomColor: '#ea580c',
    formula: (h) => {
      if (h === 0) return '被减数 = 减数 + 差';
      if (h === 1) return '减数 = 被减数 − 差';
      return '差 = 被减数 − 减数';
    },
    example: (h) => {
      if (h === 0) return '例：? = 3 + 5 → ? = 8';
      if (h === 1) return '例：? = 8 − 5 → ? = 3';
      return '例：? = 8 − 3 → ? = 5';
    },
  },
  mul: {
    label: '乘法家族',
    topLabel: '积',
    leftLabel: '因数A',
    rightLabel: '因数B',
    topColor: '#7c3aed',
    bottomColor: '#0891b2',
    formula: (h) => {
      if (h === 0) return '积 = 因数A × 因数B';
      if (h === 1) return '因数A = 积 ÷ 另一个因数B';
      return '因数B = 积 ÷ 另一个因数A';
    },
    example: (h) => {
      if (h === 0) return '例：? = 4 × 6 → ? = 24';
      if (h === 1) return '例：? = 24 ÷ 6 → ? = 4';
      return '例：? = 24 ÷ 4 → ? = 6';
    },
  },
  div: {
    label: '除法家族',
    topLabel: '被除数',
    leftLabel: '除数',
    rightLabel: '商',
    topColor: '#be123c',
    bottomColor: '#ca8a04',
    formula: (h) => {
      if (h === 0) return '被除数 = 除数 × 商';
      if (h === 1) return '除数 = 被除数 ÷ 商';
      return '商 = 被除数 ÷ 除数';
    },
    example: (h) => {
      if (h === 0) return '例：? = 6 × 4 → ? = 24';
      if (h === 1) return '例：? = 24 ÷ 4 → ? = 6';
      return '例：? = 24 ÷ 6 → ? = 4';
    },
  },
};

const TAB_KEYS: FamilyKey[] = ['add', 'sub', 'mul', 'div'];

export default function FourOpsRelationsLab() {
  const [family, setFamily] = useState<FamilyKey>('add');
  const [hiddenSlot, setHiddenSlot] = useState<SlotKey | null>(1);

  const cfg = FAMILIES[family];

  // Triangle positions (SVG coords)
  const topX = 200, topY = 50;
  const leftX = 80, leftY = 230;
  const rightX = 320, rightY = 230;

  const slots: { x: number; y: number; label: string; color: string }[] = [
    { x: topX, y: topY, label: cfg.topLabel, color: cfg.topColor },
    { x: leftX, y: leftY, label: cfg.leftLabel, color: cfg.bottomColor },
    { x: rightX, y: rightY, label: cfg.rightLabel, color: cfg.bottomColor },
  ];

  const handleSlotClick = (idx: SlotKey) => {
    setHiddenSlot(prev => (prev === idx ? null : idx));
  };

  return (
    <div className={styles.labContainer} style={{ maxWidth: 520, margin: '0 auto', padding: 16 }}>
      {/* Toolbar */}
      <div className={styles.labToolbar} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <Sparkles size={18} color="#2563eb" />
        <span style={{ fontWeight: 700, fontSize: 16, color: '#1e3a8a' }}>四则运算互逆三角实验室</span>
      </div>

      {/* Family Tabs */}
      <div style={{ display: 'flex', gap: 6, marginBottom: 14, flexWrap: 'wrap' }}>
        {TAB_KEYS.map(key => (
          <button
            key={key}
            onClick={() => { setFamily(key); setHiddenSlot(null); }}
            className={styles.labBadge}
            style={{
              padding: '6px 14px',
              borderRadius: 8,
              border: family === key ? '2px solid #2563eb' : '2px solid #cbd5e1',
              background: family === key ? '#dbeafe' : '#f8fafc',
              color: family === key ? '#1d4ed8' : '#475569',
              fontWeight: 600,
              fontSize: 14,
              cursor: 'pointer',
            }}
          >
            {FAMILIES[key].label}
          </button>
        ))}
      </div>

      {/* SVG Triangle */}
      <svg
        viewBox="0 0 400 320"
        width="100%"
        style={{ maxHeight: 340, display: 'block', margin: '0 auto' }}
      >
        {/* Triangle edges */}
        <polygon
          points={`${topX},${topY} ${leftX},${leftY} ${rightX},${rightY}`}
          fill="none"
          stroke="#94a3b8"
          strokeWidth={2.5}
          strokeLinejoin="round"
        />

        {/* Operator symbols on edges */}
        <text x={130} y={130} fontSize={22} fontWeight={700} fill="#64748b" textAnchor="middle">
          {family === 'add' ? '+' : family === 'sub' ? '−' : family === 'mul' ? '×' : '÷'}
        </text>

        {/* Slot circles */}
        {slots.map((slot, i) => {
          const isHidden = hiddenSlot === i;
          return (
            <g key={i} onClick={() => handleSlotClick(i as SlotKey)} style={{ cursor: 'pointer' }}>
              <circle
                cx={slot.x}
                cy={slot.y}
                r={38}
                fill={isHidden ? '#fef3c7' : '#ffffff'}
                stroke={isHidden ? '#f59e0b' : slot.color}
                strokeWidth={3}
              />
              {/* Label above circle */}
              <text
                x={slot.x}
                y={slot.y - 48}
                fontSize={13}
                fontWeight={600}
                fill={slot.color}
                textAnchor="middle"
              >
                {slot.label}
              </text>
              {/* Content inside circle */}
              <text
                x={slot.x}
                y={slot.y + 7}
                fontSize={26}
                fontWeight={800}
                fill={isHidden ? '#d97706' : slot.color}
                textAnchor="middle"
              >
                {isHidden ? '?' : '✓'}
              </text>
            </g>
          );
        })}

        {/* Hint text */}
        <text x={200} y={300} fontSize={12} fill="#64748b" textAnchor="middle">
          👆 点击任意位置隐藏数字，查看逆运算公式
        </text>
      </svg>

      {/* Formula Card */}
      {hiddenSlot !== null && (
        <div
          style={{
            marginTop: 12,
            padding: '14px 18px',
            borderRadius: 12,
            background: '#eff6ff',
            border: '2px solid #93c5fd',
          }}
        >
          <div style={{ fontWeight: 700, fontSize: 15, color: '#1e40af', marginBottom: 6 }}>
            🔍 逆运算公式：
          </div>
          <div style={{ fontSize: 16, color: '#1e3a8a', fontWeight: 600, marginBottom: 4 }}>
            {cfg.formula(hiddenSlot)}
          </div>
          <div style={{ fontSize: 14, color: '#3b82f6' }}>
            {cfg.example(hiddenSlot)}
          </div>
        </div>
      )}

      {/* Zero Rule Reminder */}
      <div
        style={{
          marginTop: 14,
          padding: '10px 16px',
          borderRadius: 10,
          background: '#fef2f2',
          border: '2px solid #fca5a5',
          display: 'flex',
          alignItems: 'center',
          gap: 8,
        }}
      >
        <AlertTriangle size={18} color="#dc2626" />
        <span style={{ fontSize: 14, fontWeight: 700, color: '#991b1b' }}>
          ⚠️ 特殊规则：0 不能作除数！任何数 ÷ 0 没有意义。
        </span>
      </div>
    </div>
  );
}