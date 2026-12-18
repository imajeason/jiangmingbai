'use client';

import React, { useState, useEffect } from 'react';
import { Sparkles, Play, Pause, RotateCcw, ChevronRight, CheckCircle2 } from 'lucide-react';
import styles from '@/styles/animations.module.css';

interface DividePreset {
  dividend: number;
  divisor: number;
  quotient: number;
  label: string;
}

const DIVIDE_PRESETS: DividePreset[] = [
  { dividend: 7.65, divisor: 0.85, quotient: 9, label: '7.65 ÷ 0.85' },
  { dividend: 1.8, divisor: 0.25, quotient: 7.2, label: '1.8 ÷ 0.25' },
  { dividend: 5.4, divisor: 0.12, quotient: 45, label: '5.4 ÷ 0.12' },
  { dividend: 12.6, divisor: 0.28, quotient: 45, label: '12.6 ÷ 0.28' },
];

const STEP_TITLES = ['观察原式', '除数变整数', '同步移位求商'];

function getDecimalPlaces(n: number): number {
  const s = n.toString();
  const dotIdx = s.indexOf('.');
  if (dotIdx === -1) return 0;
  return s.length - dotIdx - 1;
}

export default function DivideByDecimalLab() {
  const [presetIndex, setPresetIndex] = useState<number>(0);
  const [step, setStep] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const current = DIVIDE_PRESETS[presetIndex];
  const { dividend, divisor, quotient } = current;
  const k = getDecimalPlaces(divisor);
  const multiplier = Math.pow(10, k);
  const newDividend = parseFloat((dividend * multiplier).toFixed(6));
  const newDivisor = parseFloat((divisor * multiplier).toFixed(6));

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isPlaying) {
      if (step < 2) {
        timer = setTimeout(() => {
          setStep((prev) => prev + 1);
        }, 2000);
      } else {
        setIsPlaying(false);
      }
    }
    return () => clearTimeout(timer);
  }, [isPlaying, step]);

  const handleNextStep = (): void => {
    setIsPlaying(false);
    setStep((prev) => (prev < 2 ? prev + 1 : 0));
  };

  const handleReset = (): void => {
    setIsPlaying(false);
    setStep(0);
  };

  // Build display strings for dividend with padding info
  const dividendStr = dividend.toString();
  const divisorStr = divisor.toString();
  const newDividendStr = newDividend.toString();
  const newDivisorStr = newDivisor.toString();

  // Check if padding zeros are needed (dividend has fewer decimal places than k)
  const dividendDecimals = getDecimalPlaces(dividend);
  const needsPadding = dividendDecimals < k;
  const padZeros = '0'.repeat(k - dividendDecimals);

  return (
    <div className={styles.labContainer}>
      {/* 顶部工具栏 */}
      <div className={styles.labToolbar}>
        <div className={styles.labTitle}>
          <Sparkles size={18} color="#2563eb" />
          <span>一个数除以小数：商不变搬移小数点</span>
          <span style={{ fontSize: '0.72rem', padding: '3px 8px', borderRadius: '9999px', background: '#dbeafe', color: '#1e40af', fontWeight: 600, marginLeft: '8px' }}>五年级上册 · 小数除法</span>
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
            核心方法：除数的小数点向右移几位，被除数也向右移几位（商不变）！
          </span>
        </div>
      </div>

      {/* 核心 SVG 实验工作台 */}
      <div className={styles.canvasWrapper} style={{ minHeight: '480px', padding: '16px' }}>
        <svg viewBox="0 0 720 430" width="100%" height="430" style={{ maxWidth: '720px' }}>
          <defs>
            <marker id="ddArrowRed" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
              <path d="M 0 0 L 8 4 L 0 8 Z" fill="#dc2626" />
            </marker>
            <marker id="ddArrowBlue" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
              <path d="M 0 0 L 8 4 L 0 8 Z" fill="#2563eb" />
            </marker>
            <filter id="greenGlow">
              <feDropShadow dx="0" dy="0" stdDeviation="3" floodColor="#22c55e" floodOpacity="0.7" />
            </filter>
          </defs>

          {/* 题目标题 */}
          <text x="360" y="28" textAnchor="middle" fontSize="28" fontWeight="900" fill="#0f172a" fontFamily="var(--font-mono)">
            {`${dividendStr} ÷ ${divisorStr} = ?`}
          </text>

          {/* 步骤说明 */}
          <text x="360" y="54" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1e40af">
            {step === 0 && '观察：除数是小数，不方便直接计算！'}
            {step === 1 && `把除数 ${divisorStr} 的小数点向右移动 ${k} 位变成整数 ${newDivisorStr}`}
            {step === 2 && `被除数也向右移 ${k} 位${needsPadding ? '（位数不够，末尾补 0）' : ''}，商不变！`}
          </text>

          {/* 竖式区域 */}
          <g transform="translate(140, 75)">
            {/* 除号框架 */}
            <rect x="0" y="0" width="440" height="200" rx="12" fill="#f8fafc" stroke={step >= 1 ? '#3b82f6' : '#cbd5e1'} strokeWidth="2" />

            {/* 除数位置 */}
            <text x="30" y="40" fontSize="14" fontWeight="700" fill="#64748b">除数：</text>
            {step === 0 && (
              <text x="90" y="42" fontSize="26" fontWeight="900" fill="#dc2626" fontFamily="var(--font-mono)">
                {divisorStr}
              </text>
            )}
            {step >= 1 && (
              <>
                {/* 划掉原除数 */}
                <text x="90" y="42" fontSize="26" fontWeight="900" fill="#94a3b8" fontFamily="var(--font-mono)" textDecoration="line-through">
                  {divisorStr}
                </text>
                {/* 新除数 */}
                <text x="220" y="42" fontSize="26" fontWeight="900" fill="#15803d" fontFamily="var(--font-mono)">
                  {newDivisorStr}
                </text>
              </>
            )}

            {/* 被除数位置 */}
            <text x="30" y="100" fontSize="14" fontWeight="700" fill="#64748b">被除数：</text>
            {step <= 1 && (
              <text x="90" y="102" fontSize="26" fontWeight="900" fill="#2563eb" fontFamily="var(--font-mono)">
                {dividendStr}
              </text>
            )}
            {step === 2 && (
              <>
                {/* 划掉原被除数 */}
                <text x="90" y="102" fontSize="26" fontWeight="900" fill="#94a3b8" fontFamily="var(--font-mono)" textDecoration="line-through">
                  {dividendStr}
                </text>
                {/* 新被除数 */}
                <text x="220" y="102" fontSize="26" fontWeight="900" fill="#15803d" fontFamily="var(--font-mono)">
                  {newDividendStr}
                </text>
              </>
            )}

            {/* 补零提示 */}
            {step === 2 && needsPadding && (
              <g>
                <rect x="340" y="85" width="70" height="28" rx="6" fill="#ecfdf5" stroke="#22c55e" strokeWidth="2" filter="url(#greenGlow)" />
                <text x="375" y="104" textAnchor="middle" fontSize="14" fontWeight="900" fill="#15803d">
                  补 {padZeros}
                </text>
              </g>
            )}

            {/* 商 */}
            {step === 2 && (
              <g>
                <line x1="30" y1="140" x2="410" y2="140" stroke="#3b82f6" strokeWidth="2" />
                <text x="30" y="175" fontSize="14" fontWeight="700" fill="#64748b">商：</text>
                <text x="90" y="178" fontSize="30" fontWeight="900" fill="#15803d" fontFamily="var(--font-mono)">
                  {quotient.toString()}
                </text>
                <g transform="translate(200, 160)">
                  <CheckCircle2 size={24} color="#22c55e" />
                  <text x="30" y="18" fontSize="14" fontWeight="700" fill="#15803d">商不变！</text>
                </g>
              </g>
            )}

            {/* 竖式除法框架 */}
            {step === 2 && (
              <g transform="translate(30, 125)">
                <line x1="60" y1="0" x2="60" y2="60" stroke="#334155" strokeWidth="2.5" />
                <line x1="60" y1="60" x2="380" y2="60" stroke="#334155" strokeWidth="2.5" />
              </g>
            )}
          </g>

          {/* 红色弧线箭头：除数小数点右移 */}
          {step >= 1 && (
            <g>
              <path
                d="M 200 95 C 240 70, 300 70, 360 95"
                fill="none"
                stroke="#dc2626"
                strokeWidth="2.5"
                strokeDasharray="6 4"
                markerEnd="url(#ddArrowRed)"
              >
                <animate attributeName="stroke-dashoffset" from="20" to="0" dur="1s" repeatCount="indefinite" />
              </path>
              <text x="280" y="68" textAnchor="middle" fontSize="12" fontWeight="900" fill="#dc2626">
                {`右移 ${k} 位`}
              </text>
            </g>
          )}

          {/* 蓝色弧线箭头：被除数小数点右移 */}
          {step >= 2 && (
            <g>
              <path
                d="M 200 155 C 240 130, 300 130, 360 155"
                fill="none"
                stroke="#2563eb"
                strokeWidth="2.5"
                strokeDasharray="6 4"
                markerEnd="url(#ddArrowBlue)"
              >
                <animate attributeName="stroke-dashoffset" from="20" to="0" dur="1s" repeatCount="indefinite" />
              </path>
              <text x="280" y="130" textAnchor="middle" fontSize="12" fontWeight="900" fill="#2563eb">
                {`同移 ${k} 位`}
              </text>
            </g>
          )}

          {/* 底部对比卡片 */}
          <g transform="translate(40, 310)">
            {step === 0 && (
              <g>
                <rect x="0" y="0" width="640" height="55" rx="10" fill="#fef2f2" stroke="#fca5a5" strokeWidth="2" />
                <text x="320" y="24" textAnchor="middle" fontSize="15" fontWeight="800" fill="#dc2626">
                  {`除以 ${divisorStr} 是小数，不好算！`}
                </text>
                <text x="320" y="44" textAnchor="middle" fontSize="12" fontWeight="700" fill="#991b1b">
                  想一想：能不能把除数变成整数？商不变定律帮大忙！
                </text>
              </g>
            )}
            {step === 1 && (
              <g>
                <rect x="0" y="0" width="640" height="55" rx="10" fill="#eff6ff" stroke="#93c5fd" strokeWidth="2" />
                <text x="320" y="24" textAnchor="middle" fontSize="15" fontWeight="800" fill="#1d4ed8">
                  {`除数 × ${multiplier} = ${newDivisorStr}（变成整数！）`}
                </text>
                <text x="320" y="44" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1e40af">
                  根据商不变定律：被除数也要乘以 {multiplier}，小数点同向移动 {k} 位！
                </text>
              </g>
            )}
            {step === 2 && (
              <g>
                <rect x="0" y="0" width="640" height="55" rx="10" fill="#ecfdf5" stroke="#22c55e" strokeWidth="2.5" />
                <text x="320" y="22" textAnchor="middle" fontSize="14" fontWeight="800" fill="#15803d">
                  {`除以 ${divisorStr} 难算 → 放大 ${multiplier} 倍变成 ${newDividendStr} ÷ ${newDivisorStr} = ${quotient}`}
                </text>
                <text x="320" y="44" textAnchor="middle" fontSize="13" fontWeight="900" fill="#166534">
                  {`商完全不变！${dividendStr} ÷ ${divisorStr} = ${quotientStr(quotient)}`}
                </text>
              </g>
            )}
          </g>

          {/* 完成星星 */}
          {step === 2 && (
            <g transform="translate(650, 380)">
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

      {/* 底部控制台与快捷题型预设 */}
      <div className={styles.sliderPanel}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', width: '100%' }}>
          {/* 经典预设题切换 */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '0.825rem', fontWeight: 600, color: '#64748b' }}>
              切换经典题型：
            </span>
            {DIVIDE_PRESETS.map((p, idx) => (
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
                  if (step >= 2) setStep(0);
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
                <span>下一步 (步骤 {step + 1} / 3)</span>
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

            {/* 步骤进度胶囊 */}
            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
              {STEP_TITLES.map((title, idx) => (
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
        </div>
      </div>
    </div>
  );
}

function quotientStr(n: number): string {
  return n.toString();
}