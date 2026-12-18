'use client';

import React, { useState, useEffect } from 'react';
import { Sparkles, RotateCcw, HelpCircle } from 'lucide-react';
import styles from '@/styles/animations.module.css';

/* ── 类型与常量 ─────────────────────────────────────── */

interface PresetItem {
  value: number;
  label: string;
}

const PRESETS: PresetItem[] = [
  { value: 0.35, label: '0.35' },
  { value: 2.4, label: '2.4' },
  { value: 18.5, label: '18.5' },
  { value: 0.06, label: '0.06' },
];

interface ShiftBtn {
  shift: number;
  op: string;
  result: number;
  color: string;
}

const SHIFT_BTNS: ShiftBtn[] = [
  { shift: -3, op: '÷1000', result: 1000, color: '#dc2626' },
  { shift: -2, op: '÷100', result: 100, color: '#ea580c' },
  { shift: -1, op: '÷10', result: 10, color: '#d97706' },
  { shift: 0, op: '原数', result: 1, color: '#2563eb' },
  { shift: 1, op: '×10', result: 10, color: '#059669' },
  { shift: 2, op: '×100', result: 100, color: '#0d9488' },
  { shift: 3, op: '×1000', result: 1000, color: '#7c3aed' },
];

const DIGIT_SLOTS = [
  { name: '千位', place: 1000 },
  { name: '百位', place: 100 },
  { name: '十位', place: 10 },
  { name: '个位', place: 1 },
  { name: '十分位', place: 0.1 },
  { name: '百分位', place: 0.01 },
  { name: '千分位', place: 0.001 },
];

const SLOT_X = (i: number): number => 82 + i * 76;
const SLOT_W = 68;
const SLOT_Y = 148;
const SLOT_H = 56;

/* ── 工具函数 ─────────────────────────────────────── */

function formatNum(n: number): string {
  if (Number.isInteger(n)) return String(n);
  const s = n.toFixed(10).replace(/0+$/, '').replace(/\.$/, '');
  return s;
}

/* ── 主组件 ─────────────────────────────────────── */

export default function DecimalPointShiftLab() {
  const [presetIdx, setPresetIdx] = useState<number>(0);
  const [shiftAmt, setShiftAmt] = useState<number>(0);
  const [isAnimating, setIsAnimating] = useState<boolean>(false);
  const [showHelp, setShowHelp] = useState<boolean>(false);

  const baseValue: number = PRESETS[presetIdx].value;
  const currentValue: number = Math.round(baseValue * Math.pow(10, shiftAmt) * 1e6) / 1e6;
  const formattedParts = formatNum(currentValue).split('.');
  const intPart = formattedParts[0] || '0';
  const fracPart = formattedParts[1] || '';
  const activeBtn: ShiftBtn | undefined = SHIFT_BTNS.find((b) => b.shift === shiftAmt);

  /* 动画触发 */
  useEffect(() => {
    if (shiftAmt !== 0) {
      setIsAnimating(true);
      const t = setTimeout(() => setIsAnimating(false), 1200);
      return () => clearTimeout(t);
    }
    return undefined;
  }, [shiftAmt]);

  /* 切换预设时重置 */
  const handlePreset = (idx: number): void => {
    setPresetIdx(idx);
    setShiftAmt(0);
    setIsAnimating(false);
  };

  const handleReset = (): void => {
    setShiftAmt(0);
    setIsAnimating(false);
  };

  /* 计算每个数位格应显示的字符 */
  const getSlotContent = (slotIdx: number): string | null => {
    if (slotIdx < 4) {
      if (intPart.length > 4) {
        if (slotIdx === 0) return intPart.slice(0, intPart.length - 3);
        return intPart[intPart.length - 4 + slotIdx];
      }
      const posFromLeft = slotIdx - (4 - intPart.length);
      if (posFromLeft < 0) return null;
      return intPart[posFromLeft];
    }
    const fracIdx = slotIdx - 4;
    return fracIdx < fracPart.length ? fracPart[fracIdx] : null;
  };

  /* 小数点位置：个位右侧 */
  const dotX: number = SLOT_X(3) + SLOT_W + 2;

  /* 公式文字 */
  const getFormulaText = (): string => {
    if (activeBtn === undefined || shiftAmt === 0) return '';
    const sign = shiftAmt > 0 ? '×' : '÷';
    const absShift = Math.abs(shiftAmt);
    const divisor = Math.pow(10, absShift);
    return `${formatNum(baseValue)} ${sign} ${divisor} = ${formatNum(currentValue)}`;
  };

  const getExplanationText = (): string => {
    if (shiftAmt === 0) return '';
    const dir = shiftAmt > 0 ? '右' : '左';
    const absShift = Math.abs(shiftAmt);
    if (shiftAmt > 0) {
      return `小数点向${dir}移动 ${absShift} 位，扩大到原数的 ${Math.pow(10, absShift)} 倍`;
    }
    return `小数点向${dir}移动 ${absShift} 位，缩小到原数的 1/${Math.pow(10, absShift)}`;
  };

  /* ── SVG 渲染 ─────────────────────────────── */

  const renderDigitTable = (): React.ReactElement => {
    return (
      <g>
        {/* 数位表标题行 */}
        {DIGIT_SLOTS.map((slot, i) => (
          <g key={`hdr-${i}`}>
            <rect
              x={SLOT_X(i)}
              y={80}
              width={SLOT_W}
              height={26}
              rx={4}
              fill={i < 4 ? '#dbeafe' : '#fef3c7'}
              stroke={i < 4 ? '#93c5fd' : '#fcd34d'}
              strokeWidth={1.5}
            />
            <text
              x={SLOT_X(i) + SLOT_W / 2}
              y={98}
              textAnchor="middle"
              fontSize="13"
              fontWeight="800"
              fill={i < 4 ? '#1e40af' : '#92400e'}
            >
              {slot.name}
            </text>
          </g>
        ))}

        {/* 整数 / 小数分隔标注 */}
        <text x={SLOT_X(0) + SLOT_W * 2} y={72} textAnchor="middle" fontSize="11" fontWeight="700" fill="#3b82f6">
          整数部分
        </text>
        <line
          x1={SLOT_X(0)}
          y1={75}
          x2={SLOT_X(3) + SLOT_W}
          y2={75}
          stroke="#3b82f6"
          strokeWidth={1.5}
        />
        <text x={SLOT_X(4) + SLOT_W * 1.5} y={72} textAnchor="middle" fontSize="11" fontWeight="700" fill="#d97706">
          小数部分
        </text>
        <line
          x1={SLOT_X(4)}
          y1={75}
          x2={SLOT_X(6) + SLOT_W}
          y2={75}
          stroke="#d97706"
          strokeWidth={1.5}
        />

        {/* 数位格 */}
        {DIGIT_SLOTS.map((_, i) => {
          const content = getSlotContent(i);
          const isFilled = content !== null;
          return (
            <g key={`slot-${i}`}>
              <rect
                x={SLOT_X(i)}
                y={SLOT_Y}
                width={SLOT_W}
                height={SLOT_H}
                rx={6}
                fill={isFilled ? '#ffffff' : '#f8fafc'}
                stroke={isFilled ? (i < 4 ? '#3b82f6' : '#f59e0b') : '#cbd5e1'}
                strokeWidth={isFilled ? 2.5 : 1.5}
                strokeDasharray={isFilled ? 'none' : '5 3'}
              />
              {isFilled && (
                <text
                  x={SLOT_X(i) + SLOT_W / 2}
                  y={SLOT_Y + SLOT_H / 2 + 10}
                  textAnchor="middle"
                  fontSize="30"
                  fontWeight="900"
                  fill="#0f172a"
                  fontFamily="'Courier New', monospace"
                >
                  {content}
                </text>
              )}
              {!isFilled && (
                <text
                  x={SLOT_X(i) + SLOT_W / 2}
                  y={SLOT_Y + SLOT_H / 2 + 6}
                  textAnchor="middle"
                  fontSize="13"
                  fontWeight="700"
                  fill="#94a3b8"
                >
                  空
                </text>
              )}
            </g>
          );
        })}

        {/* 小数点隔断线 */}
        <line
          x1={SLOT_X(3) + SLOT_W + 2}
          y1={SLOT_Y - 4}
          x2={SLOT_X(3) + SLOT_W + 2}
          y2={SLOT_Y + SLOT_H + 4}
          stroke="#ef4444"
          strokeWidth={2}
          strokeDasharray="6 3"
        />

        {/* 红色小数点 */}
        <circle cx={dotX} cy={SLOT_Y + SLOT_H - 8} r={7} fill="#ef4444">
          {isAnimating && (
            <animate attributeName="r" values="7;10;7" dur="0.5s" repeatCount="2" />
          )}
        </circle>
        <text
          x={dotX}
          y={SLOT_Y + SLOT_H - 3}
          textAnchor="middle"
          fontSize="22"
          fontWeight="900"
          fill="#ffffff"
          fontFamily="'Courier New', monospace"
        >
          .
        </text>
      </g>
    );
  };

  const renderJumpArc = (): React.ReactElement | null => {
    if (!isAnimating || shiftAmt === 0) return null;

    const startX: number = dotX;
    const endX: number = dotX + shiftAmt * 76;
    const arcHeight: number = shiftAmt > 0 ? -45 : -55;
    const midX: number = (startX + endX) / 2;
    const ctrlY: number = SLOT_Y + arcHeight;

    return (
      <g>
        {/* 跳跃弧线 */}
        <path
          d={`M ${startX} ${SLOT_Y - 10} Q ${midX} ${ctrlY} ${endX} ${SLOT_Y - 10}`}
          fill="none"
          stroke={shiftAmt > 0 ? '#059669' : '#dc2626'}
          strokeWidth={3.5}
          strokeDasharray="8 4"
        >
          <animate attributeName="stroke-dashoffset" from="24" to="0" dur="0.6s" repeatCount="indefinite" />
        </path>

        {/* 箭头头部 */}
        <polygon
          points={
            shiftAmt > 0
              ? `${endX - 6},${SLOT_Y - 18} ${endX + 6},${SLOT_Y - 18} ${endX},${SLOT_Y - 6}`
              : `${endX - 6},${SLOT_Y - 18} ${endX + 6},${SLOT_Y - 18} ${endX},${SLOT_Y - 6}`
          }
          fill={shiftAmt > 0 ? '#059669' : '#dc2626'}
        />

        {/* 移动方向标注 */}
        <text
          x={midX}
          y={ctrlY - 4}
          textAnchor="middle"
          fontSize="15"
          fontWeight="900"
          fill={shiftAmt > 0 ? '#059669' : '#dc2626'}
        >
          {shiftAmt > 0 ? `→ 右移${Math.abs(shiftAmt)}位` : `← 左移${Math.abs(shiftAmt)}位`}
        </text>

        {/* 移动中的小数点 */}
        <circle cx={midX} cy={ctrlY + 14} r={8} fill="#ef4444" opacity="0.85">
          <animate attributeName="opacity" values="0.85;0.4;0.85" dur="0.6s" repeatCount="indefinite" />
        </circle>
      </g>
    );
  };

  const renderFormula = (): React.ReactElement => {
    if (shiftAmt === 0) {
      return (
        <g>
          <rect x={60} y={310} width={580} height={52} rx={10} fill="#f1f5f9" stroke="#cbd5e1" strokeWidth={1.5} />
          <text x={350} y={342} textAnchor="middle" fontSize="15" fontWeight="700" fill="#64748b">
            点击下方按钮，观察小数点移动后数字大小的变化！
          </text>
        </g>
      );
    }

    return (
      <g>
        <rect x={30} y={295} width={640} height={80} rx={12} fill="#ecfdf5" stroke="#22c55e" strokeWidth={2.5} />
        {/* 公式 */}
        <text
          x={350}
          y={326}
          textAnchor="middle"
          fontSize="24"
          fontWeight="900"
          fill="#15803d"
          fontFamily="'Courier New', monospace"
        >
          {getFormulaText()}
        </text>
        {/* 解释 */}
        <text x={350} y={356} textAnchor="middle" fontSize="14" fontWeight="700" fill="#166534">
          {getExplanationText()}
        </text>
      </g>
    );
  };

  /* ── JSX ─────────────────────────────── */

  return (
    <div className={styles.labContainer}>
      {/* 顶部工具栏 */}
      <div className={styles.labToolbar}>
        <div className={styles.labTitle}>
          <Sparkles size={18} color="#7c3aed" />
          <span>小数点移动实验室：探究小数大小变化规律</span>
          <span
            style={{
              fontSize: '0.72rem',
              fontWeight: 700,
              color: '#7c3aed',
              background: '#f3e8ff',
              padding: '3px 10px',
              borderRadius: 'var(--radius-full)',
            }}
          >
            四年级下册 · 小数点移动
          </span>
        </div>
        <div className={styles.labControls}>
          <button
            onClick={() => setShowHelp(!showHelp)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              padding: '5px 12px',
              fontSize: '0.78rem',
              fontWeight: 600,
              color: '#64748b',
              background: '#f1f5f9',
              border: '1px solid #e2e8f0',
              borderRadius: 'var(--radius-full)',
              cursor: 'pointer',
            }}
          >
            <HelpCircle size={14} />
            <span>知识点提示</span>
          </button>
        </div>
      </div>

      {/* 知识提示 */}
      {showHelp && (
        <div
          style={{
            margin: '0 16px',
            padding: '12px 16px',
            background: '#fef3c7',
            border: '1.5px solid #fbbf24',
            borderRadius: '8px',
            fontSize: '0.82rem',
            fontWeight: 600,
            color: '#92400e',
            lineHeight: 1.7,
          }}
        >
          <strong>核心规律：</strong>小数点向右移动一位，小数就扩大到原数的 10 倍；向右移动两位，扩大到 100 倍……向左移动则缩小。小数点位置移动引起小数大小的变化，这是小数的重要性质！
        </div>
      )}

      {/* 核心 SVG 实验工作台 */}
      <div className={styles.canvasWrapper} style={{ minHeight: '420px', padding: '16px' }}>
        <svg viewBox="0 0 700 390" width="100%" height="390" style={{ maxWidth: '700px' }}>
          {/* 标题 */}
          <text x={350} y={28} textAnchor="middle" fontSize="26" fontWeight="900" fill="#0f172a" fontFamily="'Courier New', monospace">
            {formatNum(currentValue)}
          </text>
          <text x={350} y={52} textAnchor="middle" fontSize="13" fontWeight="700" fill="#64748b">
            {`基准数：${formatNum(baseValue)}`}
            {shiftAmt !== 0 && ` → 当前值：${formatNum(currentValue)}`}
          </text>

          {/* 数位表 */}
          {renderDigitTable()}

          {/* 跳跃弧线动画 */}
          {renderJumpArc()}

          {/* 公式与解释 */}
          {renderFormula()}
        </svg>
      </div>

      {/* 底部控制台 */}
      <div className={styles.sliderPanel}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', width: '100%' }}>
          {/* 预设数字选择器 */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '0.825rem', fontWeight: 600, color: '#64748b' }}>
              选择基准数字：
            </span>
            {PRESETS.map((p, idx) => (
              <button
                key={idx}
                className={`${styles.controlBtn} ${presetIdx === idx ? styles.controlBtnActive : ''}`}
                onClick={() => handlePreset(idx)}
                style={{ fontSize: '0.82rem', fontFamily: "'Courier New', monospace" }}
              >
                {p.label}
              </button>
            ))}
          </div>

          {/* 移位控制器 */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              flexWrap: 'wrap',
              borderTop: '1px solid #f1f5f9',
              paddingTop: '10px',
            }}
          >
            <span style={{ fontSize: '0.825rem', fontWeight: 600, color: '#64748b', marginRight: '4px' }}>
              移位操作：
            </span>
            {SHIFT_BTNS.map((btn) => (
              <button
                key={btn.shift}
                className={`${styles.controlBtn} ${shiftAmt === btn.shift ? styles.controlBtnActive : ''}`}
                onClick={() => setShiftAmt(btn.shift)}
                style={{
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  color: shiftAmt === btn.shift ? '#ffffff' : btn.color,
                  background: shiftAmt === btn.shift ? btn.color : '#ffffff',
                  borderColor: btn.color,
                }}
              >
                {btn.op}
              </button>
            ))}

            <button
              className={styles.controlBtn}
              onClick={handleReset}
              style={{
                fontSize: '0.78rem',
                marginLeft: 'auto',
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
              }}
              title="重置"
            >
              <RotateCcw size={13} />
              <span>重置</span>
            </button>
          </div>

          {/* 规律总结 */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              flexWrap: 'wrap',
              borderTop: '1px solid #f1f5f9',
              paddingTop: '10px',
            }}
          >
            <span
              style={{
                fontSize: '0.76rem',
                fontWeight: 700,
                color: '#7c3aed',
                background: '#f3e8ff',
                padding: '4px 12px',
                borderRadius: 'var(--radius-full)',
              }}
            >
              规律：小数点右移 → 扩大（×10、×100…）；左移 → 缩小（÷10、÷100…）
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}