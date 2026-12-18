'use client';

import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  Play,
  Pause,
  RotateCcw,
  ChevronRight,
  CheckCircle2,
  ArrowLeft,
  HelpCircle,
} from 'lucide-react';
import styles from '@/styles/animations.module.css';

interface DivisionPreset {
  total: number; // 被除数：苹果总数
  divisor: number; // 除数
  quotient: number; // 商
  label: string;
}

const DIVISION_PRESETS: DivisionPreset[] = [
  { total: 12, divisor: 3, quotient: 4, label: '12 ÷ 3 = 4' },
  { total: 12, divisor: 4, quotient: 3, label: '12 ÷ 4 = 3' },
  { total: 15, divisor: 3, quotient: 5, label: '15 ÷ 3 = 5' },
  { total: 10, divisor: 2, quotient: 5, label: '10 ÷ 2 = 5' },
];

type Mode = 'equal' | 'contain';

const STEP_TITLES_A = ['数一数总数', '数出几个盘子', '轮流分一分', '每份同样多'];
const STEP_TITLES_B = ['数一数总数', '每袋装几个', '一袋袋装好', '能装几袋'];

export default function DivisionMeaningLab() {
  const [presetIndex, setPresetIndex] = useState<number>(0);
  const [mode, setMode] = useState<Mode>('equal');
  const [step, setStep] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const current = DIVISION_PRESETS[presetIndex];
  const total = current.total;
  const divisor = current.divisor;
  const quotient = current.quotient;

  const maxStep = 3;
  const stepTitles = mode === 'equal' ? STEP_TITLES_A : STEP_TITLES_B;

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    if (isPlaying) {
      if (step < maxStep) {
        timer = setTimeout(() => {
          setStep((prev) => prev + 1);
        }, 1600);
      } else {
        setIsPlaying(false);
      }
    }
    return () => clearTimeout(timer);
  }, [isPlaying, step]);

  const handleNextStep = () => {
    setIsPlaying(false);
    setStep((prev) => (prev < maxStep ? prev + 1 : 0));
  };

  const handlePrevStep = () => {
    setIsPlaying(false);
    setStep((prev) => (prev > 0 ? prev - 1 : maxStep));
  };

  const handleReset = () => {
    setIsPlaying(false);
    setStep(0);
  };

  const switchMode = (next: Mode) => {
    setMode(next);
    setStep(0);
    setIsPlaying(false);
  };

  // 苹果堆坐标（每行 6 个）
  const applePos = (i: number) => ({
    x: 62 + (i % 6) * 46,
    y: 112 + Math.floor(i / 6) * 38,
  });

  // 容器（盘子 / 袋子）坐标
  const boxPos = (k: number) => ({
    x: 40 + k * 160,
    y: 250,
  });

  // 已放入容器的苹果数
  const filledPerBox = step >= 3 ? quotient : step >= 2 ? Math.floor(quotient / 2) : 0;
  const distributedCount = step >= 2 ? filledPerBox * divisor : 0;

  return (
    <div className={styles.labContainer}>
      {/* 顶部工具栏 */}
      <div className={styles.labToolbar}>
        <div className={styles.labTitle}>
          <Sparkles size={18} color="#2563eb" />
          <span>除法的意义实验室：同一堆苹果，两种分法！</span>
          <span className="badge badge-blue">二年级上册 · 平均分</span>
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
            每份分得同样多，才叫平均分！
          </span>
        </div>
      </div>

      {/* 双模式切换 */}
      <div className={styles.sliderPanel} style={{ padding: '10px 14px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '0.825rem', fontWeight: 700, color: '#334155' }}>
            <HelpCircle size={14} style={{ verticalAlign: '-2px', marginRight: '4px' }} />
            换一种分法看看：
          </span>
          <button
            className={`${styles.controlBtn} ${mode === 'equal' ? styles.controlBtnActive : ''}`}
            onClick={() => switchMode('equal')}
            style={{ fontSize: '0.8rem' }}
          >
            模式 A：分给 {divisor} 个盘子（按份分）
          </button>
          <button
            className={`${styles.controlBtn} ${mode === 'contain' ? styles.controlBtnActive : ''}`}
            onClick={() => switchMode('contain')}
            style={{ fontSize: '0.8rem' }}
          >
            模式 B：每 {quotient} 个装一袋（按每份分）
          </button>
        </div>
      </div>

      {/* 核心 SVG 实验工作台 */}
      <div className={styles.canvasWrapper} style={{ minHeight: '480px', padding: '16px' }}>
        <svg viewBox="0 0 720 430" width="100%" height="430" style={{ maxWidth: '720px' }}>
          <defs>
            <radialGradient id="dmApple" cx="35%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#fca5a5" />
              <stop offset="50%" stopColor="#ef4444" />
              <stop offset="100%" stopColor="#b91c1c" />
            </radialGradient>
            <marker id="dmArrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
              <path d="M 0 0 L 8 4 L 0 8 Z" fill="#2563eb" />
            </marker>
          </defs>

          {/* 标题算式 */}
          <text
            x="360"
            y="28"
            textAnchor="middle"
            fontSize="26"
            fontWeight="900"
            fill="#0f172a"
            fontFamily="var(--font-mono)"
          >
            {`${total} ÷ ${mode === 'equal' ? divisor : quotient} = ?`}
          </text>
          <text x="360" y="52" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1e40af">
            {mode === 'equal'
              ? `一共有 ${total} 个苹果，要平均分给 ${divisor} 个盘子`
              : `一共有 ${total} 个苹果，每 ${quotient} 个装一袋`}
          </text>

          {/* 左侧：苹果堆 */}
          <g>
            <rect
              x="30"
              y="70"
              width="300"
              height="140"
              rx="10"
              fill="#fff1f2"
              stroke="#f87171"
              strokeWidth="2"
              strokeDasharray="6 4"
            />
            <text x="180" y="92" textAnchor="middle" fontSize="13" fontWeight="800" fill="#b91c1c">
              {`苹果堆（共 ${total} 个）`}
            </text>
            {Array.from({ length: total }).map((_, i) => {
              const pos = applePos(i);
              const gone = i < distributedCount;
              return (
                <g key={i}>
                  {gone ? (
                    <>
                      <circle
                        cx={pos.x}
                        cy={pos.y}
                        r="16"
                        fill="#fee2e2"
                        stroke="#f87171"
                        strokeWidth="1.5"
                        strokeDasharray="3 3"
                      />
                      <text
                        x={pos.x}
                        y={pos.y + 4}
                        textAnchor="middle"
                        fontSize="9"
                        fontWeight="800"
                        fill="#b91c1c"
                      >
                        分走
                      </text>
                    </>
                  ) : (
                    <circle cx={pos.x} cy={pos.y} r="16" fill="url(#dmApple)" />
                  )}
                </g>
              );
            })}
            <text x="180" y="232" textAnchor="middle" fontSize="13" fontWeight="900" fill="#b91c1c" fontFamily="var(--font-mono)">
              {step >= 2 ? `还剩 ${total - distributedCount} 个没分` : `一共 ${total} 个`}
            </text>
          </g>

          {/* 右侧：分法说明 */}
          <g transform="translate(360, 70)">
            <rect x="0" y="0" width="330" height="140" rx="10" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
            <text x="165" y="24" textAnchor="middle" fontSize="13" fontWeight="800" fill="#334155">
              {mode === 'equal' ? '分法 A：按份数平均分' : '分法 B：按每份个数分'}
            </text>
            <text x="165" y="52" textAnchor="middle" fontSize="13" fontWeight="800" fill="#1d4ed8">
              {mode === 'equal'
                ? `先摆 ${divisor} 个盘子，再一个一个轮流发`
                : `先想好每袋装 ${quotient} 个，再一袋一袋装`}
            </text>
            <text x="165" y="80" textAnchor="middle" fontSize="13" fontWeight="800" fill="#0f766e">
              {step >= 3
                ? mode === 'equal'
                  ? `每个盘子都是 ${quotient} 个，同样多！`
                  : `一共装了 ${divisor} 袋，每袋都是 ${quotient} 个！`
                : step >= 2
                ? '接着分，每份要一样多哦！'
                : '想一想：怎样分才最公平？'}
            </text>
            <text x="165" y="112" textAnchor="middle" fontSize="12" fontWeight="700" fill="#64748b">
              {mode === 'equal' ? '除数表示：要分成几份' : '除数表示：每份有几个'}
            </text>
            <text x="165" y="130" textAnchor="middle" fontSize="12" fontWeight="700" fill="#64748b">
              商表示：每份分到的个数 / 能分几份
            </text>
          </g>

          {/* 模式 A：盘子 */}
          {mode === 'equal' && (
            <g>
              {Array.from({ length: divisor }).map((_, k) => {
                const pos = boxPos(k);
                return (
                  <g key={k}>
                    <ellipse
                      cx={pos.x + 60}
                      cy={pos.y + 40}
                      rx="58"
                      ry="22"
                      fill="#e0f2fe"
                      stroke="#0284c7"
                      strokeWidth="2.5"
                    />
                    <text
                      x={pos.x + 60}
                      y={pos.y + 80}
                      textAnchor="middle"
                      fontSize="12"
                      fontWeight="800"
                      fill="#0369a1"
                    >
                      {`盘子 ${k + 1}`}
                    </text>
                    {Array.from({ length: filledPerBox }).map((__, j) => {
                      const spread = filledPerBox > 4 ? 17 : 20;
                      const startX = pos.x + 60 - ((filledPerBox - 1) * spread) / 2;
                      return <circle key={j} cx={startX + j * spread} cy={pos.y + 34} r="9" fill="url(#dmApple)" />;
                    })}
                    {step >= 3 && (
                      <text
                        x={pos.x + 60}
                        y={pos.y + 100}
                        textAnchor="middle"
                        fontSize="13"
                        fontWeight="900"
                        fill="#15803d"
                        fontFamily="var(--font-mono)"
                      >
                        {`${quotient} 个`}
                      </text>
                    )}
                  </g>
                );
              })}
            </g>
          )}

          {/* 模式 B：袋子 */}
          {mode === 'contain' && (
            <g>
              {Array.from({ length: divisor }).map((_, k) => {
                const pos = boxPos(k);
                return (
                  <g key={k}>
                    <path
                      d={`M ${pos.x} ${pos.y + 12} L ${pos.x + 120} ${pos.y + 12} L ${pos.x + 104} ${pos.y + 68} L ${pos.x + 16} ${pos.y + 68} Z`}
                      fill="#fef9c3"
                      stroke="#ca8a04"
                      strokeWidth="2.5"
                    />
                    <text
                      x={pos.x + 60}
                      y={pos.y + 90}
                      textAnchor="middle"
                      fontSize="12"
                      fontWeight="800"
                      fill="#a16207"
                    >
                      {`袋子 ${k + 1}`}
                    </text>
                    {Array.from({ length: filledPerBox }).map((__, j) => {
                      const spread = filledPerBox > 4 ? 16 : 19;
                      const startX = pos.x + 60 - ((filledPerBox - 1) * spread) / 2;
                      return <circle key={j} cx={startX + j * spread} cy={pos.y + 42} r="9" fill="url(#dmApple)" />;
                    })}
                    {step >= 3 && (
                      <text
                        x={pos.x + 60}
                        y={pos.y + 110}
                        textAnchor="middle"
                        fontSize="13"
                        fontWeight="900"
                        fill="#15803d"
                        fontFamily="var(--font-mono)"
                      >
                        {`${quotient} 个`}
                      </text>
                    )}
                  </g>
                );
              })}
            </g>
          )}

          {/* 底部算式卡片 */}
          <g transform="translate(90, 372)">
            {step >= 3 ? (
              <g>
                <rect x="0" y="0" width="540" height="54" rx="10" fill="#ecfdf5" stroke="#22c55e" strokeWidth="2.5" />
                <text x="270" y="24" textAnchor="middle" fontSize="18" fontWeight="900" fontFamily="var(--font-mono)">
                  <tspan fill="#b91c1c">{`${total} `}</tspan>
                  <tspan fill="#334155">{`÷ `}</tspan>
                  <tspan fill={mode === 'equal' ? '#0369a1' : '#a16207'}>{`${
                    mode === 'equal' ? divisor : quotient
                  } `}</tspan>
                  <tspan fill="#334155">{`= `}</tspan>
                  <tspan fill="#15803d">{`${mode === 'equal' ? quotient : divisor}`}</tspan>
                </text>
                <text x="270" y="45" textAnchor="middle" fontSize="12" fontWeight="800" fill="#15803d">
                  {mode === 'equal'
                    ? `总数 ${total} ÷ 份数 ${divisor} = 每份 ${quotient} 个`
                    : `总数 ${total} ÷ 每份 ${quotient} 个 = 能装 ${divisor} 袋`}
                </text>
              </g>
            ) : (
              <g>
                <rect x="0" y="0" width="540" height="54" rx="10" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1.5" />
                <text x="270" y="33" textAnchor="middle" fontSize="14" fontWeight="700" fill="#64748b">
                  {step === 0
                    ? `第一步：先数一数，一共有多少个苹果？（${total} 个）`
                    : step === 1
                    ? mode === 'equal'
                      ? `第二步：要分给 ${divisor} 个盘子，除数就是 ${divisor}`
                      : `第二步：每袋装 ${quotient} 个，除数就是 ${quotient}`
                    : '第三步：开始分啦！一个一个轮流分，每份要同样多！'}
                </text>
              </g>
            )}
          </g>

          {/* 星星奖励 */}
          {step >= 3 && (
            <g transform="translate(664, 398)">
              <path
                d="M 0 -14 L 4 -4 L 15 -4 L 6 3 L 9 13 L 0 7 L -9 13 L -6 3 L -15 -4 L -4 -4 Z"
                fill="#f59e0b"
                stroke="#b45309"
                strokeWidth="1.5"
              />
            </g>
          )}
        </svg>
      </div>

      {/* 底部控制台与题型预设 */}
      <div className={styles.sliderPanel}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', width: '100%' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '0.825rem', fontWeight: 600, color: '#64748b' }}>
              切换算式：
            </span>
            {DIVISION_PRESETS.map((p, idx) => (
              <button
                key={idx}
                className={`${styles.controlBtn} ${presetIndex === idx ? styles.controlBtnActive : ''}`}
                onClick={() => {
                  setPresetIndex(idx);
                  setStep(0);
                  setIsPlaying(false);
                }}
                style={{ fontSize: '0.78rem' }}
              >
                {p.label}
              </button>
            ))}
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '12px',
              borderTop: '1px solid #f1f5f9',
              paddingTop: '10px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <button
                className="btn btn-secondary"
                onClick={handlePrevStep}
                style={{ padding: '8px 14px', fontSize: '0.85rem' }}
              >
                <ArrowLeft size={14} />
                <span>上一步</span>
              </button>

              <button
                className="btn btn-primary"
                onClick={() => {
                  if (step >= maxStep) setStep(0);
                  setIsPlaying(!isPlaying);
                }}
                style={{ padding: '8px 16px', fontSize: '0.85rem' }}
              >
                {isPlaying ? <Pause size={15} /> : <Play size={15} />}
                <span>{isPlaying ? '暂停' : step === 0 ? '一键自动演示' : '继续自动演示'}</span>
              </button>

              <button
                className="btn btn-secondary"
                onClick={handleNextStep}
                style={{ padding: '8px 16px', fontSize: '0.85rem' }}
              >
                <span>下一步 (步骤 {step + 1} / 4)</span>
                <ChevronRight size={14} />
              </button>

              <button
                className="btn btn-secondary"
                onClick={handleReset}
                style={{ padding: '8px 12px', fontSize: '0.85rem' }}
                title="重新开始"
              >
                <RotateCcw size={14} />
                <span>重置</span>
              </button>
            </div>

            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
              {stepTitles.map((title, idx) => (
                <span
                  key={idx}
                  style={{
                    fontSize: '0.72rem',
                    padding: '3px 8px',
                    borderRadius: 'var(--radius-full)',
                    background: step === idx ? 'var(--color-primary)' : '#f1f5f9',
                    color: step === idx ? '#ffffff' : '#64748b',
                    fontWeight: 600,
                  }}
                >
                  {idx + 1}. {title}
                </span>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <span
              style={{
                fontSize: '0.75rem',
                fontWeight: 700,
                color: '#0f766e',
                background: '#ccfbf1',
                padding: '4px 10px',
                borderRadius: 'var(--radius-full)',
              }}
            >
              <CheckCircle2 size={13} style={{ verticalAlign: '-2px', marginRight: '4px' }} />
              对比发现：两种分法每份都同样多，这就是平均分！
            </span>
            <span
              style={{
                fontSize: '0.75rem',
                fontWeight: 700,
                color: '#1d4ed8',
                background: '#dbeafe',
                padding: '4px 10px',
                borderRadius: 'var(--radius-full)',
              }}
            >
              红色是被除数，蓝色/黄色是除数，绿色是商
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}