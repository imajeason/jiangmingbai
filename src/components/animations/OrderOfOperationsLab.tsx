'use client';

import React, { useState, useEffect } from 'react';
import { Sparkles, Play, Pause, RotateCcw, ChevronRight, CheckCircle2, HelpCircle } from 'lucide-react';
import styles from '@/styles/animations.module.css';

interface ExpressionPair {
  noParen: string;
  withParen: string;
  noParenResult: number;
  withParenResult: number;
  noParenSteps: string[];
  withParenSteps: string[];
  wrongHint: string;
}

const EXPRESSION_PAIRS: ExpressionPair[] = [
  {
    noParen: '24 + 16 ÷ 4',
    withParen: '(24 + 16) ÷ 4',
    noParenResult: 28,
    withParenResult: 10,
    noParenSteps: ['先算乘除：16 ÷ 4 = 4', '再算加法：24 + 4 = 28'],
    withParenSteps: ['先算括号内：24 + 16 = 40', '再算除法：40 ÷ 4 = 10'],
    wrongHint: '❌ 乘除优先级更高！没有小括号时，要先算 16÷4=4，再算 24+4=28。想先算加法？请用小括号 (24+16)÷4！',
  },
  {
    noParen: '50 - 20 × 2',
    withParen: '(50 - 20) × 2',
    noParenResult: 10,
    withParenResult: 60,
    noParenSteps: ['先算乘法：20 × 2 = 40', '再算减法：50 - 40 = 10'],
    withParenSteps: ['先算括号内：50 - 20 = 30', '再算乘法：30 × 2 = 60'],
    wrongHint: '❌ 乘法优先级更高！没有小括号时，要先算 20×2=40，再算 50-40=10。想先算减法？请用小括号 (50-20)×2！',
  },
  {
    noParen: '6 × 5 + 3',
    withParen: '6 × (5 + 3)',
    noParenResult: 33,
    withParenResult: 48,
    noParenSteps: ['先算乘法：6 × 5 = 30', '再算加法：30 + 3 = 33'],
    withParenSteps: ['先算括号内：5 + 3 = 8', '再算乘法：6 × 8 = 48'],
    wrongHint: '❌ 乘法优先级更高！没有小括号时，要先算 6×5=30，再算 30+3=33。想先算加法？请用小括号 6×(5+3)！',
  },
];

const STEP_LABELS = ['观察题目', '确定优先级', '计算第一步', '得出结果'];

export default function OrderOfOperationsLab() {
  const [pairIndex, setPairIndex] = useState<number>(0);
  const [step, setStep] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [showWrongAlert, setShowWrongAlert] = useState<boolean>(false);

  const current = EXPRESSION_PAIRS[pairIndex];

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isPlaying) {
      if (step < 3) {
        timer = setTimeout(() => {
          setStep((prev) => prev + 1);
        }, 1800);
      } else {
        setIsPlaying(false);
      }
    }
    return () => clearTimeout(timer);
  }, [isPlaying, step]);

  const handleNextStep = (): void => {
    setIsPlaying(false);
    setStep((prev) => (prev < 3 ? prev + 1 : 0));
  };

  const handleReset = (): void => {
    setIsPlaying(false);
    setStep(0);
    setShowWrongAlert(false);
  };

  const handleWrongPath = (): void => {
    setShowWrongAlert(true);
    setTimeout(() => setShowWrongAlert(false), 4000);
  };

  const handleSelectPair = (idx: number): void => {
    setPairIndex(idx);
    setStep(0);
    setIsPlaying(false);
    setShowWrongAlert(false);
  };

  // Determine which part to highlight based on step
  const getNoParenHighlight = (): string | null => {
    if (step < 1) return null;
    // Find the operator with higher priority (× or ÷)
    if (current.noParen.includes('÷')) {
      const parts = current.noParen.split(' ÷ ');
      return `div:${parts[1]}`;
    }
    if (current.noParen.includes('×')) {
      const parts = current.noParen.split(' × ');
      return `mul:${parts[1]}`;
    }
    return null;
  };

  const getWithParenHighlight = (): string | null => {
    if (step < 1) return null;
    // Highlight inside parentheses
    const match = current.withParen.match(/\(([^)]+)\)/);
    if (match) return `paren:${match[1]}`;
    return null;
  };

  const renderExpressionSVG = (): React.ReactElement => {
    const noParenParts = current.noParen.split(/([+×÷\-])/);
    const withParenMatch = current.withParen.match(/\(([^)]+)\)(.*)/);
    const parenContent = withParenMatch ? withParenMatch[1] : '';
    const afterParen = withParenMatch ? withParenMatch[2] : '';

    return (
      <svg viewBox="0 0 720 340" width="100%" height="340" style={{ maxWidth: '720px' }}>
        <defs>
          <linearGradient id="oooRedGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fecaca" />
            <stop offset="100%" stopColor="#fca5a5" />
          </linearGradient>
          <linearGradient id="oooGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fef3c7" />
            <stop offset="100%" stopColor="#fde68a" />
          </linearGradient>
          <linearGradient id="oooGreenGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#dcfce7" />
            <stop offset="100%" stopColor="#bbf7d0" />
          </linearGradient>
        </defs>

        {/* Title */}
        <text x="360" y="24" textAnchor="middle" fontSize="15" fontWeight="900" fill="#1e293b">
          对比实验：同样的数字，小括号改变运算顺序！
        </text>

        {/* Left panel: No parentheses */}
        <g transform="translate(20, 40)">
          <rect x="0" y="0" width="330" height="130" rx="12" fill="#fff5f5" stroke="#ef4444" strokeWidth="2.5" />
          <text x="165" y="22" textAnchor="middle" fontSize="12" fontWeight="800" fill="#dc2626">
            无小括号 — 乘除优先！
          </text>

          {/* Expression display */}
          <rect x="20" y="35" width="290" height="40" rx="6" fill="#ffffff" stroke="#fca5a5" strokeWidth="1.5" />
          <text x="165" y="61" textAnchor="middle" fontSize="22" fontWeight="900" fill="#1e293b" fontFamily="var(--font-mono)">
            {current.noParen}
          </text>

          {/* Highlight the priority operation */}
          {step >= 1 && (
            <g>
              {current.noParen.includes('÷') && (
                <>
                  <rect x="175" y="38" width="60" height="34" rx="4" fill="url(#oooRedGrad)" stroke="#ef4444" strokeWidth="2" opacity="0.8" />
                  <text x="205" y="32" textAnchor="middle" fontSize="10" fontWeight="700" fill="#dc2626">
                    先算这里！
                  </text>
                </>
              )}
              {current.noParen.includes('×') && (
                <>
                  <rect x="155" y="38" width="80" height="34" rx="4" fill="url(#oooRedGrad)" stroke="#ef4444" strokeWidth="2" opacity="0.8" />
                  <text x="195" y="32" textAnchor="middle" fontSize="10" fontWeight="700" fill="#dc2626">
                    先算这里！
                  </text>
                </>
              )}
            </g>
          )}

          {/* Step results */}
          {step >= 2 && (
            <text x="165" y="98" textAnchor="middle" fontSize="14" fontWeight="700" fill="#b91c1c" fontFamily="var(--font-mono)">
              {current.noParenSteps[0]}
            </text>
          )}
          {step >= 3 && (
            <g>
              <rect x="50" y="105" width="230" height="22" rx="4" fill="#dcfce7" stroke="#22c55e" strokeWidth="1.5" />
              <text x="165" y="120" textAnchor="middle" fontSize="15" fontWeight="900" fill="#15803d" fontFamily="var(--font-mono)">
                {`${current.noParen} = ${current.noParenResult}`}
              </text>
            </g>
          )}
        </g>

        {/* Right panel: With parentheses */}
        <g transform="translate(370, 40)">
          <rect x="0" y="0" width="330" height="130" rx="12" fill="#fffbeb" stroke="#f59e0b" strokeWidth="2.5" />
          <text x="165" y="22" textAnchor="middle" fontSize="12" fontWeight="800" fill="#b45309">
            有小括号 — 括号魔法优先！
          </text>

          {/* Expression display */}
          <rect x="20" y="35" width="290" height="40" rx="6" fill="#ffffff" stroke="#fde68a" strokeWidth="1.5" />
          <text x="165" y="61" textAnchor="middle" fontSize="22" fontWeight="900" fill="#1e293b" fontFamily="var(--font-mono)">
            {current.withParen}
          </text>

          {/* Highlight parentheses content */}
          {step >= 1 && (
            <g>
              <rect x="55" y="38" width={parenContent.length * 16 + 20} height="34" rx="4" fill="url(#oooGoldGrad)" stroke="#f59e0b" strokeWidth="2.5" opacity="0.85" />
              <text x="165" y="32" textAnchor="middle" fontSize="10" fontWeight="700" fill="#b45309">
                🪄 小括号把先算的抱在一起！
              </text>
            </g>
          )}

          {/* Step results */}
          {step >= 2 && (
            <text x="165" y="98" textAnchor="middle" fontSize="14" fontWeight="700" fill="#92400e" fontFamily="var(--font-mono)">
              {current.withParenSteps[0]}
            </text>
          )}
          {step >= 3 && (
            <g>
              <rect x="50" y="105" width="230" height="22" rx="4" fill="#dcfce7" stroke="#22c55e" strokeWidth="1.5" />
              <text x="165" y="120" textAnchor="middle" fontSize="15" fontWeight="900" fill="#15803d" fontFamily="var(--font-mono)">
                {`${current.withParen} = ${current.withParenResult}`}
              </text>
            </g>
          )}
        </g>

        {/* VS badge */}
        <g transform="translate(340, 95)">
          <circle cx="20" cy="10" r="18" fill="#1e293b" />
          <text x="20" y="15" textAnchor="middle" fontSize="13" fontWeight="900" fill="#ffffff">
            VS
          </text>
        </g>

        {/* Bottom explanation area */}
        <g transform="translate(60, 185)">
          {step === 0 && (
            <>
              <rect x="0" y="0" width="600" height="48" rx="8" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1.5" />
              <text x="300" y="20" textAnchor="middle" fontSize="13" fontWeight="700" fill="#475569">
                🔍 观察：两组算式用了相同的数字，但结果完全不同！
              </text>
              <text x="300" y="38" textAnchor="middle" fontSize="12" fontWeight="600" fill="#64748b">
                点击「下一步」看看为什么小括号能改变答案
              </text>
            </>
          )}
          {step === 1 && (
            <>
              <rect x="0" y="0" width="600" height="48" rx="8" fill="#fef2f2" stroke="#ef4444" strokeWidth="1.5" />
              <text x="300" y="20" textAnchor="middle" fontSize="13" fontWeight="700" fill="#b91c1c">
                ⚡ 运算优先级规则：乘除法比加减法更优先！
              </text>
              <text x="300" y="38" textAnchor="middle" fontSize="12" fontWeight="600" fill="#dc2626">
                但小括号可以「改变优先级」，让括号里的先算！
              </text>
            </>
          )}
          {step === 2 && (
            <>
              <rect x="0" y="0" width="600" height="48" rx="8" fill="#eff6ff" stroke="#3b82f6" strokeWidth="1.5" />
              <text x="300" y="20" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1d4ed8">
                📝 第一步计算完成！注意看左右两边的中间结果不同
              </text>
              <text x="300" y="38" textAnchor="middle" fontSize="12" fontWeight="600" fill="#2563eb">
                {`无括号：${current.noParenSteps[0]}  |  有括号：${current.withParenSteps[0]}`}
              </text>
            </>
          )}
          {step === 3 && (
            <>
              <rect x="0" y="0" width="600" height="48" rx="8" fill="#ecfdf5" stroke="#22c55e" strokeWidth="2" />
              <text x="300" y="18" textAnchor="middle" fontSize="14" fontWeight="900" fill="#15803d">
                ✅ 结论：小括号 = 魔法保护罩！它让里面的运算优先执行
              </text>
              <text x="300" y="38" textAnchor="middle" fontSize="12" fontWeight="700" fill="#166534">
                {`${current.noParen} = ${current.noParenResult}，而 ${current.withParen} = ${current.withParenResult}`}
              </text>
            </>
          )}
        </g>

        {/* Wrong path button area in SVG */}
        <g transform="translate(200, 250)">
          <rect
            x="0"
            y="0"
            width="320"
            height="36"
            rx="8"
            fill="#fef9c3"
            stroke="#eab308"
            strokeWidth="1.5"
            style={{ cursor: 'pointer' }}
          />
          <text x="160" y="23" textAnchor="middle" fontSize="12" fontWeight="700" fill="#854d0e">
            🤔 想试试「从左往右先算加减法」？点击下方按钮！
          </text>
        </g>

        {/* Wrong alert popup */}
        {showWrongAlert && (
          <g transform="translate(60, 295)">
            <rect x="0" y="0" width="600" height="40" rx="8" fill="#fef2f2" stroke="#ef4444" strokeWidth="2.5" />
            <text x="300" y="16" textAnchor="middle" fontSize="11" fontWeight="700" fill="#dc2626">
              {current.wrongHint.slice(0, 50)}
            </text>
            <text x="300" y="33" textAnchor="middle" fontSize="11" fontWeight="700" fill="#dc2626">
              {current.wrongHint.slice(50)}
            </text>
          </g>
        )}

        {/* Star reward at step 3 */}
        {step === 3 && (
          <g transform="translate(680, 270)">
            <path
              d="M 0 -12 L 3.5 -4 L 12 -4 L 5 2 L 7.5 11 L 0 6 L -7.5 11 L -5 2 L -12 -4 L -3.5 -4 Z"
              fill="#f59e0b"
              stroke="#b45309"
              strokeWidth="1.5"
            />
          </g>
        )}
      </svg>
    );
  };

  return (
    <div className={styles.labContainer}>
      {/* Top toolbar */}
      <div className={styles.labToolbar}>
        <div className={styles.labTitle}>
          <Sparkles size={18} color="#7c3aed" />
          <span>运算顺序实验室：小括号的魔法力量</span>
          <span style={{ fontSize: '0.72rem', padding: '3px 8px', borderRadius: 'var(--radius-full)', background: '#ede9fe', color: '#6d28d9', fontWeight: 700 }}>
            三年级上册 · 两级混合运算
          </span>
        </div>
        <div className={styles.labControls}>
          <span
            style={{
              fontSize: '0.78rem',
              fontWeight: 700,
              color: '#6d28d9',
              background: '#ede9fe',
              padding: '4px 10px',
              borderRadius: 'var(--radius-full)',
            }}
          >
            核心规则：先乘除后加减，小括号里最优先！
          </span>
        </div>
      </div>

      {/* Main SVG canvas */}
      <div className={styles.canvasWrapper} style={{ minHeight: '400px', padding: '16px' }}>
        {renderExpressionSVG()}
      </div>

      {/* Bottom control panel */}
      <div className={styles.sliderPanel}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', width: '100%' }}>
          {/* Expression pair selector */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '0.825rem', fontWeight: 600, color: '#64748b' }}>
              <HelpCircle size={13} style={{ verticalAlign: '-2px', marginRight: '4px' }} />
              选择对比算式组：
            </span>
            {EXPRESSION_PAIRS.map((pair, idx) => (
              <button
                key={idx}
                className={`${styles.controlBtn} ${pairIndex === idx ? styles.controlBtnActive : ''}`}
                onClick={() => handleSelectPair(idx)}
                style={{ fontSize: '0.75rem' }}
              >
                {`${pair.noParen} vs ${pair.withParen}`}
              </button>
            ))}
          </div>

          {/* Step controls */}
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
                <span>{isPlaying ? '暂停' : step === 0 ? '一键对比演示' : '继续演示'}</span>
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

              <button
                className="btn btn-secondary"
                onClick={handleWrongPath}
                style={{
                  padding: '8px 12px',
                  fontSize: '0.85rem',
                  background: '#fef9c3',
                  borderColor: '#eab308',
                  color: '#854d0e',
                }}
                title="尝试错误路径"
              >
                <span>🤷 从左往右算？</span>
              </button>
            </div>

            {/* Step progress pills */}
            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
              {STEP_LABELS.map((title, idx) => (
                <span
                  key={idx}
                  style={{
                    fontSize: '0.72rem',
                    padding: '3px 8px',
                    borderRadius: 'var(--radius-full)',
                    background: step === idx ? '#7c3aed' : '#f1f5f9',
                    color: step === idx ? '#ffffff' : '#64748b',
                    fontWeight: 600,
                  }}
                >
                  {idx + 1}. {title}
                </span>
              ))}
            </div>
          </div>

          {/* Checkmark when complete */}
          {step === 3 && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '6px 0' }}>
              <CheckCircle2 size={16} color="#16a34a" />
              <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#16a34a' }}>
                太棒了！你已经理解了小括号的魔法作用 — 它能改变运算顺序，让括号里的部分优先计算！
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}