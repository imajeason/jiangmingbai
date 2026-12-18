'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { Sparkles, Play, Pause, RotateCcw, ChevronRight, CheckCircle2 } from 'lucide-react';
import styles from '@/styles/animations.module.css';

interface ProblemData {
  label: string;
  a: number;
  b: number;
  result: number;
  isSkipBorrow: boolean;
}

const PROBLEMS: ProblemData[] = [
  { label: '403 − 158', a: 403, b: 158, result: 245, isSkipBorrow: true },
  { label: '500 − 268', a: 500, b: 268, result: 232, isSkipBorrow: true },
  { label: '602 − 175', a: 602, b: 175, result: 427, isSkipBorrow: true },
  { label: '435 − 186', a: 435, b: 186, result: 249, isSkipBorrow: false },
];

const COL_X = [200, 320, 440];
const ROW_Y = [150, 220, 290];
const DIGIT_FONT = 44;

function getDigits(n: number): number[] {
  const s = String(n);
  return [
    s.length >= 3 ? Number(s[0]) : 0,
    s.length >= 2 ? Number(s[1]) : 0,
    Number(s[2]),
  ];
}

function getBorrowedDigits(a: number, b: number): number[] {
  const aD = getDigits(a);
  const bD = getDigits(b);
  const res = [...aD];
  if (res[2] < bD[2]) {
    res[2] += 10;
    if (res[1] === 0) {
      res[0] -= 1;
      res[1] = 9;
    } else {
      res[1] -= 1;
    }
  }
  if (res[1] < bD[1]) {
    res[1] += 10;
    res[0] -= 1;
  }
  return res;
}

function getBorrowMarks(a: number, b: number): boolean[] {
  const aD = getDigits(a);
  const bD = getDigits(b);
  const marks = [false, false, false];
  if (aD[2] < bD[2]) {
    marks[2] = true;
    if (aD[1] === 0) {
      marks[0] = true;
      marks[1] = true;
    } else {
      marks[1] = true;
    }
  }
  if (aD[1] < bD[1]) {
    marks[1] = true;
    marks[0] = true;
  }
  return marks;
}

export default function ThreeDigitSubLab() {
  const [problemIdx, setProblemIdx] = useState(0);
  const [step, setStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const prob = PROBLEMS[problemIdx];
  const aD = getDigits(prob.a);
  const bD = getDigits(prob.b);
  const rD = getDigits(prob.result);
  const borrowed = getBorrowedDigits(prob.a, prob.b);
  const borrowMarks = getBorrowMarks(prob.a, prob.b);

  const maxStep = 3;

  useEffect(() => {
    if (!isPlaying) return;
    if (step >= maxStep) {
      setIsPlaying(false);
      return;
    }
    const timer = setTimeout(() => setStep((s) => Math.min(s + 1, maxStep)), 1800);
    return () => clearTimeout(timer);
  }, [isPlaying, step]);

  const handleSelectProblem = useCallback((idx: number) => {
    setProblemIdx(idx);
    setStep(0);
    setIsPlaying(false);
  }, []);

  const handleNext = useCallback(() => {
    setStep((s) => Math.min(s + 1, maxStep));
  }, []);

  const handleReset = useCallback(() => {
    setStep(0);
    setIsPlaying(false);
  }, []);

  const handlePlayPause = useCallback(() => {
    if (step >= maxStep) {
      setStep(0);
      setTimeout(() => setIsPlaying(true), 100);
    } else {
      setIsPlaying((p) => !p);
    }
  }, [step]);

  const showBorrowHint = step >= 1;
  const showCalculation = step >= 2;
  const showVerification = step >= 3;

  const renderDigitText = (
    digit: number,
    x: number,
    y: number,
    color: string,
    fontSize: number = DIGIT_FONT,
    fontWeight: string = 'bold'
  ) => (
    <text
      x={x}
      y={y}
      textAnchor="middle"
      dominantBaseline="central"
      fill={color}
      fontSize={fontSize}
      fontWeight={fontWeight}
      fontFamily="'Arial Rounded MT Bold', Arial, sans-serif"
    >
      {digit}
    </text>
  );

  const renderBorrowDot = (x: number, y: number) => (
    <g key={`dot-${x}-${y}`}>
      <circle cx={x + 20} cy={y - 30} r={8} fill="#FF4757" />
      <text
        x={x + 20}
        y={y - 30}
        textAnchor="middle"
        dominantBaseline="central"
        fill="white"
        fontSize={11}
        fontWeight="bold"
      >
        −1
      </text>
    </g>
  );

  const renderCrossOut = (x: number, y: number) => (
    <line
      x1={x - 18}
      y1={y + 20}
      x2={x + 18}
      y2={y - 20}
      stroke="#FF4757"
      strokeWidth={3}
      strokeLinecap="round"
    />
  );

  return (
    <div className={styles.labContainer}>
      <div className={styles.labToolbar}>
        <Sparkles size={22} color="#FFD700" />
        <span style={{ fontSize: 18, fontWeight: 'bold', color: '#fff' }}>
          {'三位数笔算减法 · 隔位退位'}
        </span>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, padding: '8px 16px' }}>
        {PROBLEMS.map((p, i) => (
          <button
            key={i}
            className={i === problemIdx ? styles.controlBtnActive : styles.controlBtn}
            onClick={() => handleSelectProblem(i)}
            style={{ fontSize: 15 }}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className={styles.canvasWrapper}>
        <svg viewBox="0 0 720 420" width="100%" style={{ background: '#F8F9FA', borderRadius: 12 }}>
          {/* Title bar */}
          <rect x={15} y={15} width={690} height={40} rx={8} fill="#6C5CE7" />
          <text
            x={360}
            y={35}
            textAnchor="middle"
            dominantBaseline="central"
            fill="#fff"
            fontSize={20}
            fontWeight="bold"
          >
            {step === 0 && '🔢 第一步：数位对齐，列好竖式'}
            {step === 1 && '💡 第二步：退位！看看怎么借'}
            {step === 2 && '✏️ 第三步：逐位计算减法'}
            {step === 3 && '✅ 第四步：验算一下答案对不对'}
          </text>

          {/* Column headers */}
          <rect x={150} y={65} width={100} height={28} rx={6} fill="#E17055" />
          <text x={200} y={79} textAnchor="middle" dominantBaseline="central" fill="#fff" fontSize={16} fontWeight="bold">
            {'百位'}
          </text>
          <rect x={270} y={65} width={100} height={28} rx={6} fill="#FDCB6E" />
          <text x={320} y={79} textAnchor="middle" dominantBaseline="central" fill="#333" fontSize={16} fontWeight="bold">
            {'十位'}
          </text>
          <rect x={390} y={65} width={100} height={28} rx={6} fill="#00B894" />
          <text x={440} y={79} textAnchor="middle" dominantBaseline="central" fill="#fff" fontSize={16} fontWeight="bold">
            {'个位'}
          </text>

          {/* Minuend row */}
          {COL_X.map((x, i) => (
            <g key={`min-${i}`}>
              <rect
                x={x - 35}
                y={ROW_Y[0] - 30}
                width={70}
                height={60}
                rx={8}
                fill={step >= 1 && borrowMarks[i] ? '#FFF3CD' : '#EBF5FB'}
                stroke={step >= 1 && borrowMarks[i] ? '#F39C12' : '#AED6F1'}
                strokeWidth={2}
              />
              {renderDigitText(
                aD[i],
                x,
                ROW_Y[0],
                step >= 1 && borrowMarks[i] ? '#E74C3C' : '#2C3E50',
                DIGIT_FONT
              )}
            </g>
          ))}

          {/* Minus sign and subtrahend row */}
          <text x={120} y={ROW_Y[1]} textAnchor="middle" dominantBaseline="central" fill="#E74C3C" fontSize={48} fontWeight="bold">
            −
          </text>
          {COL_X.map((x, i) => (
            <g key={`sub-${i}`}>
              <rect x={x - 35} y={ROW_Y[1] - 30} width={70} height={60} rx={8} fill="#FDEDEC" stroke="#F5B7B1" strokeWidth={2} />
              {renderDigitText(bD[i], x, ROW_Y[1], '#C0392B', DIGIT_FONT)}
            </g>
          ))}

          {/* Horizontal line */}
          <line x1={145} y1={ROW_Y[2] - 40} x2={495} y2={ROW_Y[2] - 40} stroke="#2C3E50" strokeWidth={3} />

          {/* Borrow dots and cross-out marks */}
          {showBorrowHint && borrowMarks.map((hasMark, i) => (
            <g key={`borrow-${i}`}>
              {hasMark && renderBorrowDot(COL_X[i], ROW_Y[0])}
              {hasMark && i === 0 && renderCrossOut(COL_X[i], ROW_Y[0])}
            </g>
          ))}

          {/* Borrowed digits display (step >= 1) */}
          {showBorrowHint && (
            <g>
              {borrowMarks.map((hasMark, i) => {
                if (!hasMark) return null;
                const newDigit = borrowed[i];
                const oldDigit = aD[i];
                return (
                  <g key={`new-digit-${i}`}>
                    {/* Show the new value above */}
                    <rect
                      x={COL_X[i] - 28}
                      y={ROW_Y[0] - 55}
                      width={56}
                      height={24}
                      rx={4}
                      fill="#FFF9C4"
                      stroke="#F9A825"
                      strokeWidth={1.5}
                    />
                    <text
                      x={COL_X[i]}
                      y={ROW_Y[0] - 43}
                      textAnchor="middle"
                      dominantBaseline="central"
                      fill="#E65100"
                      fontSize={16}
                      fontWeight="bold"
                    >
                      {newDigit}
                    </text>
                  </g>
                );
              })}
            </g>
          )}

          {/* Golden hint for skip borrow */}
          {showBorrowHint && prob.isSkipBorrow && (
            <g>
              <rect x={510} y={80} width={195} height={120} rx={10} fill="#FFFDE7" stroke="#FFD600" strokeWidth={3} />
              <text x={607} y={100} textAnchor="middle" dominantBaseline="central" fill="#E65100" fontSize={14} fontWeight="bold">
                {'⚠️ 隔位退位提示'}
              </text>
              <text x={607} y={122} textAnchor="middle" dominantBaseline="central" fill="#333" fontSize={13}>
                {'十位是0，没得借！'}
              </text>
              <text x={607} y={142} textAnchor="middle" dominantBaseline="central" fill="#333" fontSize={13}>
                {'百位先退1给十位'}
              </text>
              <text x={607} y={162} textAnchor="middle" dominantBaseline="central" fill="#333" fontSize={13}>
                {'十位变10再退1给个位'}
              </text>
              <rect x={530} y={172} width={155} height={22} rx={4} fill="#FFD600" />
              <text x={607} y={183} textAnchor="middle" dominantBaseline="central" fill="#333" fontSize={13} fontWeight="bold">
                {'0上有点看作9！'}
              </text>
            </g>
          )}

          {/* Normal borrow hint */}
          {showBorrowHint && !prob.isSkipBorrow && (
            <g>
              <rect x={510} y={80} width={195} height={70} rx={10} fill="#E8F5E9" stroke="#4CAF50" strokeWidth={2} />
              <text x={607} y={100} textAnchor="middle" dominantBaseline="central" fill="#2E7D32" fontSize={14} fontWeight="bold">
                {'💡 退位提示'}
              </text>
              <text x={607} y={122} textAnchor="middle" dominantBaseline="central" fill="#333" fontSize={13}>
                {'不够减就向前一位借1'}
              </text>
              <text x={607} y={140} textAnchor="middle" dominantBaseline="central" fill="#333" fontSize={13}>
                {'借来的1当作10用'}
              </text>
            </g>
          )}

          {/* Result digits (step >= 2) */}
          {showCalculation && COL_X.map((x, i) => (
            <g key={`result-${i}`}>
              <rect
                x={x - 35}
                y={ROW_Y[2] - 30}
                width={70}
                height={60}
                rx={8}
                fill="#E8F5E9"
                stroke="#4CAF50"
                strokeWidth={2.5}
              />
              {renderDigitText(rD[i], x, ROW_Y[2], '#1B5E20', DIGIT_FONT)}
            </g>
          ))}

          {/* Calculation detail text */}
          {showCalculation && (
            <g>
              <rect x={510} y={220} width={195} height={130} rx={10} fill="#E3F2FD" stroke="#1976D2" strokeWidth={2} />
              <text x={607} y={240} textAnchor="middle" dominantBaseline="central" fill="#1565C0" fontSize={14} fontWeight="bold">
                {'📝 计算过程'}
              </text>
              <text x={607} y={262} textAnchor="middle" dominantBaseline="central" fill="#333" fontSize={13}>
                {`个位：${borrowed[2]} − ${bD[2]} = ${rD[2]}`}
              </text>
              <text x={607} y={284} textAnchor="middle" dominantBaseline="central" fill="#333" fontSize={13}>
                {`十位：${borrowed[1]} − ${bD[1]} = ${rD[1]}`}
              </text>
              <text x={607} y={306} textAnchor="middle" dominantBaseline="central" fill="#333" fontSize={13}>
                {`百位：${borrowed[0]} − ${bD[0]} = ${rD[0]}`}
              </text>
              <rect x={530} y={320} width={155} height={24} rx={4} fill="#4CAF50" />
              <text x={607} y={332} textAnchor="middle" dominantBaseline="central" fill="#fff" fontSize={14} fontWeight="bold">
                {`${prob.a} − ${prob.b} = ${prob.result}`}
              </text>
            </g>
          )}

          {/* Verification card (step >= 3) */}
          {showVerification && (
            <g>
              <rect x={15} y={290} width={480} height={115} rx={12} fill="#E8F5E9" stroke="#2E7D32" strokeWidth={3} />
              <CheckCircle2 x={30} y={296} size={24} color="#2E7D32" />
              <text x={60} y={310} dominantBaseline="central" fill="#1B5E20" fontSize={16} fontWeight="bold">
                {'验算：差 + 减数 = 被减数'}
              </text>
              <rect x={40} y={325} width={420} height={50} rx={8} fill="#fff" stroke="#A5D6A7" strokeWidth={2} />
              <text x={250} y={350} textAnchor="middle" dominantBaseline="central" fill="#1B5E20" fontSize={24} fontWeight="bold">
                {`${prob.result} + ${prob.b} = ${prob.a}`}
              </text>
              <text x={250} y={395} textAnchor="middle" dominantBaseline="central" fill="#2E7D32" fontSize={14}>
                {'✅ 验算正确，答案没问题！'}
              </text>
            </g>
          )}

          {/* Step indicator */}
          <g>
            {[0, 1, 2, 3].map((s) => (
              <g key={`step-ind-${s}`}>
                <circle cx={560 + s * 40} cy={400} r={12} fill={step >= s ? '#6C5CE7' : '#DDD'} />
                <text
                  x={560 + s * 40}
                  y={400}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fill={step >= s ? '#fff' : '#999'}
                  fontSize={12}
                  fontWeight="bold"
                >
                  {s}
                </text>
              </g>
            ))}
          </g>
        </svg>

        {/* Control buttons below SVG */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, padding: '12px 0', justifyContent: 'center' }}>
          <button
            className={isPlaying ? styles.controlBtnActive : styles.controlBtn}
            onClick={handlePlayPause}
          >
            {isPlaying ? <Pause size={16} /> : <Play size={16} />}
            <span>{isPlaying ? '暂停' : '播放'}</span>
          </button>
          <button
            className={styles.controlBtn}
            onClick={handleNext}
            disabled={step >= maxStep}
            style={{ opacity: step >= maxStep ? 0.5 : 1 }}
          >
            <ChevronRight size={16} />
            <span>下一步</span>
          </button>
          <button className={styles.controlBtn} onClick={handleReset}>
            <RotateCcw size={16} />
            <span>重置</span>
          </button>
        </div>
      </div>
    </div>
  );
}