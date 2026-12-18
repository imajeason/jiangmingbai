'use client';

import React, { useState, useEffect } from 'react';
import { Sparkles, Play, Pause, RotateCcw, ChevronRight, CheckCircle2 } from 'lucide-react';
import styles from '@/styles/animations.module.css';

interface CapsuleItem {
  total: number;
  divisor: number;
  quotient: number;
  mnemonic: string;
  isSquare: boolean;
}

const CAPSULES: CapsuleItem[] = [
  { total: 56, divisor: 8, quotient: 7, mnemonic: '七八五十六', isSquare: false },
  { total: 63, divisor: 7, quotient: 9, mnemonic: '七九六十三', isSquare: false },
  { total: 72, divisor: 9, quotient: 8, mnemonic: '八九七十二', isSquare: false },
  { total: 48, divisor: 8, quotient: 6, mnemonic: '六八四十八', isSquare: false },
  { total: 81, divisor: 9, quotient: 9, mnemonic: '九九八十一', isSquare: true },
];

const STEP_LABELS = ['锁定除数', '变身乘法', '召唤口诀'];

export default function QuotientTable79Lab() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [step, setStep] = useState(-1);
  const [isPlaying, setIsPlaying] = useState(false);

  const capsule = CAPSULES[selectedIdx];

  useEffect(() => {
    if (!isPlaying) return;
    if (step >= 2) {
      setIsPlaying(false);
      return;
    }
    const timer = setTimeout(() => setStep((s) => s + 1), 1400);
    return () => clearTimeout(timer);
  }, [isPlaying, step]);

  const handleSelect = (idx: number) => {
    setSelectedIdx(idx);
    setStep(-1);
    setIsPlaying(false);
  };

  const handlePlay = () => {
    if (step >= 2) {
      setStep(0);
      setIsPlaying(true);
    } else {
      if (step < 0) setStep(0);
      setIsPlaying(true);
    }
  };

  const handleNext = () => {
    setIsPlaying(false);
    if (step < 2) setStep((s) => s + 1);
  };

  const handleReset = () => {
    setStep(-1);
    setIsPlaying(false);
  };

  return (
    <div className={styles.labContainer}>
      <div className={styles.labToolbar}>
        <Sparkles size={20} color="#FF6B35" />
        <span style={{ fontWeight: 700, fontSize: 17 }}>
          {'用7～9的乘法口诀求商'}
        </span>
      </div>

      {/* Capsule selector */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 10, justifyContent: 'center' }}>
        {CAPSULES.map((c, i) => (
          <button
            key={i}
            onClick={() => handleSelect(i)}
            className={i === selectedIdx ? styles.controlBtnActive : styles.controlBtn}
            style={{
              background: i === selectedIdx ? '#FF6B35' : '#FFF',
              color: i === selectedIdx ? '#FFF' : '#333',
              border: c.isSquare ? '2px solid #E91E63' : '2px solid #ddd',
              borderRadius: 20,
              padding: '6px 14px',
              fontWeight: 700,
              fontSize: 15,
              cursor: 'pointer',
            }}
          >
            {c.total} {'÷'} {c.divisor}
            {c.isSquare ? ' ★' : ''}
          </button>
        ))}
      </div>

      <div className={styles.canvasWrapper}>
        <svg viewBox="0 0 720 420" width="100%" style={{ background: '#F8FBFF', borderRadius: 12, border: '2px solid #B3D4FC' }}>
          {/* Background decoration */}
          <rect x={15} y={15} width={690} height={390} rx={10} fill="url(#bgGrad)" />
          <defs>
            <linearGradient id="bgGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#E8F4FD" />
              <stop offset="100%" stopColor="#FFF5EE" />
            </linearGradient>
          </defs>

          {/* Title bar */}
          <rect x={30} y={20} width={660} height={40} rx={8} fill="#FF6B35" opacity={0.9} />
          <text x={360} y={47} textAnchor="middle" fill="#FFF" fontSize={20} fontWeight={700}>
            {'求商三步法 —— '}
            {capsule.total + ' ÷ ' + capsule.divisor}
          </text>

          {/* Step indicator */}
          <g>
            {STEP_LABELS.map((label, i) => {
              const cx = 180 + i * 180;
              const active = step >= i;
              return (
                <g key={i}>
                  <circle cx={cx} cy={85} r={14} fill={active ? '#4CAF50' : '#CCC'} />
                  {active ? (
                    <text x={cx} y={90} textAnchor="middle" fill="#FFF" fontSize={13} fontWeight={700}>
                      ✓
                    </text>
                  ) : (
                    <text x={cx} y={90} textAnchor="middle" fill="#FFF" fontSize={12} fontWeight={700}>
                      {i + 1}
                    </text>
                  )}
                  <text x={cx} y={112} textAnchor="middle" fill={active ? '#4CAF50' : '#999'} fontSize={13} fontWeight={600}>
                    {label}
                  </text>
                  {i < 2 && (
                    <line x1={cx + 20} y1={85} x2={cx + 160} y2={85} stroke={step >= i ? '#4CAF50' : '#DDD'} strokeWidth={3} />
                  )}
                </g>
              );
            })}
          </g>

          {/* STEP -1: Initial prompt */}
          {step < 0 && (
            <g>
              <rect x={120} y={140} width={480} height={100} rx={16} fill="#FFF" stroke="#FFB74D" strokeWidth={3} />
              <text x={360} y={185} textAnchor="middle" fill="#E65100" fontSize={28} fontWeight={700}>
                {capsule.total + ' ÷ ' + capsule.divisor + ' = ?'}
              </text>
              <text x={360} y={220} textAnchor="middle" fill="#666" fontSize={16}>
                {'点击「播放」或「下一步」开始求商！'}
              </text>
            </g>
          )}

          {/* STEP 0: Lock the divisor */}
          {step === 0 && (
            <g>
              {/* Left hint panel */}
              <rect x={30} y={140} width={280} height={250} rx={14} fill="#FFF3E0" stroke="#FFB74D" strokeWidth={2} />
              <text x={170} y={175} textAnchor="middle" fill="#E65100" fontSize={18} fontWeight={700}>
                {'🔒 先锁定除数'}
              </text>
              <rect x={60} y={195} width={220} height={60} rx={10} fill="#FFF" stroke="#FF9800" strokeWidth={2} />
              <text x={170} y={233} textAnchor="middle" fill="#333" fontSize={24} fontWeight={700}>
                {capsule.total + ' ÷ '}
                <tspan fill="#E91E63" fontWeight={800}>{capsule.divisor}</tspan>
                {' = ?'}
              </text>
              {/* Highlight circle on divisor */}
              <circle cx={225} cy={225} r={22} fill="none" stroke="#E91E63" strokeWidth={3} strokeDasharray="6 3">
                <animate attributeName="r" values="20;24;20" dur="1.2s" repeatCount="indefinite" />
              </circle>
              <rect x={55} y={275} width={230} height={90} rx={10} fill="#FFFDE7" stroke="#FBC02D" strokeWidth={1.5} />
              <text x={170} y={305} textAnchor="middle" fill="#795548" fontSize={14}>
                {'除数 '}
                <tspan fill="#E91E63" fontWeight={700}>{capsule.divisor}</tspan>
                {' 是我们要找的'}
              </text>
              <text x={170} y={330} textAnchor="middle" fill="#795548" fontSize={14}>
                {'关键数字！记住它哦～'}
              </text>
              <text x={170} y={355} textAnchor="middle" fill="#999" fontSize={12}>
                {'（点击下一步继续）'}
              </text>

              {/* Right area: division visual */}
              <rect x={340} y={140} width={360} height={250} rx={14} fill="#E3F2FD" stroke="#90CAF9" strokeWidth={2} />
              <text x={520} y={175} textAnchor="middle" fill="#1565C0" fontSize={16} fontWeight={600}>
                {'除法算式'}
              </text>
              {/* Show groups being divided */}
              {Array.from({ length: Math.min(capsule.divisor, 9) }).map((_, i) => (
                <g key={i}>
                  <rect x={370 + i * 36} y={200} width={28} height={28} rx={4} fill="#42A5F5" opacity={0.7} />
                  <text x={384 + i * 36} y={220} textAnchor="middle" fill="#FFF" fontSize={11} fontWeight={700}>
                    {capsule.divisor}
                  </text>
                </g>
              ))}
              <text x={520} y={260} textAnchor="middle" fill="#1565C0" fontSize={14}>
                {'把 ' + capsule.total + ' 平均分成 ' + capsule.divisor + ' 份'}
              </text>
              <text x={520} y={290} textAnchor="middle" fill="#E91E63" fontSize={20} fontWeight={700}>
                {'每份是多少？'}
              </text>
              {/* Question mark animation */}
              <text x={520} y={340} textAnchor="middle" fill="#FF6B35" fontSize={36} fontWeight={800}>
                ?
                <animate attributeName="opacity" values="1;0.3;1" dur="1s" repeatCount="indefinite" />
              </text>
            </g>
          )}

          {/* STEP 1: Transform to multiplication + dot array */}
          {step === 1 && (
            <g>
              {/* Left panel: transform */}
              <rect x={30} y={140} width={320} height={250} rx={14} fill="#E8F5E9" stroke="#81C784" strokeWidth={2} />
              <text x={190} y={175} textAnchor="middle" fill="#2E7D32" fontSize={18} fontWeight={700}>
                {'🔄 变身乘法！'}
              </text>
              {/* Division form */}
              <rect x={60} y={195} width={260} height={45} rx={8} fill="#FFF" stroke="#CCC" strokeWidth={1.5} />
              <text x={190} y={224} textAnchor="middle" fill="#999" fontSize={18}>
                {capsule.total + ' ÷ ' + capsule.divisor + ' = ?'}
              </text>
              {/* Arrow */}
              <text x={190} y={260} textAnchor="middle" fill="#FF6B35" fontSize={22}>
                ↓
              </text>
              {/* Multiplication form */}
              <rect x={60} y={270} width={260} height={50} rx={8} fill="#FFF" stroke="#4CAF50" strokeWidth={2.5} />
              <text x={190} y={302} textAnchor="middle" fill="#333" fontSize={20} fontWeight={700}>
                <tspan fill="#E91E63">{capsule.divisor}</tspan>
                {' × ('}
                <tspan fill="#FF6B35">?</tspan>
                {') = '}
                <tspan fill="#2196F3">{capsule.total}</tspan>
              </text>
              <text x={190} y={370} textAnchor="middle" fill="#666" fontSize={13}>
                {'除数 × 商 = 被除数'}
              </text>
            </g>
          )}

          {/* STEP 1 right: dot array (quotient rows × divisor columns) */}
          {step === 1 && (
            <g>
              <rect x={370} y={140} width={330} height={250} rx={14} fill="#FFF8E1" stroke="#FFD54F" strokeWidth={2} />
              <text x={535} y={168} textAnchor="middle" fill="#F57F17" fontSize={15} fontWeight={700}>
                {'彩色点阵：' + capsule.quotient + ' 行 × ' + capsule.divisor + ' 列'}
              </text>
              {/* Draw dot array */}
              {(() => {
                const rows = capsule.quotient;
                const cols = capsule.divisor;
                const dotR = Math.min(8, Math.floor(Math.min(260 / rows, 280 / cols) / 2));
                const gapX = Math.min(30, Math.floor(280 / cols));
                const gapY = Math.min(30, Math.floor(190 / rows));
                const startX = 535 - ((cols - 1) * gapX) / 2;
                const startY = 195;
                const colors = ['#E91E63', '#9C27B0', '#3F51B5', '#2196F3', '#009688', '#4CAF50', '#FF9800', '#FF5722', '#795548'];
                return Array.from({ length: rows }).map((_, r) =>
                  Array.from({ length: cols }).map((_, c) => (
                    <circle
                      key={r + '-' + c}
                      cx={startX + c * gapX}
                      cy={startY + r * gapY}
                      r={dotR}
                      fill={colors[r % colors.length]}
                      opacity={0.85}
                    >
                      <animate attributeName="opacity" from="0" to="0.85" dur="0.3s" begin={((r * cols + c) * 0.02) + 's'} fill="freeze" />
                    </circle>
                  ))
                );
              })()}
              {/* Row label */}
              <text x={400} y={195 + ((capsule.quotient - 1) * Math.min(30, Math.floor(190 / capsule.quotient))) / 2 + 5} textAnchor="middle" fill="#E91E63" fontSize={13} fontWeight={700}>
                {capsule.quotient + '行'}
              </text>
              {/* Column label */}
              <text x={535} y={400} textAnchor="middle" fill="#2196F3" fontSize={13} fontWeight={700}>
                {capsule.divisor + '列'}
              </text>
            </g>
          )}

          {/* STEP 2: Summon the mnemonic */}
          {step === 2 && (
            <g>
              {/* Big mnemonic card */}
              <rect x={100} y={135} width={520} height={80} rx={16} fill="#FFF" stroke="#FF6B35" strokeWidth={4}>
                <animate attributeName="stroke-width" values="4;6;4" dur="1s" repeatCount="indefinite" />
              </rect>
              <text x={360} y={172} textAnchor="middle" fill="#E65100" fontSize={14} fontWeight={600}>
                {'✨ 口诀大揭秘 ✨'}
              </text>
              <text x={360} y={200} textAnchor="middle" fill="#D32F2F" fontSize={28} fontWeight={800}>
                {capsule.mnemonic}
              </text>

              {/* Formula family */}
              <rect x={60} y={230} width={600} height={155} rx={14} fill="#E8F5E9" stroke="#66BB6A" strokeWidth={2} />
              <text x={360} y={258} textAnchor="middle" fill="#2E7D32" fontSize={16} fontWeight={700}>
                {'📝 口诀算式家族'}
              </text>

              {capsule.isSquare ? (
                /* Square number: only 1 multiplication + 1 division */
                <g>
                  <rect x={120} y={275} width={480} height={35} rx={6} fill="#FFF" stroke="#4CAF50" strokeWidth={1.5} />
                  <text x={360} y={298} textAnchor="middle" fill="#333" fontSize={17} fontWeight={600}>
                    {capsule.divisor + ' × ' + capsule.quotient + ' = ' + capsule.total}
                  </text>
                  <rect x={120} y={318} width={480} height={35} rx={6} fill="#FFF" stroke="#2196F3" strokeWidth={1.5} />
                  <text x={360} y={341} textAnchor="middle" fill="#333" fontSize={17} fontWeight={600}>
                    {capsule.total + ' ÷ ' + capsule.divisor + ' = ' + capsule.quotient}
                  </text>
                  {/* Special note */}
                  <rect x={100} y={362} width={520} height={28} rx={6} fill="#FFF3E0" />
                  <text x={360} y={382} textAnchor="middle" fill="#E65100" fontSize={14} fontWeight={700}>
                    {'⚠️ 两个因数相同，只能写 1 道乘法 + 1 道除法！'}
                  </text>
                </g>
              ) : (
                /* Normal: 2 multiplications + 2 divisions */
                <g>
                  <rect x={80} y={270} width={260} height={30} rx={5} fill="#FFF" stroke="#4CAF50" strokeWidth={1.5} />
                  <text x={210} y={291} textAnchor="middle" fill="#333" fontSize={15} fontWeight={600}>
                    {capsule.divisor + ' × ' + capsule.quotient + ' = ' + capsule.total}
                  </text>
                  <rect x={380} y={270} width={260} height={30} rx={5} fill="#FFF" stroke="#4CAF50" strokeWidth={1.5} />
                  <text x={510} y={291} textAnchor="middle" fill="#333" fontSize={15} fontWeight={600}>
                    {capsule.quotient + ' × ' + capsule.divisor + ' = ' + capsule.total}
                  </text>
                  <rect x={80} y={308} width={260} height={30} rx={5} fill="#FFF" stroke="#2196F3" strokeWidth={1.5} />
                  <text x={210} y={329} textAnchor="middle" fill="#333" fontSize={15} fontWeight={600}>
                    {capsule.total + ' ÷ ' + capsule.divisor + ' = ' + capsule.quotient}
                  </text>
                  <rect x={380} y={308} width={260} height={30} rx={5} fill="#FFF" stroke="#2196F3" strokeWidth={1.5} />
                  <text x={510} y={329} textAnchor="middle" fill="#333" fontSize={15} fontWeight={600}>
                    {capsule.total + ' ÷ ' + capsule.quotient + ' = ' + capsule.divisor}
                  </text>
                  {/* Answer highlight */}
                  <rect x={140} y={348} width={440} height={28} rx={6} fill="#C8E6C9" />
                  <CheckCircle2 size={16} color="#2E7D32" x={150} y={352} />
                  <text x={360} y={368} textAnchor="middle" fill="#2E7D32" fontSize={15} fontWeight={700}>
                    {'所以 ' + capsule.total + ' ÷ ' + capsule.divisor + ' = ' + capsule.quotient + ' ✓'}
                  </text>
                </g>
              )}
            </g>
          )}

          {/* STEP 1 continued: show dot array on right side when step===1 */}
          {step === 1 && (
            <g>
              {/* Already rendered above in the right panel section */}
            </g>
          )}
        </svg>
      </div>

      {/* Control buttons below SVG */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 10, justifyContent: 'center' }}>
        {isPlaying ? (
          <button
            className={styles.controlBtnActive}
            onClick={() => setIsPlaying(false)}
            style={{ background: '#FF9800', color: '#FFF', border: 'none', borderRadius: 8, padding: '8px 18px', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}
          >
            <Pause size={16} />
            {'暂停'}
          </button>
        ) : (
          <button
            className={styles.controlBtn}
            onClick={handlePlay}
            style={{ background: '#4CAF50', color: '#FFF', border: 'none', borderRadius: 8, padding: '8px 18px', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}
          >
            <Play size={16} />
            {'播放'}
          </button>
        )}

        <button
          className={styles.controlBtn}
          onClick={handleNext}
          disabled={step >= 2}
          style={{
            background: step >= 2 ? '#CCC' : '#2196F3',
            color: '#FFF',
            border: 'none',
            borderRadius: 8,
            padding: '8px 18px',
            fontWeight: 700,
            cursor: step >= 2 ? 'default' : 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: 6,
          }}
        >
          <ChevronRight size={16} />
          {'下一步'}
        </button>

        <button
          className={styles.controlBtn}
          onClick={handleReset}
          style={{ background: '#F44336', color: '#FFF', border: 'none', borderRadius: 8, padding: '8px 18px', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}
        >
          <RotateCcw size={16} />
          {'重置'}
        </button>
      </div>

      {/* Step description */}
      <div style={{ marginTop: 8, padding: '8px 14px', background: '#FFFDE7', borderRadius: 8, border: '1px solid #FBC02D', fontSize: 14, color: '#5D4037', textAlign: 'center' }}>
        {step < 0 && '👆 选择一道题，然后点击「播放」或「下一步」开始学习求商三步法！'}
        {step === 0 && '第 1 步：锁定除数 —— 找到除法算式中的除数，它是解题的关键！'}
        {step === 1 && '第 2 步：变身乘法 —— 把除法变成「除数 × ? = 被除数」，用点阵帮你理解！'}
        {step === 2 && (
          capsule.isSquare
            ? '第 3 步：' + capsule.mnemonic + '！注意平方数的口诀只能写一道乘法和一道除法哦～'
            : '第 3 步：' + capsule.mnemonic + '！所以商就是 ' + capsule.quotient + '，太棒了！'
        )}
      </div>
    </div>
  );
}