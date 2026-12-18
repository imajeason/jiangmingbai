'use client';

import React, { useState, useEffect } from 'react';
import { Sparkles, Play, Pause, RotateCcw, ChevronRight, CheckCircle2 } from 'lucide-react';
import styles from '@/styles/animations.module.css';

type Mode = 'A' | 'B';

interface QuizItem {
  id: number;
  label: string;
  answer: 'm' | 'cm';
  explanation: string;
  svgType: string;
}

const quizItems: QuizItem[] = [
  { id: 1, label: '教室黑板长约 4 ___', answer: 'm', explanation: '黑板比张开双臂还长好多，要用米！', svgType: 'blackboard' },
  { id: 2, label: '铅笔长约 18 ___', answer: 'cm', explanation: '铅笔很短，和手掌差不多长，用厘米！', svgType: 'pencil' },
  { id: 3, label: '教学楼高约 15 ___', answer: 'm', explanation: '教学楼有好几层楼那么高，要用米！', svgType: 'building' },
  { id: 4, label: '橡皮长约 4 ___', answer: 'cm', explanation: '橡皮比手指甲还短，用厘米！', svgType: 'eraser' },
  { id: 5, label: '跳绳长约 2 ___', answer: 'm', explanation: '跳绳比双臂还长，要用米！', svgType: 'rope' },
];

export default function MeterRulerLab() {
  const [mode, setMode] = useState<Mode>('A');
  const [sliderValue, setSliderValue] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [answers, setAnswers] = useState<Record<number, 'm' | 'cm' | null>>({});
  const [showResult, setShowResult] = useState<Record<number, boolean>>({});

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (isPlaying && mode === 'A') {
      interval = setInterval(() => {
        setSliderValue((prev) => {
          if (prev >= 100) {
            setIsPlaying(false);
            return 100;
          }
          return prev + 1;
        });
      }, 50);
    }
    return () => clearInterval(interval);
  }, [isPlaying, mode]);

  const handleAnswer = (itemId: number, choice: 'm' | 'cm') => {
    setAnswers((prev) => ({ ...prev, [itemId]: choice }));
    setShowResult((prev) => ({ ...prev, [itemId]: true }));
  };

  const resetAll = () => {
    setSliderValue(0);
    setIsPlaying(false);
    setAnswers({});
    setShowResult({});
  };

  const renderRulerSVG = () => {
    const rulerX = 60;
    const rulerY = 80;
    const rulerWidth = 600;
    const cmWidth = rulerWidth / 100;

    return (
      <svg viewBox="0 0 720 420" style={{ width: '100%', height: 'auto', background: '#f8fffe', borderRadius: 12 }}>
        {/* Ruler body */}
        <rect x={rulerX - 5} y={rulerY - 20} width={rulerWidth + 10} height={90} rx={6} fill="#FFFDE7" stroke="#F9A825" strokeWidth={3} />
        <text x={rulerX + rulerWidth / 2} y={rulerY - 30} textAnchor="middle" fontSize={16} fontWeight="bold" fill="#E65100">
          {'米尺（1米 = 100厘米）'}
        </text>

        {/* Filled portion */}
        <rect x={rulerX} y={rulerY + 30} width={sliderValue * cmWidth} height={20} fill="#4CAF50" opacity={0.6} rx={2} />

        {/* Tick marks and labels */}
        {Array.from({ length: 101 }, (_, i) => {
          const x = rulerX + i * cmWidth;
          if (i % 10 === 0) {
            return (
              <g key={i}>
                <line x1={x} y1={rulerY} x2={x} y2={rulerY + 30} stroke="#333" strokeWidth={2} />
                <text x={x} y={rulerY - 5} textAnchor="middle" fontSize={12} fontWeight="bold" fill="#333">
                  {i}
                </text>
              </g>
            );
          } else if (i % 5 === 0) {
            return <line key={i} x1={x} y1={rulerY + 10} x2={x} y2={rulerY + 30} stroke="#666" strokeWidth={1.5} />;
          } else {
            return <line key={i} x1={x} y1={rulerY + 20} x2={x} y2={rulerY + 30} stroke="#999" strokeWidth={0.8} />;
          }
        })}

        {/* cm label */}
        <text x={rulerX + rulerWidth + 20} y={rulerY + 15} fontSize={14} fill="#333">cm</text>

        {/* Current value display */}
        <rect x={260} y={180} width={200} height={40} rx={8} fill="#E3F2FD" stroke="#1976D2" strokeWidth={2} />
        <text x={360} y={206} textAnchor="middle" fontSize={18} fontWeight="bold" fill="#1565C0">
          {sliderValue} 厘米
        </text>

        {/* 1cm comparison box */}
        <rect x={60} y={240} width={120} height={80} rx={8} fill="#FFF3E0" stroke="#FF9800" strokeWidth={2} />
        <text x={120} y={265} textAnchor="middle" fontSize={12} fontWeight="bold" fill="#E65100">1 厘米</text>
        <rect x={100} y={275} width={40} height={30} rx={3} fill="#FFCC80" stroke="#F57C00" strokeWidth={1.5} />
        <text x={120} y={295} textAnchor="middle" fontSize={9} fill="#E65100">很小</text>
        <text x={120} y={315} textAnchor="middle" fontSize={10} fill="#666">{'指甲盖宽度'}</text>

        {/* Arms span comparison */}
        <rect x={240} y={240} width={420} height={145} rx={8} fill="#E8F5E9" stroke="#4CAF50" strokeWidth={2} />
        <text x={450} y={265} textAnchor="middle" fontSize={13} fontWeight="bold" fill="#2E7D32">
          {'小朋友张开双臂 ≈ 1米'}
        </text>

        {/* Cartoon child with arms spread */}
        {/* Head */}
        <circle cx={450} cy={310} r={18} fill="#FFCC80" stroke="#F57C00" strokeWidth={2} />
        {/* Eyes */}
        <circle cx={444} cy={306} r={3} fill="#333" />
        <circle cx={456} cy={306} r={3} fill="#333" />
        {/* Smile */}
        <path d="M 443 316 Q 450 322 457 316" fill="none" stroke="#333" strokeWidth={2} strokeLinecap="round" />
        {/* Body */}
        <line x1={450} y1={328} x2={450} y2={355} stroke="#FF9800" strokeWidth={3} />
        {/* Arms spread - showing 1 meter span */}
        <line x1={370} y1={340} x2={530} y2={340} stroke="#FF9800" strokeWidth={3} strokeLinecap="round" />
        {/* Hands */}
        <circle cx={370} cy={340} r={6} fill="#FFCC80" stroke="#F57C00" strokeWidth={1.5} />
        <circle cx={530} cy={340} r={6} fill="#FFCC80" stroke="#F57C00" strokeWidth={1.5} />
        {/* Legs */}
        <line x1={450} y1={355} x2={435} y2={375} stroke="#FF9800" strokeWidth={3} strokeLinecap="round" />
        <line x1={450} y1={355} x2={465} y2={375} stroke="#FF9800" strokeWidth={3} strokeLinecap="round" />

        {/* Arrow showing span */}
        <line x1={370} y1={360} x2={530} y2={360} stroke="#D32F2F" strokeWidth={1.5} markerEnd="url(#arrowR)" markerStart="url(#arrowL)" />
        <defs>
          <marker id="arrowR" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
            <path d="M 0 0 L 8 4 L 0 8 Z" fill="#D32F2F" />
          </marker>
          <marker id="arrowL" markerWidth="8" markerHeight="8" refX="2" refY="4" orient="auto">
            <path d="M 8 0 L 0 4 L 8 8 Z" fill="#D32F2F" />
          </marker>
        </defs>
        <text x={450} y={372} textAnchor="middle" fontSize={11} fill="#D32F2F">{'约100厘米 = 1米'}</text>

        {/* Progress bar */}
        <rect x={60} y={395} width={600} height={12} rx={6} fill="#E0E0E0" />
        <rect x={60} y={395} width={sliderValue * 6} height={12} rx={6} fill="#4CAF50" />
      </svg>
    );
  };

  const renderQuizSVG = (item: QuizItem, index: number) => {
    const yBase = 30 + index * 72;
    const answered = answers[item.id];
    const result = showResult[item.id];
    const isCorrect = answered === item.answer;

    return (
      <g key={item.id}>
        {/* Background card */}
        <rect x={30} y={yBase} width={660} height={64} rx={10} fill={result ? (isCorrect ? '#E8F5E9' : '#FFEBEE') : '#FFFFFF'} stroke={result ? (isCorrect ? '#4CAF50' : '#F44336') : '#BDBDBD'} strokeWidth={2} />

        {/* Object SVG icon */}
        <g transform={`translate(50, ${yBase + 12})`}>
          {item.svgType === 'blackboard' && (
            <>
              <rect x={0} y={5} width={40} height={25} rx={2} fill="#2E7D32" stroke="#1B5E20" strokeWidth={1.5} />
              <line x1={5} y1={32} x2={5} y2={38} stroke="#5D4037" strokeWidth={2} />
              <line x1={35} y1={32} x2={35} y2={38} stroke="#5D4037" strokeWidth={2} />
            </>
          )}
          {item.svgType === 'pencil' && (
            <>
              <rect x={5} y={12} width={30} height={8} rx={1} fill="#FDD835" stroke="#F9A825" strokeWidth={1} />
              <polygon points="35,12 40,16 35,20" fill="#FFAB91" />
              <rect x={2} y={12} width={5} height={8} rx={1} fill="#F48FB1" />
            </>
          )}
          {item.svgType === 'building' && (
            <>
              <rect x={5} y={5} width={30} height={33} rx={2} fill="#90CAF9" stroke="#1565C0" strokeWidth={1.5} />
              <rect x={10} y={10} width={8} height={8} fill="#FFF" stroke="#1565C0" strokeWidth={0.5} />
              <rect x={22} y={10} width={8} height={8} fill="#FFF" stroke="#1565C0" strokeWidth={0.5} />
              <rect x={10} y={22} width={8} height={8} fill="#FFF" stroke="#1565C0" strokeWidth={0.5} />
              <rect x={22} y={22} width={8} height={8} fill="#FFF" stroke="#1565C0" strokeWidth={0.5} />
            </>
          )}
          {item.svgType === 'eraser' && (
            <>
              <rect x={8} y={14} width={24} height={14} rx={3} fill="#F48FB1" stroke="#C2185B" strokeWidth={1.5} />
              <text x={20} y={24} textAnchor="middle" fontSize={7} fill="#FFF">{'ERASER'}</text>
            </>
          )}
          {item.svgType === 'rope' && (
            <>
              <path d={`M 5 10 Q 20 35 35 10`} fill="none" stroke="#7B1FA2" strokeWidth={2.5} strokeLinecap="round" />
              <circle cx={5} cy={10} r={4} fill="#FF5722" />
              <circle cx={35} cy={10} r={4} fill="#FF5722" />
            </>
          )}
        </g>

        {/* Question text */}
        <text x={110} y={yBase + 38} fontSize={15} fontWeight="bold" fill="#333">
          {item.label}
        </text>

        {/* Answer buttons */}
        {!result && (
          <>
            <g style={{ cursor: 'pointer' }} onClick={() => handleAnswer(item.id, 'm')}>
              <rect x={460} y={yBase + 18} width={70} height={30} rx={6} fill="#E3F2FD" stroke="#1976D2" strokeWidth={2} />
              <text x={495} y={yBase + 38} textAnchor="middle" fontSize={14} fontWeight="bold" fill="#1565C0">{'米(m)'}</text>
            </g>

            <g style={{ cursor: 'pointer' }} onClick={() => handleAnswer(item.id, 'cm')}>
              <rect x={550} y={yBase + 18} width={90} height={30} rx={6} fill="#FFF3E0" stroke="#F57C00" strokeWidth={2} />
              <text x={595} y={yBase + 38} textAnchor="middle" fontSize={14} fontWeight="bold" fill="#E65100">{'厘米(cm)'}</text>
            </g>
          </>
        )}

        {/* Result feedback */}
        {result && (
          <g>
            {isCorrect ? (
              <>
                <circle cx={480} cy={yBase + 33} r={12} fill="#4CAF50" />
                <path d={`M 474 ${yBase + 33} L 478 ${yBase + 37} L 486 ${yBase + 29}`} fill="none" stroke="#FFF" strokeWidth={2.5} strokeLinecap="round" />
              </>
            ) : (
              <>
                <circle cx={480} cy={yBase + 33} r={12} fill="#F44336" />
                <line x1={475} y1={yBase + 28} x2={485} y2={yBase + 38} stroke="#FFF" strokeWidth={2.5} strokeLinecap="round" />
                <line x1={485} y1={yBase + 28} x2={475} y2={yBase + 38} stroke="#FFF" strokeWidth={2.5} strokeLinecap="round" />
              </>
            )}
            <text x={500} y={yBase + 38} fontSize={12} fill={isCorrect ? '#2E7D32' : '#C62828'}>
              {item.explanation}
            </text>
          </g>
        )}
      </g>
    );
  };

  const renderModeB = () => {
    return (
      <svg viewBox="0 0 720 420" style={{ width: '100%', height: 'auto', background: '#FAFFFE', borderRadius: 12 }}>
        <text x={360} y={25} textAnchor="middle" fontSize={18} fontWeight="bold" fill="#1565C0">
          {'🔍 火眼金睛选单位！'}
        </text>
        {quizItems.map((item, index) => renderQuizSVG(item, index))}
      </svg>
    );
  };

  const allAnswered = quizItems.every((item) => showResult[item.id]);
  const correctCount = quizItems.filter((item) => answers[item.id] === item.answer).length;

  return (
    <div className={styles.labContainer}>
      <div className={styles.labToolbar}>
        <h2 style={{ margin: 0, fontSize: 20, color: '#1565C0' }}>
          <Sparkles size={20} style={{ verticalAlign: 'middle', marginRight: 8 }} />
          {'认识米及用米量'}
        </h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 8 }}>
          <button
            className={mode === 'A' ? styles.controlBtnActive : styles.controlBtn}
            onClick={() => { setMode('A'); resetAll(); }}
          >
            {'📏 1米=100厘米大对比'}
          </button>
          <button
            className={mode === 'B' ? styles.controlBtnActive : styles.controlBtn}
            onClick={() => { setMode('B'); resetAll(); }}
          >
            {'🔍 火眼金睛选单位'}
          </button>
        </div>
      </div>

      <div className={styles.canvasWrapper}>
        {mode === 'A' ? renderRulerSVG() : renderModeB()}
      </div>

      {/* Controls below SVG */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, padding: '12px 0', justifyContent: 'center' }}>
        {mode === 'A' && (
          <>
            <button
              className={isPlaying ? styles.controlBtnActive : styles.controlBtn}
              onClick={() => setIsPlaying(!isPlaying)}
            >
              {isPlaying ? <Pause size={16} /> : <Play size={16} />}
              {' '}
              {isPlaying ? '暂停' : '播放'}
            </button>
            <button className={styles.controlBtn} onClick={() => { setSliderValue(0); setIsPlaying(false); }}>
              <RotateCcw size={16} /> 重置
            </button>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flex: 1, minWidth: 200 }}>
              <span style={{ fontSize: 13, color: '#333' }}>{'拖动滑块：'}</span>
              <input
                type="range"
                min={0}
                max={100}
                value={sliderValue}
                onChange={(e) => { setSliderValue(Number(e.target.value)); setIsPlaying(false); }}
                style={{ flex: 1, accentColor: '#4CAF50' }}
              />
              <span style={{ fontSize: 14, fontWeight: 'bold', color: '#2E7D32', minWidth: 60 }}>
                {sliderValue} cm
              </span>
            </div>
          </>
        )}
        {mode === 'B' && allAnswered && (
          <div style={{ textAlign: 'center', padding: 8, background: '#E8F5E9', borderRadius: 8, width: '100%' }}>
            <CheckCircle2 size={20} style={{ verticalAlign: 'middle', color: '#4CAF50' }} />
            <span style={{ fontSize: 16, fontWeight: 'bold', color: '#2E7D32', marginLeft: 8 }}>
              {`答对 ${correctCount}/5 题！${correctCount === 5 ? ' 🎉太棒了！' : ' 继续加油！'}`}
            </span>
          </div>
        )}
      </div>

      {/* Core formula */}
      <div style={{
        padding: '12px 16px',
        background: 'linear-gradient(135deg, #E3F2FD, #E8F5E9)',
        borderRadius: 10,
        textAlign: 'center',
        border: '2px solid #90CAF9',
        marginTop: 8,
      }}>
        <span style={{ fontSize: 15, fontWeight: 'bold', color: '#1565C0' }}>
          {'📢 量较长物体用米(m)，量较短物体用厘米(cm)；1米 = 100厘米！'}
        </span>
      </div>
    </div>
  );
}