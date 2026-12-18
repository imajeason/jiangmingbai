'use client';

import React, { useState, useEffect } from 'react';
import { Sparkles, Play, Pause, RotateCcw, ChevronRight, Gift } from 'lucide-react';
import styles from '@/styles/animations.module.css';

interface RmbPreset {
  amount: number; // 目标金额（元）
  label: string;
}

const RMB_PRESETS: RmbPreset[] = [
  { amount: 5, label: '凑出 5 元' },
  { amount: 10, label: '凑出 10 元' },
  { amount: 20, label: '凑出 20 元' },
  { amount: 50, label: '凑出 50 元' },
];

// 人民币面额（元）
const DENOMINATIONS = [1, 5, 10, 20, 50, 100];

const DENOM_COLORS: Record<number, { fill: string; stroke: string; text: string }> = {
  1: { fill: '#dcfce7', stroke: '#22c55e', text: '#15803d' },
  5: { fill: '#dbeafe', stroke: '#3b82f6', text: '#1d4ed8' },
  10: { fill: '#fef3c7', stroke: '#f59e0b', text: '#b45309' },
  20: { fill: '#fae8ff', stroke: '#a855f7', text: '#7e22ce' },
  50: { fill: '#ffedd5', stroke: '#f97316', text: '#c2410c' },
  100: { fill: '#fee2e2', stroke: '#ef4444', text: '#b91c1c' },
};

const STEP_TITLES = ['认识面额', '从大到小试', '凑出目标金额', '付钱与找零'];

export default function RmbLab() {
  const [presetIndex, setPresetIndex] = useState<number>(0);
  const [step, setStep] = useState<number>(0); // 0: 认识, 1: 试凑, 2: 凑成, 3: 付钱找零
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const current = RMB_PRESETS[presetIndex];
  const target = current.amount;

  // 贪心凑钱：从大到小
  const greedy = (amount: number): number[] => {
    const used: number[] = [];
    let rest = amount;
    for (const d of [...DENOMINATIONS].reverse()) {
      while (rest >= d) {
        used.push(d);
        rest -= d;
      }
    }
    return used;
  };

  const usedNotes = greedy(target);
  const payAmount = 100; // 付 100 元
  const change = payAmount - target;

  // 自动播放推导演示
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isPlaying) {
      if (step < 3) {
        timer = setTimeout(() => {
          setStep((prev) => prev + 1);
        }, 1700);
      } else {
        setIsPlaying(false);
      }
    }
    return () => clearTimeout(timer);
  }, [isPlaying, step]);

  const handleNextStep = () => {
    setIsPlaying(false);
    setStep((prev) => (prev < 3 ? prev + 1 : 0));
  };

  const handleReset = () => {
    setIsPlaying(false);
    setStep(0);
  };

  return (
    <div className={styles.labContainer}>
      {/* 顶部工具栏 */}
      <div className={styles.labToolbar}>
        <div className={styles.labTitle}>
          <Sparkles size={18} color="#2563eb" />
          <span>认识人民币实验室：认面额、凑钱、付钱找零</span>
          <span className="badge badge-blue">一年级下册 · 人民币的认识</span>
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
            核心口诀：从大面额开始凑，凑够为止；付多少、找多少！
          </span>
        </div>
      </div>

      {/* 核心 SVG 实验工作台 */}
      <div className={styles.canvasWrapper} style={{ minHeight: '430px', padding: '16px' }}>
        <svg viewBox="0 0 720 370" width="100%" height="370" style={{ maxWidth: '720px' }}>
          {/* 题目标题 */}
          <text
            x="360"
            y="26"
            textAnchor="middle"
            fontSize="26"
            fontWeight="900"
            fill="#0f172a"
            fontFamily="var(--font-mono)"
          >
            {`凑出 ${target} 元`}
          </text>
          <text x="360" y="52" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1e40af">
            {`目标：用人民币面额凑出 ${target} 元，付 100 元应找回 ${change} 元`}
          </text>

          {/* 左侧：人民币面额展示 */}
          <g transform="translate(40, 80)">
            <rect x="0" y="0" width="300" height="150" rx="8" fill="#f8fafc" stroke="#3b82f6" strokeWidth="2" />
            <text x="150" y="-8" textAnchor="middle" fontSize="13" fontWeight="800" fill="#2563eb">
              人民币面额（元）
            </text>
            {DENOMINATIONS.map((d, idx) => {
              const col = idx % 3;
              const row = Math.floor(idx / 3);
              const x = 16 + col * 96;
              const y = 14 + row * 66;
              const c = DENOM_COLORS[d];
              const highlight = step >= 1 && usedNotes.includes(d);
              return (
                <g key={d}>
                  <rect
                    x={x}
                    y={y}
                    width="84"
                    height="52"
                    rx="6"
                    fill={highlight ? c.fill : '#ffffff'}
                    stroke={highlight ? c.stroke : '#cbd5e1'}
                    strokeWidth={highlight ? 2.5 : 1.5}
                  />
                  <text x={x + 42} y={y + 24} textAnchor="middle" fontSize="16" fontWeight="900" fill={c.text} fontFamily="var(--font-mono)">
                    {d}
                  </text>
                  <text x={x + 42} y={y + 42} textAnchor="middle" fontSize="10" fontWeight="700" fill={c.text}>
                    {d === 1 ? '壹元' : d === 5 ? '伍元' : d === 10 ? '拾元' : d === 20 ? '贰拾元' : d === 50 ? '伍拾元' : '壹佰元'}
                  </text>
                </g>
              );
            })}
          </g>

          {/* 右侧：凑钱结果 */}
          <g transform="translate(400, 80)">
            <rect x="0" y="0" width="280" height="150" rx="8" fill="#fffbeb" stroke="#f59e0b" strokeWidth="2" />
            <text x="140" y="-8" textAnchor="middle" fontSize="13" fontWeight="800" fill="#b45309">
              凑钱方案（从大到小）
            </text>
            {step >= 2 ? (
              <>
                {usedNotes.map((d, idx) => {
                  const c = DENOM_COLORS[d];
                  const y = 16 + idx * 26;
                  return (
                    <g key={idx}>
                      <rect x="20" y={y} width="70" height="22" rx="4" fill={c.fill} stroke={c.stroke} strokeWidth="1.5" />
                      <text x="55" y={y + 15} textAnchor="middle" fontSize="12" fontWeight="900" fill={c.text} fontFamily="var(--font-mono)">
                        {d} 元
                      </text>
                      <text x="110" y={y + 15} fontSize="11" fontWeight="700" fill="#92400e">
                        {idx === 0 ? '最大面额先用' : '继续凑'}
                      </text>
                    </g>
                  );
                })}
                <text x="140" y={16 + usedNotes.length * 26 + 16} textAnchor="middle" fontSize="14" fontWeight="900" fill="#15803d" fontFamily="var(--font-mono)">
                  {`合计：${usedNotes.join(' + ')} = ${target} 元 ✓`}
                </text>
              </>
            ) : (
              <text x="140" y="80" textAnchor="middle" fontSize="13" fontWeight="700" fill="#94a3b8">
                {step === 1 ? '从最大的面额开始试……' : '先认识面额，再学凑钱'}
              </text>
            )}
          </g>

          {/* 底部结论区：付钱与找零 */}
          <g transform="translate(120, 255)">
            {step === 3 && (
              <g>
                <rect x="0" y="0" width="480" height="52" rx="10" fill="#ecfdf5" stroke="#22c55e" strokeWidth="2.5" />
                <text x="240" y="26" textAnchor="middle" fontSize="16" fontWeight="900" fill="#15803d" fontFamily="var(--font-mono)">
                  {`付 100 元 − ${target} 元 = 找回 ${change} 元`}
                </text>
                <text x="240" y="44" textAnchor="middle" fontSize="12" fontWeight="700" fill="#166534">
                  {`找零口诀：应付多少给多少，找回多少数一数；100 − ${target} = ${change}`}
                </text>
              </g>
            )}
            {step < 3 && (
              <g>
                <rect x="0" y="0" width="480" height="52" rx="10" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1.5" />
                <text x="240" y="32" textAnchor="middle" fontSize="14" fontWeight="700" fill="#64748b">
                  {step === 0
                    ? '想一想：人民币有哪些面额？1 元、5 元、10 元、20 元、50 元、100 元。'
                    : step === 1
                      ? '看！从最大的面额开始凑，能最快凑够目标金额！'
                      : `凑成了！${target} 元 = ${usedNotes.join(' + ')}。接下来学付钱找零！`}
                </text>
              </g>
            )}
          </g>

          {/* 星星奖励（完成时） */}
          {step === 3 && (
            <g transform="translate(640, 300)">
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
              <Gift size={13} style={{ verticalAlign: '-2px', marginRight: '4px' }} />
              切换经典题型：
            </span>
            {RMB_PRESETS.map((p, idx) => (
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
                  if (step >= 3) setStep(0);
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