'use client';

import React, { useState, useCallback } from 'react';
import { Sparkles, RotateCcw, CheckCircle2, HelpCircle, Award } from 'lucide-react';
import styles from '@/styles/animations.module.css';

interface PresetScene {
  percent: number;
  label: string;
  emoji: string;
}

const PRESET_SCENES: PresetScene[] = [
  { percent: 75, label: '手机电量', emoji: '🔋' },
  { percent: 60, label: '投篮命中率', emoji: '🏀' },
  { percent: 38, label: '下载进度', emoji: '📥' },
  { percent: 100, label: '全勤率', emoji: '✅' },
];

interface QuizOption {
  id: number;
  text: string;
  isCorrect: boolean;
  explanation: string;
}

const QUIZ_OPTIONS: QuizOption[] = [
  {
    id: 0,
    text: '"一根绳子长 75% 米"——这句话对吗？',
    isCorrect: false,
    explanation: '❌ 错误！百分数只表示两个量之间的倍数关系（比率），不能带单位。"75% 米"把百分数当成了具体数量，这是最常见的易错点。正确说法："绳子长 0.75 米"或"绳子长度是另一根的 75%"。',
  },
  {
    id: 1,
    text: '"小明考试得了 95% 分"——这句话对吗？',
    isCorrect: true,
    explanation: '✅ 正确！这里 95% 表示得分占满分的比率，即得分为满分的 95/100。百分数在这里表达的是"部分占整体的比例"，完全合理。',
  },
  {
    id: 2,
    text: '"苹果重 50% 千克"——这句话对吗？',
    isCorrect: false,
    explanation: '❌ 错误！和第一题同理，百分数后面不能跟单位"千克"。应改为"苹果重 0.5 千克"或"苹果重量是另一苹果的 50%"。记住：百分数是比率，不是具体数量！',
  },
];

function gcd(a: number, b: number): number {
  return b === 0 ? a : gcd(b, a % b);
}

function toFraction(percent: number): string {
  if (percent === 0) return '0';
  const g = gcd(percent, 100);
  const num = percent / g;
  const den = 100 / g;
  if (den === 1) return `${num}`;
  return `${num}/${den}`;
}

function toDecimal(percent: number): string {
  return (percent / 100).toFixed(2).replace(/\.?0+$/, '');
}

export default function PercentageGridLab() {
  const [percent, setPercent] = useState<number>(50);
  const [selectedQuiz, setSelectedQuiz] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState<boolean>(false);

  const filledCells = Math.round(percent); // number of filled cells in 10x10 grid

  const handleSliderChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setPercent(Number(e.target.value));
    setSelectedQuiz(null);
    setShowExplanation(false);
  }, []);

  const handlePresetClick = useCallback((p: number) => {
    setPercent(p);
    setSelectedQuiz(null);
    setShowExplanation(false);
  }, []);

  const handleQuizSelect = useCallback((id: number) => {
    setSelectedQuiz(id);
    setShowExplanation(true);
  }, []);

  const handleReset = useCallback(() => {
    setPercent(50);
    setSelectedQuiz(null);
    setShowExplanation(false);
  }, []);

  // SVG grid cell position
  const CELL_SIZE = 28;
  const GAP = 2;
  const GRID_OFFSET_X = 30;
  const GRID_OFFSET_Y = 50;
  const GRID_TOTAL = 10 * (CELL_SIZE + GAP) - GAP;

  // Circular progress ring calculations
  const RING_RADIUS = 50;
  const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;
  const ringDashOffset = RING_CIRCUMFERENCE * (1 - percent / 100);

  return (
    <div className={styles.labContainer}>
      {/* 顶部工具栏 */}
      <div className={styles.labToolbar}>
        <div className={styles.labTitle}>
          <Sparkles size={18} color="#7c3aed" />
          <span>百分数实验室：百格方阵与百分数的意义</span>
          <span style={{ fontSize: '0.72rem', padding: '3px 8px', borderRadius: '9999px', background: '#ede9fe', color: '#6d28d9', fontWeight: 600 }}>
            六年级上册 · 百分数的意义
          </span>
        </div>
        <div className={styles.labControls}>
          <span
            style={{
              fontSize: '0.78rem',
              fontWeight: 700,
              color: '#b45309',
              background: '#fef3c7',
              padding: '4px 10px',
              borderRadius: 'var(--radius-full)',
            }}
          >
            核心：百分数表示一个数是另一个数的百分之几，不能带单位！
          </span>
        </div>
      </div>

      {/* 主实验区 */}
      <div className={styles.canvasWrapper} style={{ minHeight: '480px', padding: '16px' }}>
        <svg viewBox="0 0 780 420" width="100%" height="420" style={{ maxWidth: '780px' }}>
          <defs>
            <linearGradient id="pgBlueFill" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#a78bfa" />
              <stop offset="100%" stopColor="#6d28d9" />
            </linearGradient>
            <linearGradient id="pgGreenFill" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#86efac" />
              <stop offset="100%" stopColor="#16a34a" />
            </linearGradient>
            <linearGradient id="pgRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#8b5cf6" />
              <stop offset="100%" stopColor="#6d28d9" />
            </linearGradient>
          </defs>

          {/* 标题 */}
          <text x="390" y="28" textAnchor="middle" fontSize="20" fontWeight="900" fill="#1e1b4b">
            {`${percent}% = ${filledCells} / 100 个格子被涂色`}
          </text>

          {/* ====== 左侧：10×10 百格方阵 ====== */}
          <g transform={`translate(${GRID_OFFSET_X}, ${GRID_OFFSET_Y})`}>
            <text x={GRID_TOTAL / 2} y="-8" textAnchor="middle" fontSize="13" fontWeight="800" fill="#6d28d9">
              10×10 百格方阵（共 100 格）
            </text>
            {Array.from({ length: 100 }).map((_, i) => {
              const col = i % 10;
              const row = Math.floor(i / 10);
              const x = col * (CELL_SIZE + GAP);
              const y = row * (CELL_SIZE + GAP);
              const isFilled = i < filledCells;
              return (
                <rect
                  key={i}
                  x={x}
                  y={y}
                  width={CELL_SIZE}
                  height={CELL_SIZE}
                  rx="3"
                  fill={isFilled ? 'url(#pgBlueFill)' : '#f1f5f9'}
                  stroke={isFilled ? '#5b21b6' : '#cbd5e1'}
                  strokeWidth={isFilled ? 1.2 : 0.8}
                />
              );
            })}
            {/* 底部统计 */}
            <text x={GRID_TOTAL / 2} y={GRID_TOTAL + 24} textAnchor="middle" fontSize="14" fontWeight="900" fill="#6d28d9">
              {`已涂色：${filledCells} 格 = ${percent}%`}
            </text>
          </g>

          {/* ====== 右侧：电池柱状图 + 圆形进度环 ====== */}
          <g transform="translate(430, 50)">
            {/* 电池电量柱状图 */}
            <text x="60" y="-8" textAnchor="middle" fontSize="13" fontWeight="800" fill="#16a34a">
              电池电量模拟
            </text>
            {/* 电池外壳 */}
            <rect x="25" y="5" width="70" height="160" rx="8" fill="#f8fafc" stroke="#334155" strokeWidth="2.5" />
            <rect x="42" y="-2" width="36" height="10" rx="3" fill="#334155" />
            {/* 电池内部填充 */}
            {(() => {
              const batteryHeight = 150;
              const fillHeight = (percent / 100) * batteryHeight;
              const fillY = 10 + (batteryHeight - fillHeight);
              return (
                <rect
                  x="30"
                  y={fillY}
                  width="60"
                  height={fillHeight}
                  rx="4"
                  fill={percent > 50 ? 'url(#pgGreenFill)' : percent > 20 ? '#fbbf24' : '#ef4444'}
                />
              );
            })()}
            {/* 电量百分比文字 */}
            <text x="60" y="90" textAnchor="middle" fontSize="18" fontWeight="900" fill="#ffffff" style={{ textShadow: '0 1px 2px rgba(0,0,0,0.5)' }}>
              {`${percent}%`}
            </text>

            {/* 圆形进度环 */}
            <g transform="translate(200, 80)">
              <text x="0" y="-70" textAnchor="middle" fontSize="13" fontWeight="800" fill="#6d28d9">
                圆形进度环
              </text>
              {/* 背景环 */}
              <circle cx="0" cy="0" r={RING_RADIUS} fill="none" stroke="#e2e8f0" strokeWidth="10" />
              {/* 进度环 */}
              <circle
                cx="0"
                cy="0"
                r={RING_RADIUS}
                fill="none"
                stroke="url(#pgRingGrad)"
                strokeWidth="10"
                strokeLinecap="round"
                strokeDasharray={`${RING_CIRCUMFERENCE}`}
                strokeDashoffset={ringDashOffset}
                transform="rotate(-90)"
              />
              {/* 中心文字 */}
              <text x="0" y="-6" textAnchor="middle" fontSize="22" fontWeight="900" fill="#6d28d9">
                {`${percent}%`}
              </text>
              <text x="0" y="14" textAnchor="middle" fontSize="11" fontWeight="700" fill="#64748b">
                {`${filledCells}/100`}
              </text>
            </g>

            {/* 换算对照表 */}
            <g transform="translate(120, 190)">
              <rect x="0" y="0" width="240" height="80" rx="8" fill="#faf5ff" stroke="#c4b5fd" strokeWidth="1.5" />
              <text x="120" y="20" textAnchor="middle" fontSize="12" fontWeight="800" fill="#6d28d9">
                百分数换算对照
              </text>
              <text x="120" y="40" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1e1b4b">
                {`${percent}% = ${percent}/100 = ${toFraction(percent)}`}
              </text>
              <text x="120" y="60" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1e1b4b">
                {`小数形式：${toDecimal(percent)}`}
              </text>
            </g>
          </g>

          {/* 底部公式高亮 */}
          <g transform="translate(200, 385)">
            <rect x="0" y="0" width="380" height="30" rx="6" fill="#ede9fe" stroke="#a78bfa" strokeWidth="1.5" />
            <text x="190" y="20" textAnchor="middle" fontSize="14" fontWeight="900" fill="#5b21b6">
              {`${percent}% 就是 ${percent} ÷ 100 = ${toDecimal(percent)}`}
            </text>
          </g>
        </svg>
      </div>

      {/* 控制面板 */}
      <div className={styles.sliderPanel}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', width: '100%' }}>
          {/* 百分数滑块 */}
          <div className={styles.sliderGroup}>
            <label className={styles.sliderLabel}>
              拖动滑块调整百分数：
            </label>
            <input
              type="range"
              min={0}
              max={100}
              value={percent}
              onChange={handleSliderChange}
              className={styles.sliderInput}
              style={{ flex: 1 }}
            />
            <span className={styles.sliderValue}>{percent}%</span>
          </div>

          {/* 预设场景 */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '0.825rem', fontWeight: 600, color: '#64748b' }}>
              <Award size={13} style={{ verticalAlign: '-2px', marginRight: '4px' }} />
              生活场景预设：
            </span>
            {PRESET_SCENES.map((scene, idx) => (
              <button
                key={idx}
                className={`${styles.controlBtn} ${percent === scene.percent ? styles.controlBtnActive : ''}`}
                onClick={() => handlePresetClick(scene.percent)}
                style={{ fontSize: '0.78rem' }}
              >
                {scene.emoji} {scene.label} {scene.percent}%
              </button>
            ))}
          </div>

          {/* 重置按钮 */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', borderTop: '1px solid #f1f5f9', paddingTop: '10px' }}>
            <button
              className="btn btn-secondary"
              onClick={handleReset}
              style={{ padding: '8px 12px', fontSize: '0.85rem' }}
              title="重置"
            >
              <RotateCcw size={14} />
              <span>重置为 50%</span>
            </button>
          </div>
        </div>
      </div>

      {/* ====== 底部易错雷区辨析小测试 ====== */}
      <div style={{
        margin: '16px 0',
        padding: '20px',
        borderRadius: '12px',
        background: '#fffbeb',
        border: '2px solid #f59e0b',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
          <HelpCircle size={20} color="#b45309" />
          <span style={{ fontSize: '1rem', fontWeight: 800, color: '#92400e' }}>
            易错雷区辨析小测试
          </span>
        </div>
        <p style={{ fontSize: '0.85rem', color: '#78350f', marginBottom: '12px', fontWeight: 600 }}>
          下面哪些说法是正确的？请点击选择：
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {QUIZ_OPTIONS.map((opt) => {
            const isSelected = selectedQuiz === opt.id;
            const showResult = isSelected && showExplanation;
            return (
              <div key={opt.id}>
                <button
                  onClick={() => handleQuizSelect(opt.id)}
                  style={{
                    width: '100%',
                    textAlign: 'left',
                    padding: '12px 16px',
                    borderRadius: '8px',
                    border: isSelected
                      ? opt.isCorrect
                        ? '2px solid #16a34a'
                        : '2px solid #dc2626'
                      : '1.5px solid #d97706',
                    background: showResult
                      ? opt.isCorrect
                        ? '#f0fdf4'
                        : '#fef2f2'
                      : '#ffffff',
                    cursor: 'pointer',
                    fontSize: '0.85rem',
                    fontWeight: 600,
                    color: showResult
                      ? opt.isCorrect
                        ? '#166534'
                        : '#991b1b'
                      : '#78350f',
                    transition: 'all 0.2s ease',
                  }}
                >
                  <span style={{ marginRight: '8px' }}>
                    {showResult ? (opt.isCorrect ? '✅' : '❌') : '🔘'}
                  </span>
                  {opt.text}
                </button>
                {showResult && (
                  <div style={{
                    marginTop: '6px',
                    padding: '12px 16px',
                    borderRadius: '8px',
                    background: opt.isCorrect ? '#dcfce7' : '#fee2e2',
                    border: `1px solid ${opt.isCorrect ? '#86efac' : '#fca5a5'}`,
                    fontSize: '0.82rem',
                    color: opt.isCorrect ? '#166534' : '#991b1b',
                    lineHeight: 1.6,
                    fontWeight: 500,
                  }}>
                    <CheckCircle2 size={14} style={{ verticalAlign: '-2px', marginRight: '6px' }} />
                    {opt.explanation}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* 总结提示 */}
        <div style={{
          marginTop: '14px',
          padding: '10px 16px',
          borderRadius: '8px',
          background: '#fef9c3',
          border: '1.5px solid #eab308',
          fontSize: '0.8rem',
          fontWeight: 700,
          color: '#854d0e',
        }}>
          💡 总结：百分数只表示两个数之间的倍数关系（比率），绝对不能带单位！"75% 米""50% 千克"都是错误表达。
        </div>
      </div>
    </div>
  );
}