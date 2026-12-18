'use client';

import React, { useState, useEffect } from 'react';
import { Sparkles, Play, Pause, RotateCcw, ChevronRight, CheckCircle2 } from 'lucide-react';
import styles from '@/styles/animations.module.css';

const PRESETS = [
  { left: 1000, right: 999, label: '1000 vs 999' },
  { left: 3420, right: 3290, label: '3420 vs 3290' },
  { left: 5086, right: 5068, label: '5086 vs 5068' },
  { left: 899, right: 1002, label: '899 vs 1002' },
];

function getDigits(n: number): number[] {
  const s = String(n);
  return [0, 0, 0, 0].map((_, i) => (i < 4 - s.length ? 0 : Number(s[i - (4 - s.length)])));
}

function getDigitCount(n: number): number {
  return String(n).length;
}

function findDecidingPos(left: number, right: number): number | null {
  const ld = getDigits(left);
  const rd = getDigits(right);
  for (let i = 0; i < 4; i++) {
    if (ld[i] !== rd[i]) return i;
  }
  return null;
}

function getComparisonSymbol(left: number, right: number): string {
  if (left > right) return '>';
  if (left < right) return '<';
  return '=';
}

export default function CompareNumbers10000Lab() {
  const [leftNum, setLeftNum] = useState(1000);
  const [rightNum, setRightNum] = useState(999);
  const [step, setStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [activePreset, setActivePreset] = useState(0);
  const [customLeft, setCustomLeft] = useState('1000');
  const [customRight, setCustomRight] = useState('999');

  const leftDigits = getDigits(leftNum);
  const rightDigits = getDigits(rightNum);
  const leftCount = getDigitCount(leftNum);
  const rightCount = getDigitCount(rightNum);
  const decidingPos = findDecidingPos(leftNum, rightNum);
  const symbol = getComparisonSymbol(leftNum, rightNum);

  useEffect(() => {
    if (!isPlaying) return;
    if (step >= 3) { setIsPlaying(false); return; }
    const timer = setTimeout(() => setStep((s) => Math.min(s + 1, 3)), 1200);
    return () => clearTimeout(timer);
  }, [isPlaying, step]);

  const handlePreset = (idx: number) => {
    setActivePreset(idx);
    setLeftNum(PRESETS[idx].left);
    setRightNum(PRESETS[idx].right);
    setCustomLeft(String(PRESETS[idx].left));
    setCustomRight(String(PRESETS[idx].right));
    setStep(0);
    setIsPlaying(false);
  };

  const handleRandom = () => {
    const l = Math.floor(Math.random() * 9000) + 100;
    let r: number;
    do { r = Math.floor(Math.random() * 9000) + 100; } while (r === l);
    setLeftNum(l);
    setRightNum(r);
    setCustomLeft(String(l));
    setCustomRight(String(r));
    setActivePreset(-1);
    setStep(0);
    setIsPlaying(false);
  };

  const handleReset = () => { setStep(0); setIsPlaying(false); };
  const handlePlay = () => { if (step >= 3) setStep(0); setIsPlaying(true); };
  const handleNext = () => { setStep((s) => Math.min(s + 1, 3)); };

  const applyCustom = () => {
    const l = parseInt(customLeft, 10);
    const r = parseInt(customRight, 10);
    if (!isNaN(l) && l >= 0 && l <= 9999 && !isNaN(r) && r >= 0 && r <= 9999) {
      setLeftNum(l);
      setRightNum(r);
      setActivePreset(-1);
      setStep(0);
      setIsPlaying(false);
    }
  };

  const colX = [235, 325, 415, 505];
  const headerY = 68;
  const leftRowY = 120;
  const rightRowY = 175;
  const cellW = 72;
  const cellH = 42;

  const digitCountLabelY = 230;
  const balanceY = 310;
  const resultY = 385;

  const renderDigitCell = (x: number, y: number, digit: number, isLeadingZero: boolean, highlight: boolean) => {
    const fill = highlight ? '#FF6B6B' : isLeadingZero ? '#E8E8E8' : '#4ECDC4';
    const textColor = highlight ? '#fff' : isLeadingZero ? '#999' : '#fff';
    return (
      <g key={`cell-${x}-${y}`}>
        <rect x={x - cellW / 2} y={y - cellH / 2} width={cellW} height={cellH} rx={8} fill={fill} stroke={highlight ? '#E74C3C' : '#333'} strokeWidth={highlight ? 3 : 1.5} />
        <text x={x} y={y + 1} textAnchor="middle" dominantBaseline="central" fontSize={22} fontWeight="bold" fill={textColor}>
          {isLeadingZero ? '' : digit}
        </text>
      </g>
    );
  };

  const renderBalance = () => {
    if (step < 3) return null;
    const leftHeavier = leftNum > rightNum;
    const tiltAngle = leftNum === rightNum ? 0 : leftHeavier ? -8 : 8;
    const cx = 360;
    const cy = balanceY;

    return (
      <g>
        <line x1={cx} y1={cy + 25} x2={cx} y2={cy + 45} stroke="#666" strokeWidth={3} />
        <polygon points={`${cx - 8},${cy + 45} ${cx + 8},${cy + 45} ${cx},${cy + 35}`} fill="#666" />
        <g transform={`rotate(${tiltAngle}, ${cx}, ${cy})`}>
          <line x1={cx - 100} y1={cy} x2={cx + 100} y2={cy} stroke="#8B4513" strokeWidth={4} strokeLinecap="round" />
          <g>
            <line x1={cx - 100} y1={cy} x2={cx - 100} y2={cy + 15} stroke="#8B4513" strokeWidth={2} />
            <rect x={cx - 120} y={cy + 15} width={40} height={20} rx={4} fill={leftHeavier ? '#FF6B6B' : '#ddd'} stroke="#8B4513" strokeWidth={1.5} />
            <text x={cx - 100} y={cy + 27} textAnchor="middle" dominantBaseline="central" fontSize={10} fill="#333">{leftNum}</text>
          </g>
          <g>
            <line x1={cx + 100} y1={cy} x2={cx + 100} y2={cy + 15} stroke="#8B4513" strokeWidth={2} />
            <rect x={cx + 80} y={cy + 15} width={40} height={20} rx={4} fill={!leftHeavier && leftNum !== rightNum ? '#FF6B6B' : '#ddd'} stroke="#8B4513" strokeWidth={1.5} />
            <text x={cx + 100} y={cy + 27} textAnchor="middle" dominantBaseline="central" fontSize={10} fill="#333">{rightNum}</text>
          </g>
        </g>
      </g>
    );
  };

  const getStepDescription = () => {
    if (step === 0) return '👀 把两个数放进数位表，对齐每一位！';
    if (step === 1) {
      if (leftCount !== rightCount) {
        return `⚡ 第一关：比位数！${leftNum}是${leftCount}位数，${rightNum}是${rightCount}位数。位数多的数更大！`;
      }
      return '👀 第一关：位数相同，进入第二关逐位比较！';
    }
    if (step === 2) {
      if (leftCount !== rightCount) {
        const bigger = leftCount > rightCount ? leftNum : rightNum;
        return `🏆 ${bigger}的位数更多，所以${bigger}更大！不用逐位比较啦！`;
      }
      if (decidingPos !== null) {
        const posNames = ['个位', '十位', '百位', '千位'];
        const posName = posNames[3 - decidingPos];
        return `⚔️ 第二关：${posName}上 ${leftDigits[decidingPos]} vs ${rightDigits[decidingPos]}，${leftDigits[decidingPos] > rightDigits[decidingPos] ? leftDigits[decidingPos] + '大' : rightDigits[decidingPos] + '大'}！这一位决出胜负！`;
      }
      return '🤝 两个数完全一样大！';
    }
    if (step === 3) {
      const ruleText = leftCount !== rightCount ? '位数不同先比位数，位数多的数更大！' : '位数相同从最高位开始逐位比较，直到比出大小！';
      return `🎉 ${leftNum} ${symbol} ${rightNum}。口诀：${ruleText}`;
    }
    return '';
  };

  const showDigitCountHighlight = step >= 1;
  const showDecidingHighlight = step >= 2 && leftCount === rightCount && decidingPos !== null;
  const showResult = step >= 3;

  return (
    <div className={styles.labContainer}>
      <div className={styles.labToolbar}>
        <Sparkles size={20} />
        <span style={{ fontWeight: 'bold', fontSize: 16 }}>万以内数的大小比较</span>
        <span style={{ marginLeft: 8, fontSize: 13, color: '#666' }}>二年级下册 · 互动实验室</span>
      </div>

      {/* Preset buttons */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 8, padding: '0 4px' }}>
        {PRESETS.map((p, i) => (
          <button
            key={i}
            className={activePreset === i ? styles.controlBtnActive : styles.controlBtn}
            onClick={() => handlePreset(i)}
            style={{ fontSize: 13 }}
          >
            {p.label}
          </button>
        ))}
        <button className={styles.controlBtn} onClick={handleRandom} style={{ fontSize: 13 }}>
          🎲 随机出题
        </button>
      </div>

      {/* Custom input */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center', marginBottom: 8, padding: '0 4px' }}>
        <span style={{ fontSize: 13 }}>自定义：</span>
        <input
          type="number"
          min={0}
          max={9999}
          value={customLeft}
          onChange={(e) => setCustomLeft(e.target.value)}
          style={{ width: 70, padding: '4px 6px', borderRadius: 6, border: '2px solid #4ECDC4', fontSize: 14, textAlign: 'center' }}
        />
        <span style={{ fontSize: 16, fontWeight: 'bold' }}>vs</span>
        <input
          type="number"
          min={0}
          max={9999}
          value={customRight}
          onChange={(e) => setCustomRight(e.target.value)}
          style={{ width: 70, padding: '4px 6px', borderRadius: 6, border: '2px solid #FF6B6B', fontSize: 14, textAlign: 'center' }}
        />
        <button className={styles.controlBtn} onClick={applyCustom} style={{ fontSize: 13 }}>
          ✅ 确定
        </button>
      </div>

      {/* SVG Canvas */}
      <div className={styles.canvasWrapper}>
        <svg viewBox="0 0 720 420" width="100%" height="100%" style={{ background: 'linear-gradient(180deg, #f0f9ff 0%, #e8f4fd 100%)', borderRadius: 12 }}>
          {/* Title */}
          <text x={360} y={30} textAnchor="middle" fontSize={18} fontWeight="bold" fill="#2C3E50">
            {'数'}位{'比'}较{'大'}冒{'险'}
          </text>

          {/* Number labels */}
          <text x={140} y={leftRowY + 6} textAnchor="middle" fontSize={20} fontWeight="bold" fill="#3498DB">
            {leftNum}
          </text>
          <text x={140} y={rightRowY + 6} textAnchor="middle" fontSize={20} fontWeight="bold" fill="#E74C3C">
            {rightNum}
          </text>

          {/* VS badge */}
          <circle cx={140} cy={148} r={16} fill="#F39C12" />
          <text x={140} y={152} textAnchor="middle" dominantBaseline="central" fontSize={12} fontWeight="bold" fill="#fff">VS</text>

          {/* Column headers */}
          {['千位', '百位', '十位', '个位'].map((label, i) => (
            <g key={`header-${i}`}>
              <rect x={colX[i] - 32} y={headerY - 16} width={64} height={28} rx={6} fill="#5B86E5" />
              <text x={colX[i]} y={headerY + 1} textAnchor="middle" dominantBaseline="central" fontSize={14} fontWeight="bold" fill="#fff">
                {label}
              </text>
            </g>
          ))}

          {/* Left number digits */}
          {leftDigits.map((d, i) => {
            const isLeadingZero = i < 4 - leftCount;
            const highlight = showDecidingHighlight && decidingPos === i;
            return renderDigitCell(colX[i], leftRowY, d, isLeadingZero, highlight);
          })}

          {/* Right number digits */}
          {rightDigits.map((d, i) => {
            const isLeadingZero = i < 4 - rightCount;
            const highlight = showDecidingHighlight && decidingPos === i;
            return renderDigitCell(colX[i], rightRowY, d, isLeadingZero, highlight);
          })}

          {/* Digit count labels (Step 1+) */}
          {showDigitCountHighlight && (
            <g>
              <rect x={colX[0] - 50} y={digitCountLabelY - 14} width={100} height={28} rx={6} fill={leftCount >= rightCount ? '#27AE60' : '#E74C3C'} opacity={0.9} />
              <text x={colX[0]} y={digitCountLabelY + 1} textAnchor="middle" dominantBaseline="central" fontSize={13} fontWeight="bold" fill="#fff">
                {leftNum} = {leftCount}位数
              </text>
              <rect x={colX[2] - 50} y={digitCountLabelY - 14} width={100} height={28} rx={6} fill={rightCount >= leftCount ? '#27AE60' : '#E74C3C'} opacity={0.9} />
              <text x={colX[2]} y={digitCountLabelY + 1} textAnchor="middle" dominantBaseline="central" fontSize={13} fontWeight="bold" fill="#fff">
                {rightNum} = {rightCount}位数
              </text>
            </g>
          )}

          {/* Balance (Step 3) */}
          {renderBalance()}

          {/* Result display (Step 3) */}
          {showResult && (
            <g>
              <rect x={250} y={resultY - 18} width={220} height={36} rx={10} fill="#27AE60" />
              <text x={360} y={resultY + 1} textAnchor="middle" dominantBaseline="central" fontSize={20} fontWeight="bold" fill="#fff">
                {leftNum} {symbol} {rightNum}
              </text>
            </g>
          )}

          {/* Step description */}
          <rect x={30} y={step >= 3 ? 405 - 28 : 395 - 28} width={660} height={26} rx={6} fill="rgba(0,0,0,0.7)" />
          <text x={360} y={step >= 3 ? 405 - 14 : 395 - 14} textAnchor="middle" dominantBaseline="central" fontSize={12} fill="#fff">
            {getStepDescription()}
          </text>

          {/* Step indicator */}
          <g>
            {[0, 1, 2, 3].map((s) => (
              <circle key={`dot-${s}`} cx={640 + s * 20} cy={30} r={7} fill={step >= s ? '#4ECDC4' : '#ddd'} stroke="#999" strokeWidth={1} />
            ))}
            <text x={650} y={50} textAnchor="middle" fontSize={10} fill="#666">步骤</text>
          </g>
        </svg>
      </div>

      {/* Control buttons below SVG */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 8, padding: '0 4px' }}>
        <button className={styles.controlBtn} onClick={handlePlay}>
          {isPlaying ? <Pause size={16} /> : <Play size={16} />}
          <span style={{ marginLeft: 4 }}>{isPlaying ? '暂停' : '播放'}</span>
        </button>
        <button className={styles.controlBtn} onClick={handleNext} disabled={step >= 3}>
          <ChevronRight size={16} />
          <span style={{ marginLeft: 4 }}>下一步</span>
        </button>
        <button className={styles.controlBtn} onClick={handleReset}>
          <RotateCcw size={16} />
          <span style={{ marginLeft: 4 }}>重置</span>
        </button>
        {step >= 3 && (
          <span style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#27AE60', fontWeight: 'bold', fontSize: 14 }}>
            <CheckCircle2 size={18} /> 比较完成！
          </span>
        )}
      </div>

      {/* Tips */}
      <div style={{ marginTop: 12, padding: '10px 14px', background: '#FFF9E6', borderRadius: 8, border: '1px solid #F0D060', fontSize: 13, lineHeight: 1.6 }}>
        <strong>💡 小贴士：</strong>比较万以内数的大小时，先看位数——位数多的数更大！如果位数相同，就从最高位（千位）开始逐位比较，哪一位上的数字大，那个数就大。
      </div>

      {/* Trap warning */}
      <div style={{ marginTop: 8, padding: '10px 14px', background: '#FFF0F0', borderRadius: 8, border: '1px solid #FFB0B0', fontSize: 13, lineHeight: 1.6 }}>
        <strong>⚠️ 易错提醒：</strong>不要被数字开头迷惑！比如 9 看起来比 1 大，但 1000（四位数）比 999（三位数）更大哦！记住：先比位数，再逐位比较！
      </div>
    </div>
  );
}