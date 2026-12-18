'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { Sparkles, Play, Pause, RotateCcw, ChevronRight, HelpCircle, Award } from 'lucide-react';
import styles from '@/styles/animations.module.css';

const ANIMALS: string[] = ['🐶', '🐱', '🐰', '🐻', '🐼', '🦊', '🦁', '🐸'];
const CARD_COLORS: string[] = ['#fecaca', '#fed7aa', '#fef08a', '#bbf7d0', '#bfdbfe', '#c4b5fd', '#fbcfe8', '#99f6e4'];
const CARD_STROKES: string[] = ['#ef4444', '#f97316', '#eab308', '#22c55e', '#3b82f6', '#8b5cf6', '#ec4899', '#14b8a6'];

type Direction = 'ltr' | 'rtl';
type Mode = 'cardinal' | 'ordinal';

interface QuizState {
  active: boolean;
  direction: Direction;
  targetOrdinal: number;
  answeredIndex: number | null;
  correct: boolean | null;
}

function getOrdinalFromLeft(index: number): number {
  return index + 1;
}

function getOrdinalFromRight(index: number): number {
  return ANIMALS.length - index;
}

export default function CardinalOrdinalLab() {
  const [direction, setDirection] = useState<Direction>('ltr');
  const [mode, setMode] = useState<Mode>('cardinal');
  const [k, setK] = useState<number>(3);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [animStep, setAnimStep] = useState<number>(0); // 0: idle, 1: counting, 2: result
  const [quiz, setQuiz] = useState<QuizState>({
    active: false,
    direction: 'ltr',
    targetOrdinal: 3,
    answeredIndex: null,
    correct: null,
  });

  // Auto-play animation for counting
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isPlaying) {
      if (animStep < 2) {
        timer = setTimeout(() => {
          setAnimStep((prev) => prev + 1);
        }, 1200);
      } else {
        setIsPlaying(false);
      }
    }
    return () => clearTimeout(timer);
  }, [isPlaying, animStep]);

  const startDemo = useCallback(() => {
    setAnimStep(0);
    setIsPlaying(true);
  }, []);

  const handleReset = useCallback(() => {
    setIsPlaying(false);
    setAnimStep(0);
    setQuiz({ active: false, direction: 'ltr', targetOrdinal: 3, answeredIndex: null, correct: null });
  }, []);

  const startQuiz = useCallback(() => {
    const dir: Direction = Math.random() > 0.5 ? 'rtl' : 'ltr';
    const ord = Math.floor(Math.random() * 8) + 1;
    setQuiz({ active: true, direction: dir, targetOrdinal: ord, answeredIndex: null, correct: null });
    setIsPlaying(false);
    setAnimStep(0);
  }, []);

  const handleAnimalClick = useCallback((index: number) => {
    if (!quiz.active || quiz.answeredIndex !== null) return;
    const isCorrect = (() => {
      if (quiz.direction === 'ltr') {
        return index + 1 === quiz.targetOrdinal;
      } else {
        return ANIMALS.length - index === quiz.targetOrdinal;
      }
    })();
    setQuiz((prev) => ({ ...prev, answeredIndex: index, correct: isCorrect }));
  }, [quiz]);

  // Determine which animals are "counted" based on mode and direction
  const getCountIndices = (): number[] => {
    if (direction === 'ltr') {
      return Array.from({ length: k }, (_, i) => i);
    } else {
      return Array.from({ length: k }, (_, i) => ANIMALS.length - 1 - i);
    }
  };

  const getTargetIndex = (): number => {
    if (direction === 'ltr') {
      return k - 1;
    } else {
      return ANIMALS.length - k;
    }
  };

  // SVG layout constants
  const svgWidth = 720;
  const cardSize = 64;
  const gap = 16;
  const startX = (svgWidth - (8 * cardSize + 7 * gap)) / 2;
  const cardY = 130;

  const getCardX = (index: number): number => {
    return startX + index * (cardSize + gap);
  };

  const renderAnimalCards = () => {
    const countIndices = getCountIndices();
    const targetIndex = getTargetIndex();

    return ANIMALS.map((animal, idx) => {
      const x = getCardX(idx);
      const isCounted = mode === 'cardinal' && animStep >= 1 && countIndices.includes(idx);
      const isTarget = mode === 'ordinal' && animStep >= 1 && idx === targetIndex;
      const ordinalNum = direction === 'ltr' ? getOrdinalFromLeft(idx) : getOrdinalFromRight(idx);

      // Quiz highlighting
      const quizHighlight = quiz.active && quiz.answeredIndex !== null && quiz.answeredIndex === idx;
      const quizCorrectTarget = (() => {
        if (!quiz.active || quiz.answeredIndex === null) return false;
        if (quiz.direction === 'ltr') return idx + 1 === quiz.targetOrdinal;
        return ANIMALS.length - idx === quiz.targetOrdinal;
      })();

      let yOffset = 0;
      if (isTarget && animStep >= 2) {
        yOffset = -12;
      }

      return (
        <g
          key={idx}
          onClick={() => handleAnimalClick(idx)}
          style={{ cursor: quiz.active ? 'pointer' : 'default' }}
        >
          {/* Card background */}
          <rect
            x={x}
            y={cardY + yOffset}
            width={cardSize}
            height={cardSize}
            rx={12}
            fill={
              quizHighlight
                ? (quiz.correct ? '#dcfce7' : '#fee2e2')
                : quizCorrectTarget && quiz.answeredIndex !== null
                ? '#fef9c3'
                : isCounted || isTarget
                ? CARD_COLORS[idx]
                : '#f8fafc'
            }
            stroke={
              quizHighlight
                ? (quiz.correct ? '#22c55e' : '#ef4444')
                : quizCorrectTarget && quiz.answeredIndex !== null
                ? '#eab308'
                : isCounted || isTarget
                ? CARD_STROKES[idx]
                : '#cbd5e1'
            }
            strokeWidth={isCounted || isTarget || quizHighlight ? 3 : 1.5}
          />

          {/* Animal emoji */}
          <text
            x={x + cardSize / 2}
            y={cardY + yOffset + cardSize / 2 + 8}
            textAnchor="middle"
            fontSize="28"
          >
            {animal}
          </text>

          {/* Ordinal badge */}
          {(animStep >= 1 || quiz.active) && (
            <g>
              <circle
                cx={x + cardSize / 2}
                cy={cardY + yOffset - 8}
                r={12}
                fill={isCounted || isTarget ? '#ef4444' : '#94a3b8'}
                stroke="#fff"
                strokeWidth="2"
              />
              <text
                x={x + cardSize / 2}
                y={cardY + yOffset - 4}
                textAnchor="middle"
                fontSize="11"
                fontWeight="900"
                fill="#ffffff"
              >
                {ordinalNum}
              </text>
            </g>
          )}

          {/* Bounce animation for target */}
          {isTarget && animStep >= 2 && (
            <g>
              <polygon
                points={`${x + cardSize / 2},${cardY + yOffset - 28} ${x + cardSize / 2 - 6},${cardY + yOffset - 38} ${x + cardSize / 2 + 6},${cardY + yOffset - 38}`}
                fill="#ef4444"
              />
            </g>
          )}

          {/* Quiz feedback */}
          {quizHighlight && (
            <text
              x={x + cardSize / 2}
              y={cardY + yOffset + cardSize + 18}
              textAnchor="middle"
              fontSize="14"
              fontWeight="900"
              fill={quiz.correct ? '#16a34a' : '#dc2626'}
            >
              {quiz.correct ? '✓ 对了！' : '✗ 错了'}
            </text>
          )}
        </g>
      );
    });
  };

  const renderCardinalCircle = () => {
    if (mode !== 'cardinal' || animStep < 1) return null;
    const countIndices = getCountIndices();
    const minX = Math.min(...countIndices.map(getCardX)) - 8;
    const maxX = Math.max(...countIndices.map((i) => getCardX(i) + cardSize)) + 8;
    const circleCx = (minX + maxX) / 2;
    const circleCy = cardY + cardSize / 2;
    const radiusX = (maxX - minX) / 2 + 10;
    const radiusY = cardSize / 2 + 18;

    return (
      <ellipse
        cx={circleCx}
        cy={circleCy}
        rx={radiusX}
        ry={radiusY}
        fill="none"
        stroke="#3b82f6"
        strokeWidth="3.5"
        strokeDasharray="10 5"
        opacity={0.8}
      />
    );
  };

  const renderResultText = () => {
    if (animStep < 2) return null;

    if (mode === 'cardinal') {
      return (
        <g>
          <rect x="160" y="280" width="400" height="50" rx="10" fill="#dbeafe" stroke="#3b82f6" strokeWidth="2.5" />
          <text x="360" y="312" textAnchor="middle" fontSize="20" fontWeight="900" fill="#1d4ed8">
            {`一共有 ${k} 只小动物（圈一堆）`}
          </text>
        </g>
      );
    }

    const dirLabel = direction === 'ltr' ? '左' : '右';
    return (
      <g>
        <rect x="160" y="280" width="400" height="50" rx="10" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2.5" />
        <text x="360" y="312" textAnchor="middle" fontSize="20" fontWeight="900" fill="#b45309">
          {`从${dirLabel}数第 ${k} 只（只指 1 个）`}
        </text>
      </g>
    );
  };

  const renderQuizBanner = () => {
    if (!quiz.active) return null;
    const dirLabel = quiz.direction === 'ltr' ? '左' : '右';
    let bannerText = `请点击从${dirLabel}数第 ${quiz.targetOrdinal} 只动物`;
    let feedbackText = '';
    let feedbackColor = '#64748b';

    if (quiz.answeredIndex !== null) {
      if (quiz.correct) {
        feedbackText = '🎉 太棒了！答对啦！';
        feedbackColor = '#16a34a';
      } else {
        const correctIdx = quiz.direction === 'ltr' ? quiz.targetOrdinal - 1 : ANIMALS.length - quiz.targetOrdinal;
        feedbackText = `正确答案是从${dirLabel}数第 ${quiz.targetOrdinal} 只：${ANIMALS[correctIdx]}`;
        feedbackColor = '#dc2626';
      }
    }

    return (
      <g>
        <rect x="80" y="340" width="560" height="46" rx="10" fill="#faf5ff" stroke="#a855f7" strokeWidth="2" />
        <text x="360" y="360" textAnchor="middle" fontSize="14" fontWeight="800" fill="#7c3aed">
          {bannerText}
        </text>
        {quiz.answeredIndex !== null && (
          <text x="360" y="378" textAnchor="middle" fontSize="12" fontWeight="700" fill={feedbackColor}>
            {feedbackText}
          </text>
        )}
      </g>
    );
  };

  return (
    <div className={styles.labContainer}>
      {/* Top toolbar */}
      <div className={styles.labToolbar}>
        <div className={styles.labTitle}>
          <Sparkles size={18} color="#7c3aed" />
          <span>几和第几实验室：基数与序数的区别</span>
          <span style={{ fontSize: '0.72rem', padding: '3px 8px', borderRadius: '9999px', background: '#ede9fe', color: '#6d28d9', fontWeight: 600 }}>
            一年级上册 · 位置与顺序
          </span>
        </div>
        <div className={styles.labControls}>
          {/* Direction toggle */}
          <button
            className={`${styles.controlBtn} ${direction === 'ltr' ? styles.controlBtnActive : ''}`}
            onClick={() => { setDirection('ltr'); setAnimStep(0); setIsPlaying(false); }}
            style={{ fontSize: '0.78rem' }}
          >
            ➡️ 从左往右数
          </button>
          <button
            className={`${styles.controlBtn} ${direction === 'rtl' ? styles.controlBtnActive : ''}`}
            onClick={() => { setDirection('rtl'); setAnimStep(0); setIsPlaying(false); }}
            style={{ fontSize: '0.78rem' }}
          >
            ⬅️ 从右往左数
          </button>

          {/* Mode toggle */}
          <span style={{ width: '1px', height: '24px', background: '#e2e8f0', margin: '0 4px' }} />
          <button
            className={`${styles.controlBtn} ${mode === 'cardinal' ? styles.controlBtnActive : ''}`}
            onClick={() => { setMode('cardinal'); setAnimStep(0); setIsPlaying(false); }}
            style={{ fontSize: '0.78rem', background: mode === 'cardinal' ? '#dbeafe' : undefined, color: mode === 'cardinal' ? '#1d4ed8' : undefined }}
          >
            几（总数）
          </button>
          <button
            className={`${styles.controlBtn} ${mode === 'ordinal' ? styles.controlBtnActive : ''}`}
            onClick={() => { setMode('ordinal'); setAnimStep(0); setIsPlaying(false); }}
            style={{ fontSize: '0.78rem', background: mode === 'ordinal' ? '#fef3c7' : undefined, color: mode === 'ordinal' ? '#b45309' : undefined }}
          >
            第几（位置）
          </button>
        </div>
      </div>

      {/* Main SVG canvas */}
      <div className={styles.canvasWrapper} style={{ minHeight: '420px', padding: '16px' }}>
        <svg viewBox={`0 0 ${svgWidth} 400`} width="100%" height="400" style={{ maxWidth: `${svgWidth}px` }}>
          {/* Title */}
          <text x="360" y="28" textAnchor="middle" fontSize="22" fontWeight="900" fill="#0f172a">
            {mode === 'cardinal' ? '几（基数）：一共有多少只？' : '第几（序数）：排在第几个位置？'}
          </text>
          <text x="360" y="52" textAnchor="middle" fontSize="13" fontWeight="700" fill="#6d28d9">
            {mode === 'cardinal'
              ? '「几」表示总数，要数一数一共有几个，用大圈把所有数过的圈在一起'
              : '「第几」表示位置，只指其中 1 个，用箭头指向它'}
          </text>

          {/* Direction indicator */}
          <g transform="translate(360, 80)">
            {direction === 'ltr' ? (
              <>
                <line x1="-200" y1="0" x2="200" y2="0" stroke="#94a3b8" strokeWidth="2" markerEnd="url(#arrowHead)" />
                <text x="220" y="5" fontSize="12" fontWeight="700" fill="#64748b">数数方向</text>
              </>
            ) : (
              <>
                <line x1="200" y1="0" x2="-200" y2="0" stroke="#94a3b8" strokeWidth="2" markerEnd="url(#arrowHead)" />
                <text x="-260" y="5" fontSize="12" fontWeight="700" fill="#64748b">数数方向</text>
              </>
            )}
          </g>
          <defs>
            <marker id="arrowHead" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
              <path d="M 0 0 L 8 4 L 0 8 Z" fill="#94a3b8" />
            </marker>
          </defs>

          {/* Animal cards */}
          {renderAnimalCards()}

          {/* Cardinal mode: dashed circle around counted animals */}
          {renderCardinalCircle()}

          {/* Result text */}
          {renderResultText()}

          {/* Quiz banner */}
          {renderQuizBanner()}

          {/* Idle state hint */}
          {animStep === 0 && !quiz.active && (
            <g>
              <rect x="140" y="290" width="440" height="44" rx="10" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1.5" />
              <text x="360" y="318" textAnchor="middle" fontSize="14" fontWeight="700" fill="#64748b">
                点击下方「自动演示」按钮，观察动画效果吧！
              </text>
            </g>
          )}

          {/* Award star on quiz correct */}
          {quiz.active && quiz.correct === true && (
            <g transform="translate(650, 360)">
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

      {/* Bottom controls */}
      <div className={styles.sliderPanel}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', width: '100%' }}>
          {/* K slider */}
          <div className={styles.sliderGroup}>
            <label className={styles.sliderLabel}>
              调节数量 k（{mode === 'cardinal' ? '圈几只' : '第几只'}）：
            </label>
            <input
              type="range"
              className={styles.sliderInput}
              min={1}
              max={8}
              value={k}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                setK(Number(e.target.value));
                setAnimStep(0);
                setIsPlaying(false);
              }}
            />
            <span className={styles.sliderValue}>{k}</span>
          </div>

          {/* Action buttons */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', borderTop: '1px solid #f1f5f9', paddingTop: '10px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <button
                className="btn btn-primary"
                onClick={() => {
                  if (animStep >= 2) {
                    setAnimStep(0);
                    setIsPlaying(true);
                  } else {
                    startDemo();
                  }
                }}
                style={{ padding: '8px 16px', fontSize: '0.85rem' }}
              >
                {isPlaying ? <Pause size={15} /> : <Play size={15} />}
                <span>{isPlaying ? '暂停' : '自动演示'}</span>
              </button>

              <button
                className="btn btn-secondary"
                onClick={() => {
                  setIsPlaying(false);
                  setAnimStep((prev) => (prev < 2 ? prev + 1 : 0));
                }}
                style={{ padding: '8px 16px', fontSize: '0.85rem' }}
              >
                <span>下一步 ({animStep + 1} / 3)</span>
                <ChevronRight size={14} />
              </button>

              <button
                className="btn btn-secondary"
                onClick={handleReset}
                style={{ padding: '8px 12px', fontSize: '0.85rem' }}
                title="重置"
              >
                <RotateCcw size={14} />
                <span>重置</span>
              </button>

              <button
                className="btn btn-secondary"
                onClick={startQuiz}
                style={{ padding: '8px 16px', fontSize: '0.85rem', background: '#faf5ff', color: '#7c3aed', border: '1.5px solid #a855f7' }}
              >
                <HelpCircle size={14} />
                <span>小挑战</span>
              </button>
            </div>

            {/* Step indicators */}
            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
              {['准备观察', '数一数', '看结果'].map((title, idx) => (
                <span
                  key={idx}
                  style={{
                    fontSize: '0.72rem',
                    padding: '3px 8px',
                    borderRadius: '9999px',
                    background: animStep === idx ? '#7c3aed' : '#f1f5f9',
                    color: animStep === idx ? '#ffffff' : '#64748b',
                    fontWeight: 600,
                  }}
                >
                  {idx + 1}. {title}
                </span>
              ))}
            </div>
          </div>

          {/* Educational tip */}
          <div style={{ fontSize: '0.78rem', color: '#6d28d9', fontWeight: 600, background: '#ede9fe', padding: '8px 12px', borderRadius: '8px' }}>
            <Award size={13} style={{ verticalAlign: '-2px', marginRight: '4px' }} />
            知识点：「几」表示数量（基数），回答"有多少个"；「第几」表示位置（序数），回答"排在哪"。数的时候要从指定方向开始一个一个数哦！
          </div>
        </div>
      </div>
    </div>
  );
}