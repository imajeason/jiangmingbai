'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { Sparkles, Play, Pause, RotateCcw, ChevronRight, CheckCircle2 } from 'lucide-react';
import styles from '@/styles/animations.module.css';

type Mode = 'add' | 'sub' | 'oneMinus';

interface Preset {
  a: number;
  b: number;
  n: number;
}

const DENOMINATORS: number[] = [4, 6, 8, 10];

const MODE_LABELS: Record<Mode, string> = {
  add: '同分母加法',
  sub: '同分母减法',
  oneMinus: '1 减几分之几',
};

const STEP_TITLES: string[] = ['观察题目', '合并/拿走演示', '得出结果', '易错提醒'];

function getPreset(mode: Mode, denIdx: number): Preset {
  const n = DENOMINATORS[denIdx];
  if (mode === 'add') return { a: Math.max(1, Math.floor(n * 0.25)), b: Math.max(1, Math.floor(n * 0.375)), n };
  if (mode === 'sub') return { a: Math.max(2, Math.floor(n * 0.625)), b: Math.max(1, Math.floor(n * 0.25)), n };
  return { a: n, b: Math.max(1, Math.floor(n * 0.375)), n };
}

function pieSlicePath(cx: number, cy: number, r: number, startAngle: number, endAngle: number): string {
  const s = (startAngle * Math.PI) / 180;
  const e = (endAngle * Math.PI) / 180;
  const x1 = cx + r * Math.cos(s);
  const y1 = cy + r * Math.sin(s);
  const x2 = cx + r * Math.cos(e);
  const y2 = cy + r * Math.sin(e);
  const largeArc = endAngle - startAngle > 180 ? 1 : 0;
  return `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2} Z`;
}

export default function SameDenomFractionLab() {
  const [mode, setMode] = useState<Mode>('add');
  const [denIdx, setDenIdx] = useState<number>(3);
  const [step, setStep] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const preset: Preset = getPreset(mode, denIdx);
  const { a, b, n } = preset;

  const resultNum: number = mode === 'add' ? a + b : mode === 'sub' ? a - b : n - b;
  const wrongDenom: number = n * 2;

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isPlaying) {
      if (step < 3) {
        timer = setTimeout(() => setStep((prev) => prev + 1), 1800);
      } else {
        setIsPlaying(false);
      }
    }
    return () => clearTimeout(timer);
  }, [isPlaying, step]);

  const handleNextStep = useCallback((): void => {
    setIsPlaying(false);
    setStep((prev) => (prev < 3 ? prev + 1 : 0));
  }, []);

  const handleReset = useCallback((): void => {
    setIsPlaying(false);
    setStep(0);
  }, []);

  const switchMode = (m: Mode): void => {
    setMode(m);
    setStep(0);
    setIsPlaying(false);
  };

  const switchDen = (idx: number): void => {
    setDenIdx(idx);
    setStep(0);
    setIsPlaying(false);
  };

  const sliceAngle: number = 360 / n;
  const pieR: number = 58;
  const barW: number = 240;
  const segW: number = barW / n;
  const blueColor: string = '#3b82f6';
  const orangeColor: string = '#f97316';
  const greenColor: string = '#22c55e';

  const opSymbol: string = mode === 'sub' ? '−' : '+';
  const formulaText: string =
    mode === 'oneMinus'
      ? `1 − ${b}/${n} = ${n}/${n} − ${b}/${n} = ${resultNum}/${n}`
      : `${a}/${n} ${opSymbol} ${b}/${n} = ${resultNum}/${n}`;

  const renderPie = (cx: number, cy: number, filledCount: number, color: string): React.ReactElement => {
    const slices: React.ReactElement[] = [];
    for (let i = 0; i < n; i++) {
      const startA = -90 + i * sliceAngle;
      const endA = startA + sliceAngle;
      const isFilled = i < filledCount;
      slices.push(
        <path
          key={i}
          d={pieSlicePath(cx, cy, pieR, startA, endA)}
          fill={isFilled ? color : '#f1f5f9'}
          stroke="#334155"
          strokeWidth="1.2"
        />
      );
    }
    return <g>{slices}</g>;
  };

  const renderBar = (x: number, y: number, filledCount: number, color: string): React.ReactElement => {
    const segs: React.ReactElement[] = [];
    for (let i = 0; i < n; i++) {
      const isFilled = i < filledCount;
      segs.push(
        <rect
          key={i}
          x={x + i * segW}
          y={y}
          width={segW}
          height="36"
          fill={isFilled ? color : '#f1f5f9'}
          stroke="#334155"
          strokeWidth="1.2"
        />
      );
    }
    return <g>{segs}</g>;
  };

  const showMerged: boolean = step >= 1;
  const showResult: boolean = step >= 2;
  const showWrong: boolean = step >= 3;

  return (
    <div className={styles.labContainer}>
      {/* 顶部工具栏 */}
      <div className={styles.labToolbar}>
        <div className={styles.labTitle}>
          <Sparkles size={18} color="#2563eb" />
          <span>同分母分数加减法实验室</span>
          <span style={{ fontSize: '0.72rem', background: '#dbeafe', color: '#1e40af', padding: '2px 8px', borderRadius: '9999px', fontWeight: 700 }}>
            三年级上册 · 分数的简单加减
          </span>
        </div>
        <div className={styles.labControls}>
          {(['add', 'sub', 'oneMinus'] as Mode[]).map((m) => (
            <button
              key={m}
              className={`${styles.controlBtn} ${mode === m ? styles.controlBtnActive : ''}`}
              onClick={() => switchMode(m)}
              style={{ fontSize: '0.78rem' }}
            >
              {MODE_LABELS[m]}
            </button>
          ))}
        </div>
      </div>

      {/* 核心 SVG 实验工作台 */}
      <div className={styles.canvasWrapper} style={{ minHeight: '460px', padding: '12px' }}>
        <svg viewBox="0 0 720 420" width="100%" height="420" style={{ maxWidth: '720px' }}>
          {/* 题目标题 */}
          <text x="360" y="28" textAnchor="middle" fontSize="24" fontWeight="900" fill="#0f172a" fontFamily="var(--font-mono)">
            {formulaText.replace(/= .+$/, '= ?')}
          </text>
          <text x="360" y="50" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1e40af">
            分母不变（切成 {n} 份），只变化分子（涂色块数）！
          </text>

          {/* ====== 左列：披萨圆形切块 ====== */}
          <g transform="translate(30, 68)">
            <text x="75" y="0" textAnchor="middle" fontSize="12" fontWeight="800" fill="#475569">
              🍕 披萨切块视图
            </text>

            {/* 第一个分数 */}
            {renderPie(75, 70, a, blueColor)}
            <text x="75" y="142" textAnchor="middle" fontSize="16" fontWeight="900" fill={blueColor} fontFamily="var(--font-mono)">
              {a}/{n}
            </text>

            {/* 运算符 */}
            <text x="75" y="168" textAnchor="middle" fontSize="22" fontWeight="900" fill="#334155">
              {opSymbol}
            </text>

            {/* 第二个分数 */}
            {renderPie(75, 238, b, orangeColor)}
            <text x="75" y="310" textAnchor="middle" fontSize="16" fontWeight="900" fill={orangeColor} fontFamily="var(--font-mono)">
              {b}/{n}
            </text>

            {/* 合并/结果视图 */}
            {showMerged && !showResult && (
              <g>
                <text x="75" y="340" textAnchor="middle" fontSize="12" fontWeight="800" fill="#64748b">
                  ▼ 合并后 ▼
                </text>
                {renderPie(75, 395, resultNum, greenColor)}
              </g>
            )}
          </g>

          {/* ====== 中列：等分长条 ====== */}
          <g transform="translate(240, 68)">
            <text x="120" y="0" textAnchor="middle" fontSize="12" fontWeight="800" fill="#475569">
              📏 等分长条视图
            </text>

            {/* 第一个分数条 */}
            <text x="0" y="24" fontSize="13" fontWeight="800" fill={blueColor}>
              {a}/{n}
            </text>
            {renderBar(0, 30, a, blueColor)}

            {/* 运算符 */}
            <text x="120" y="90" textAnchor="middle" fontSize="22" fontWeight="900" fill="#334155">
              {opSymbol}
            </text>

            {/* 第二个分数条 */}
            <text x="0" y="114" fontSize="13" fontWeight="800" fill={orangeColor}>
              {b}/{n}
            </text>
            {renderBar(0, 120, b, orangeColor)}

            {/* 合并/结果条 */}
            {showMerged && (
              <g>
                <line x1="0" y1="172" x2={barW} y2="172" stroke="#94a3b8" strokeWidth="1.5" />
                <text x="0" y="196" fontSize="13" fontWeight="800" fill={greenColor}>
                  {resultNum}/{n}
                </text>
                {renderBar(0, 202, resultNum, greenColor)}

                {/* 分母不变标注 */}
                <g transform={`translate(0, 252)`}>
                  <rect x="0" y="0" width={barW} height="30" rx="6" fill="#fef3c7" stroke="#f59e0b" strokeWidth="1.5" />
                  <text x={barW / 2} y="20" textAnchor="middle" fontSize="13" fontWeight="800" fill="#92400e">
                    分母始终是 {n}，切法不变！
                  </text>
                </g>
              </g>
            )}

            {/* 减法拿走动画 */}
            {mode === 'sub' && showMerged && (
              <g transform="translate(0, 300)">
                <rect x="0" y="0" width={barW} height="28" rx="6" fill="#fef2f2" stroke="#ef4444" strokeWidth="1.5" />
                <text x={barW / 2} y="19" textAnchor="middle" fontSize="12" fontWeight="700" fill="#dc2626">
                  拿走了 {b} 块，还剩 {resultNum} 块
                </text>
              </g>
            )}

            {/* 1减几分之几提示 */}
            {mode === 'oneMinus' && showMerged && (
              <g transform="translate(0, 300)">
                <rect x="0" y="0" width={barW} height="28" rx="6" fill="#ecfdf5" stroke="#22c55e" strokeWidth="1.5" />
                <text x={barW / 2} y="19" textAnchor="middle" fontSize="12" fontWeight="700" fill="#15803d">
                  1 = {n}/{n}，减去 {b}/{n} 剩 {resultNum}/{n}
                </text>
              </g>
            )}
          </g>

          {/* ====== 右列：算式推导 ====== */}
          <g transform="translate(530, 68)">
            <rect x="0" y="0" width="170" height="340" rx="12" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
            <text x="85" y="24" textAnchor="middle" fontSize="13" fontWeight="800" fill="#334155">
              📝 算式推导
            </text>

            {/* 步骤 1：原始算式 */}
            <g transform="translate(10, 40)">
              <rect x="0" y="0" width="150" height="36" rx="6" fill="#dbeafe" stroke="#93c5fd" strokeWidth="1.2" />
              <text x="75" y="24" textAnchor="middle" fontSize="15" fontWeight="800" fill="#1e40af" fontFamily="var(--font-mono)">
                {mode === 'oneMinus' ? `1 − ${b}/${n}` : `${a}/${n} ${opSymbol} ${b}/${n}`}
              </text>
            </g>

            {/* 步骤 2：合并演示 */}
            {showMerged && (
              <g transform="translate(10, 90)">
                <rect x="0" y="0" width="150" height="36" rx="6" fill="#e0f2fe" stroke="#7dd3fc" strokeWidth="1.2" />
                <text x="75" y="18" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0369a1">
                  分母不变 = {n}
                </text>
                <text x="75" y="32" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0369a1" fontFamily="var(--font-mono)">
                  {mode === 'oneMinus' ? `${n}/${n} − ${b}/${n}` : `分子: ${a} ${opSymbol} ${b}`}
                </text>
              </g>
            )}

            {/* 步骤 3：结果 */}
            {showResult && (
              <g transform="translate(10, 142)">
                <rect x="0" y="0" width="150" height="40" rx="6" fill="#dcfce7" stroke="#86efac" strokeWidth="1.5" />
                <text x="75" y="26" textAnchor="middle" fontSize="17" fontWeight="900" fill="#15803d" fontFamily="var(--font-mono)">
                  = {resultNum}/{n}
                </text>
              </g>
            )}

            {/* 步骤 4：易错对比 */}
            {showWrong && (
              <g transform="translate(10, 198)">
                <rect x="0" y="0" width="150" height="56" rx="6" fill="#fef2f2" stroke="#fca5a5" strokeWidth="1.5" />
                <text x="75" y="18" textAnchor="middle" fontSize="11" fontWeight="800" fill="#dc2626">
                  ❌ 易错：分母也相加/相乘
                </text>
                <text x="75" y="36" textAnchor="middle" fontSize="14" fontWeight="900" fill="#dc2626" fontFamily="var(--font-mono)">
                  {mode === 'oneMinus' ? `${resultNum}/${wrongDenom}` : `${resultNum}/${wrongDenom}`}
                </text>
                <text x="75" y="50" textAnchor="middle" fontSize="10" fontWeight="700" fill="#991b1b">
                  分母不该变！
                </text>
              </g>
            )}

            {/* 正确提醒 */}
            {showResult && (
              <g transform="translate(10, 268)">
                <rect x="0" y="0" width="150" height="56" rx="6" fill="#ecfdf5" stroke="#86efac" strokeWidth="1.5" />
                <text x="75" y="18" textAnchor="middle" fontSize="11" fontWeight="800" fill="#15803d">
                  ✅ 正确做法
                </text>
                <text x="75" y="36" textAnchor="middle" fontSize="14" fontWeight="900" fill="#15803d" fontFamily="var(--font-mono)">
                  {resultNum}/{n}
                </text>
                <text x="75" y="50" textAnchor="middle" fontSize="10" fontWeight="700" fill="#166534">
                  分母不变，分子加减！
                </text>
              </g>
            )}

            {/* 未开始提示 */}
            {step === 0 && (
              <g transform="translate(10, 90)">
                <rect x="0" y="0" width="150" height="80" rx="6" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1" />
                <text x="75" y="30" textAnchor="middle" fontSize="11" fontWeight="700" fill="#64748b">
                  点击「下一步」或
                </text>
                <text x="75" y="48" textAnchor="middle" fontSize="11" fontWeight="700" fill="#64748b">
                  「自动演示」按钮
                </text>
                <text x="75" y="68" textAnchor="middle" fontSize="11" fontWeight="700" fill="#64748b">
                  开始探索吧！
                </text>
              </g>
            )}
          </g>

          {/* 底部大字算式展示 */}
          {showResult && (
            <g transform="translate(120, 395)">
              <rect x="0" y="-8" width="480" height="36" rx="8" fill="#f0fdf4" stroke="#22c55e" strokeWidth="2" />
              <text x="240" y="16" textAnchor="middle" fontSize="20" fontWeight="900" fill="#15803d" fontFamily="var(--font-mono)">
                {formulaText}
              </text>
            </g>
          )}
        </svg>
      </div>

      {/* 底部易错雷区对比卡片 */}
      <div className={styles.sliderPanel}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', width: '100%' }}>
          {/* 分母选择 */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '0.825rem', fontWeight: 600, color: '#64748b' }}>
              选择分母 n：
            </span>
            {DENOMINATORS.map((d, idx) => (
              <button
                key={d}
                className={`${styles.controlBtn} ${denIdx === idx ? styles.controlBtnActive : ''}`}
                onClick={() => switchDen(idx)}
                style={{ fontSize: '0.78rem' }}
              >
                {d} 等分
              </button>
            ))}
          </div>

          {/* 易错雷区对比卡片 */}
          <div
            style={{
              display: 'flex',
              gap: '12px',
              flexWrap: 'wrap',
              borderTop: '1px solid #f1f5f9',
              paddingTop: '10px',
            }}
          >
            {/* 错误卡片 */}
            <div
              style={{
                flex: '1 1 200px',
                padding: '12px 16px',
                borderRadius: '10px',
                background: '#fef2f2',
                border: '2px solid #fca5a5',
              }}
            >
              <div style={{ fontSize: '0.8rem', fontWeight: 800, color: '#dc2626', marginBottom: '6px' }}>
                ❌ 易错写法（分母也变了）
              </div>
              <div style={{ fontSize: '1.3rem', fontWeight: 900, color: '#dc2626', fontFamily: 'var(--font-mono)' }}>
                {mode === 'oneMinus'
                  ? `1 − ${b}/${n} ≠ ${resultNum}/${wrongDenom}`
                  : `${a}/${n} ${opSymbol} ${b}/${n} ≠ ${resultNum}/${wrongDenom}`}
              </div>
              <div style={{ fontSize: '0.72rem', color: '#991b1b', marginTop: '4px' }}>
                分母不能相加/相乘！切法不变！
              </div>
            </div>

            {/* 正确卡片 */}
            <div
              style={{
                flex: '1 1 200px',
                padding: '12px 16px',
                borderRadius: '10px',
                background: '#ecfdf5',
                border: '2px solid #86efac',
              }}
            >
              <div style={{ fontSize: '0.8rem', fontWeight: 800, color: '#15803d', marginBottom: '6px' }}>
                ✅ 正确写法（分母不变）
              </div>
              <div style={{ fontSize: '1.3rem', fontWeight: 900, color: '#15803d', fontFamily: 'var(--font-mono)' }}>
                {mode === 'oneMinus'
                  ? `1 − ${b}/${n} = ${resultNum}/${n}`
                  : `${a}/${n} ${opSymbol} ${b}/${n} = ${resultNum}/${n}`}
              </div>
              <div style={{ fontSize: '0.72rem', color: '#166534', marginTop: '4px' }}>
                分母不变，只把分子相加减！
              </div>
            </div>
          </div>

          {/* 步骤控制器 */}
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
                className="btn btn-primary"
                onClick={() => {
                  if (step >= 3) setStep(0);
                  setIsPlaying(!isPlaying);
                }}
                style={{ padding: '8px 16px', fontSize: '0.85rem' }}
              >
                {isPlaying ? <Pause size={15} /> : <Play size={15} />}
                <span>{isPlaying ? '暂停' : step === 0 ? '一键自动演示' : '继续演示'}</span>
              </button>

              <button
                className="btn btn-secondary"
                onClick={handleNextStep}
                style={{ padding: '8px 16px', fontSize: '0.85rem' }}
              >
                <span>下一步 ({step + 1} / 4)</span>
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

            {/* 步骤进度 */}
            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
              {STEP_TITLES.map((title, idx) => (
                <span
                  key={idx}
                  style={{
                    fontSize: '0.72rem',
                    padding: '3px 8px',
                    borderRadius: '9999px',
                    background: step === idx ? '#2563eb' : '#f1f5f9',
                    color: step === idx ? '#ffffff' : '#64748b',
                    fontWeight: 600,
                  }}
                >
                  {idx + 1}. {title}
                </span>
              ))}
            </div>
          </div>

          {/* 完成提示 */}
          {step === 3 && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '8px 14px',
                borderRadius: '8px',
                background: '#fef3c7',
                border: '1.5px solid #f59e0b',
              }}
            >
              <CheckCircle2 size={16} color="#b45309" />
              <span style={{ fontSize: '0.82rem', fontWeight: 700, color: '#92400e' }}>
                🎉 太棒了！记住口诀：同分母分数相加减，分母不变，分子相加减！
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}