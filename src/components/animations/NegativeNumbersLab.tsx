'use client';

import React, { useState, useCallback } from 'react';
import { Sparkles, RotateCcw, HelpCircle } from 'lucide-react';
import styles from '@/styles/animations.module.css';

/* ──────────────── 类型定义 ──────────────── */

interface Preset {
  label: string;
  aVal: number;
  bVal: number;
  unit: string;
  mode: 'temp' | 'alt' | 'money';
  cityA: string;
  cityB: string;
}

/* ──────────────── 预设数据 ──────────────── */

const PRESETS: Preset[] = [
  { label: '哈尔滨 vs 北京', aVal: -15, bVal: -3, unit: '℃', mode: 'temp', cityA: '哈尔滨', cityB: '北京' },
  { label: '吐鲁番 vs 海平面', aVal: -154, bVal: 0, unit: 'm', mode: 'alt', cityA: '吐鲁番', cityB: '海平面' },
  { label: '收入 vs 支出', aVal: 500, bVal: -200, unit: '元', mode: 'money', cityA: '收入', cityB: '支出' },
];

/* ──────────────── 工具函数 ──────────────── */

function fmt(v: number): string {
  return v > 0 ? `+${v}` : `${v}`;
}

function clamp(v: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, v));
}

/* ──────────────── SVG 子组件：温度计 ──────────────── */

interface ThermoProps {
  aVal: number;
  bVal: number;
  cityA: string;
  cityB: string;
  unit: string;
}

function Thermometer({ aVal, bVal, cityA, cityB, unit }: ThermoProps) {
  const TOP = 50;
  const BOT = 310;
  const RANGE = 45; // -20 ~ +25
  const TMIN = -20;

  const yOf = (t: number): number =>
    TOP + ((TMIN + RANGE - t) / RANGE) * (BOT - TOP);

  const yA = clamp(yOf(aVal), TOP, BOT);
  const yB = clamp(yOf(bVal), TOP, BOT);
  const y0 = yOf(0);
  const yBot = yOf(TMIN);

  const ticks: number[] = [];
  for (let t = -20; t <= 25; t += 1) ticks.push(t);

  return (
    <g>
      {/* 标题 */}
      <text x="148" y="30" textAnchor="middle" fontSize="15" fontWeight="900" fill="#0f172a">
        🌡️ 温度计
      </text>

      {/* 玻璃管外壳 */}
      <rect x="126" y={TOP - 8} width="44" height={BOT - TOP + 50} rx="10" fill="#f0f9ff" stroke="#94a3b8" strokeWidth="2.5" />

      {/* 球泡 */}
      <circle cx="148" cy={BOT + 36} r="22" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="2.5" />

      {/* 水银柱 – 从 0℃ 到 A */}
      <rect
        x="137" y={Math.min(yA, y0)} width="22" height={Math.abs(yA - y0) || 1} rx="4"
        fill={aVal >= 0 ? '#ef4444' : '#3b82f6'} opacity="0.75"
      />
      {/* 水银柱 – 从 0℃ 到 B */}
      <rect
        x="137" y={Math.min(yB, y0)} width="22" height={Math.abs(yB - y0) || 1} rx="4"
        fill={bVal >= 0 ? '#ef4444' : '#3b82f6'} opacity="0.75"
      />

      {/* 球泡填色 */}
      <circle cx="148" cy={BOT + 36} r="18" fill="#ef4444" />

      {/* 刻度线 */}
      {ticks.map((t) => {
        const y = yOf(t);
        const major = t % 5 === 0;
        return (
          <g key={t}>
            <line
              x1={major ? 108 : 116} y1={y} x2="126" y2={y}
              stroke={t === 0 ? '#f59e0b' : '#64748b'} strokeWidth={t === 0 ? 2.5 : 1}
            />
            {major && (
              <text x="105" y={y + 4} textAnchor="end" fontSize="10" fontWeight={t === 0 ? 900 : 600} fill={t === 0 ? '#b45309' : '#64748b'}>
                {fmt(t)}
              </text>
            )}
          </g>
        );
      })}

      {/* 0℃ 高亮虚线 */}
      <line x1="96" y1={y0} x2="250" y2={y0} stroke="#f59e0b" strokeWidth="2" strokeDasharray="8 4" />
      <text x="253" y={y0 + 4} fontSize="11" fontWeight="900" fill="#b45309">
        0{unit}（零度分界）
      </text>

      {/* A 标记 */}
      <g>
        <polygon points={`172,${yA - 8} 186,${yA} 172,${yA + 8}`} fill="#3b82f6" />
        <rect x="188" y={yA - 14} width="72" height="28" rx="6" fill="#3b82f6" />
        <text x="224" y={yA + 4} textAnchor="middle" fontSize="12" fontWeight="900" fill="#fff">
          {cityA}
        </text>
        <text x="224" y={yA - 18} textAnchor="middle" fontSize="13" fontWeight="900" fill="#1d4ed8">
          {fmt(aVal)}{unit}
        </text>
      </g>

      {/* B 标记 */}
      <g>
        <polygon points={`172,${yB - 8} 186,${yB} 172,${yB + 8}`} fill="#f97316" />
        <rect x="188" y={yB - 14} width="72" height="28" rx="6" fill="#f97316" />
        <text x="224" y={yB + 4} textAnchor="middle" fontSize="12" fontWeight="900" fill="#fff">
          {cityB}
        </text>
        <text x="224" y={yB - 18} textAnchor="middle" fontSize="13" fontWeight="900" fill="#c2410c">
          {fmt(bVal)}{unit}
        </text>
      </g>

      {/* 冷暖提示 */}
      <text x="76" y={yOf(20)} textAnchor="middle" fontSize="10" fontWeight="700" fill="#ef4444">
        🔥暖
      </text>
      <text x="76" y={yOf(-15)} textAnchor="middle" fontSize="10" fontWeight="700" fill="#3b82f6">
        ❄️冷
      </text>
    </g>
  );
}

/* ──────────────── SVG 子组件：数轴 ──────────────── */

interface NumLineProps {
  aVal: number;
  bVal: number;
  cityA: string;
  cityB: string;
  unit: string;
}

function NumberLine({ aVal, bVal, cityA, cityB, unit }: NumLineProps) {
  const CX = 500;
  const CY = 180;
  const HW = 190; // half-width
  const RANGE = 40; // -20 ~ +20

  const xOf = (v: number): number => CX + (v / RANGE) * HW * 2;

  const xA = clamp(xOf(aVal), CX - HW, CX + HW);
  const xB = clamp(xOf(bVal), CX - HW, CX + HW);
  const x0 = xOf(0);

  const ticks: number[] = [];
  for (let v = -20; v <= 20; v += 1) ticks.push(v);

  return (
    <g>
      {/* 标题 */}
      <text x={CX} y="30" textAnchor="middle" fontSize="15" fontWeight="900" fill="#0f172a">
        📏 数轴对比
      </text>

      {/* 负半轴底色 */}
      <rect x={CX - HW} y={CY - 6} width={HW} height="12" rx="3" fill="#dbeafe" opacity="0.5" />
      {/* 正半轴底色 */}
      <rect x={x0} y={CY - 6} width={HW} height="12" rx="3" fill="#fee2e2" opacity="0.5" />

      {/* 数轴主线 */}
      <line x1={CX - HW - 10} y1={CY} x2={CX + HW + 10} y2={CY} stroke="#334155" strokeWidth="2.5" />
      {/* 箭头 */}
      <polygon points={`${CX + HW + 10},${CY} ${CX + HW + 2},${CY - 6} ${CX + HW + 2},${CY + 6}`} fill="#334155" />
      <polygon points={`${CX - HW - 10},${CY} ${CX - HW - 2},${CY - 6} ${CX - HW - 2},${CY + 6}`} fill="#334155" />

      {/* 刻度 */}
      {ticks.map((v) => {
        const x = xOf(v);
        const major = v % 5 === 0;
        return (
          <g key={v}>
            <line
              x1={x} y1={CY - (major ? 10 : 5)} x2={x} y2={CY + (major ? 10 : 5)}
              stroke={v === 0 ? '#f59e0b' : '#64748b'} strokeWidth={v === 0 ? 2.5 : 1}
            />
            {major && (
              <text x={x} y={CY + 24} textAnchor="middle" fontSize="10" fontWeight={v === 0 ? 900 : 600} fill={v === 0 ? '#b45309' : '#64748b'}>
                {fmt(v)}
              </text>
            )}
          </g>
        );
      })}

      {/* 0 原点标注 */}
      <line x1={x0} y1={CY - 30} x2={x0} y2={CY + 30} stroke="#f59e0b" strokeWidth="2" strokeDasharray="6 4" />
      <text x={x0} y={CY - 36} textAnchor="middle" fontSize="11" fontWeight="900" fill="#b45309">
        原点 0{unit}
      </text>

      {/* 方向标注 */}
      <text x={CX + HW - 30} y={CY - 20} textAnchor="middle" fontSize="10" fontWeight="700" fill="#ef4444">
        越来越大 →
      </text>
      <text x={CX - HW + 50} y={CY - 20} textAnchor="middle" fontSize="10" fontWeight="700" fill="#3b82f6">
        ← 越来越小
      </text>

      {/* A 标记 */}
      <g>
        <line x1={xA} y1={CY - 50} x2={xA} y2={CY + 50} stroke="#3b82f6" strokeWidth="2.5" strokeDasharray="5 3" />
        <circle cx={xA} cy={CY} r="8" fill="#3b82f6" stroke="#fff" strokeWidth="2" />
        <rect x={xA - 36} y={CY + 34} width="72" height="30" rx="6" fill="#3b82f6" />
        <text x={xA} y={CY + 50} textAnchor="middle" fontSize="11" fontWeight="900" fill="#fff">
          {cityA}
        </text>
        <text x={xA} y={CY - 56} textAnchor="middle" fontSize="13" fontWeight="900" fill="#1d4ed8">
          {fmt(aVal)}{unit}
        </text>
      </g>

      {/* B 标记 */}
      <g>
        <line x1={xB} y1={CY - 50} x2={xB} y2={CY + 50} stroke="#f97316" strokeWidth="2.5" strokeDasharray="5 3" />
        <circle cx={xB} cy={CY} r="8" fill="#f97316" stroke="#fff" strokeWidth="2" />
        <rect x={xB - 36} y={CY + 34} width="72" height="30" rx="6" fill="#f97316" />
        <text x={xB} y={CY + 50} textAnchor="middle" fontSize="11" fontWeight="900" fill="#fff">
          {cityB}
        </text>
        <text x={xB} y={CY - 56} textAnchor="middle" fontSize="13" fontWeight="900" fill="#c2410c">
          {fmt(bVal)}{unit}
        </text>
      </g>

      {/* 大小比较箭头 */}
      <line x1={Math.min(xA, xB) + 10} y1={CY + 80} x2={Math.max(xA, xB) - 10} y2={CY + 80} stroke="#64748b" strokeWidth="1.5" markerEnd="url(#nnArrow)" />
      <defs>
        <marker id="nnArrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
          <path d="M 0 0 L 8 4 L 0 8 Z" fill="#64748b" />
        </marker>
      </defs>
    </g>
  );
}

/* ──────────────── 主组件 ──────────────── */

export default function NegativeNumbersLab() {
  const [aVal, setAVal] = useState<number>(-15);
  const [bVal, setBVal] = useState<number>(-3);
  const [cityA, setCityA] = useState<string>('哈尔滨');
  const [cityB, setCityB] = useState<string>('北京');
  const [unit, setUnit] = useState<string>('℃');
  const [mode, setMode] = useState<'temp' | 'alt' | 'money'>('temp');
  const [showHint, setShowHint] = useState<boolean>(false);

  const applyPreset = useCallback((idx: number) => {
    const p = PRESETS[idx];
    if (p !== undefined) {
      setAVal(p.aVal);
      setBVal(p.bVal);
      setCityA(p.cityA);
      setCityB(p.cityB);
      setUnit(p.unit);
      setMode(p.mode);
    }
  }, []);

  const handleReset = useCallback(() => {
    applyPreset(0);
    setShowHint(false);
  }, [applyPreset]);

  /* 比较结论 */
  const comparison = (() => {
    if (aVal === bVal) return `${cityA} ${fmt(aVal)}${unit} ＝ ${cityB} ${fmt(bVal)}${unit}`;
    const smaller = aVal < bVal ? cityA : cityB;
    const larger = aVal < bVal ? cityB : cityA;
    const sVal = Math.min(aVal, bVal);
    const lVal = Math.max(aVal, bVal);
    return `${smaller}（${fmt(sVal)}${unit}）＜ ${larger}（${fmt(lVal)}${unit}）`;
  })();

  const insight = (() => {
    if (aVal === bVal) return '两个值相等！';
    if (aVal < 0 && bVal < 0) {
      return `负数比较：绝对值越大反而越小！|${Math.min(aVal, bVal)}| > |${Math.max(aVal, bVal)}|，所以 ${fmt(Math.min(aVal, bVal))}${unit} ＜ ${fmt(Math.max(aVal, bVal))}${unit}`;
    }
    if (aVal < 0 || bVal < 0) {
      return `负数永远小于正数和零！`;
    }
    return `正数比较：数值越大就越大。`;
  })();

  const activeIdx = PRESETS.findIndex(
    (p) => p.aVal === aVal && p.bVal === bVal,
  );

  return (
    <div className={styles.labContainer}>
      {/* ──── 顶部工具栏 ──── */}
      <div className={styles.labToolbar}>
        <div className={styles.labTitle}>
          <Sparkles size={18} color="#2563eb" />
          <span>负数实验室：温度计 + 数轴联动</span>
          <span style={{ fontSize: '0.72rem', background: '#dbeafe', color: '#1e40af', padding: '2px 8px', borderRadius: '9999px', fontWeight: 700 }}>
            六年级上册 · 认识负数
          </span>
        </div>
        <div className={styles.labControls}>
          <button
            onClick={() => setShowHint((v) => !v)}
            style={{
              display: 'flex', alignItems: 'center', gap: '4px',
              fontSize: '0.78rem', fontWeight: 700, color: '#b45309',
              background: '#fef3c7', padding: '4px 12px', borderRadius: '9999px',
              border: 'none', cursor: 'pointer',
            }}
          >
            <HelpCircle size={14} />
            {showHint ? '收起提示' : '核心知识点'}
          </button>
        </div>
      </div>

      {/* ──── 知识提示 ──── */}
      {showHint && (
        <div style={{
          margin: '0 16px 8px', padding: '12px 16px', borderRadius: '10px',
          background: '#fffbeb', border: '2px solid #f59e0b', fontSize: '0.85rem',
          fontWeight: 700, color: '#92400e', lineHeight: 1.6,
        }}>
          📌 <strong>负数的核心概念：</strong>
          <br />• 0 是正数和负数的分界点，既不是正数也不是负数。
          <br />• 在数轴上，<strong>越靠左的数越小</strong>；负数都在 0 的左边。
          <br />• 两个负数比较大小：<strong>绝对值越大，数值反而越小</strong>（例如 -15 ＜ -3）。
        </div>
      )}

      {/* ──── SVG 画布 ──── */}
      <div className={styles.canvasWrapper} style={{ minHeight: '420px', padding: '12px' }}>
        <svg viewBox="0 0 750 380" width="100%" height="380" style={{ maxWidth: '750px' }}>
          {/* 分隔线 */}
          <line x1="340" y1="10" x2="340" y2="370" stroke="#e2e8f0" strokeWidth="1.5" strokeDasharray="6 4" />

          {/* 左：温度计 */}
          <Thermometer aVal={aVal} bVal={bVal} cityA={cityA} cityB={cityB} unit={unit} />

          {/* 右：数轴 */}
          <NumberLine aVal={aVal} bVal={bVal} cityA={cityA} cityB={cityB} unit={unit} />

          {/* 底部结论 */}
          <g transform="translate(100, 320)">
            <rect x="0" y="0" width="550" height="48" rx="10" fill="#ecfdf5" stroke="#22c55e" strokeWidth="2" />
            <text x="275" y="20" textAnchor="middle" fontSize="15" fontWeight="900" fill="#15803d">
              {comparison}
            </text>
            <text x="275" y="38" textAnchor="middle" fontSize="11" fontWeight="700" fill="#166534">
              {insight}
            </text>
          </g>
        </svg>
      </div>

      {/* ──── 底部控制台 ──── */}
      <div className={styles.sliderPanel}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', width: '100%' }}>
          {/* 预设切换 */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '0.825rem', fontWeight: 600, color: '#64748b' }}>
              🎯 生活场景：
            </span>
            {PRESETS.map((p, idx) => (
              <button
                key={idx}
                className={`${styles.controlBtn} ${activeIdx === idx ? styles.controlBtnActive : ''}`}
                onClick={() => applyPreset(idx)}
                style={{ fontSize: '0.78rem' }}
              >
                {p.label}
              </button>
            ))}
          </div>

          {/* 滑块控制 */}
          <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap', borderTop: '1px solid #f1f5f9', paddingTop: '10px' }}>
            {/* A 滑块 */}
            <div className={styles.sliderGroup} style={{ flex: 1, minWidth: '200px' }}>
              <label className={styles.sliderLabel}>
                🔵 {cityA}（蓝色）
              </label>
              <input
                className={styles.sliderInput}
                type="range"
                min={-20}
                max={20}
                step={1}
                value={aVal}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setAVal(Number(e.target.value))}
                style={{ accentColor: '#3b82f6' }}
              />
              <span className={styles.sliderValue} style={{ color: '#1d4ed8', fontWeight: 900 }}>
                {fmt(aVal)}{unit}
              </span>
            </div>

            {/* B 滑块 */}
            <div className={styles.sliderGroup} style={{ flex: 1, minWidth: '200px' }}>
              <label className={styles.sliderLabel}>
                🟠 {cityB}（橙色）
              </label>
              <input
                className={styles.sliderInput}
                type="range"
                min={-20}
                max={20}
                step={1}
                value={bVal}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setBVal(Number(e.target.value))}
                style={{ accentColor: '#f97316' }}
              />
              <span className={styles.sliderValue} style={{ color: '#c2410c', fontWeight: 900 }}>
                {fmt(bVal)}{unit}
              </span>
            </div>
          </div>

          {/* 重置按钮 */}
          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <button
              className={styles.controlBtn}
              onClick={handleReset}
              style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.82rem' }}
            >
              <RotateCcw size={14} />
              重置为默认
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}