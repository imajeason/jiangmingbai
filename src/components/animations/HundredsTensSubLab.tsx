'use client';

import React, { useState, useEffect } from 'react';
import { Sparkles, Play, Pause, RotateCcw, ChevronRight, CheckCircle2 } from 'lucide-react';
import styles from '@/styles/animations.module.css';

interface ProblemData {
  a: number;
  b: number;
  isRegrouping: boolean;
}

const PROBLEMS: ProblemData[] = [
  { a: 550, b: 380, isRegrouping: true },
  { a: 620, b: 270, isRegrouping: true },
  { a: 780, b: 430, isRegrouping: false },
  { a: 410, b: 190, isRegrouping: true },
];

const METHOD_A_STEPS = [
  { title: '第1步：看成几十个十', desc: '' },
  { title: '第2步：十位相减', desc: '' },
  { title: '第3步：添回末尾0', desc: '' },
];

const METHOD_B_STEPS = [
  { title: '第1步：检查十位是否够减', desc: '' },
  { title: '第2步：从百位借1个百', desc: '' },
  { title: '第3步：先算低位差', desc: '' },
  { title: '第4步：再算高位差', desc: '' },
  { title: '第5步：合起来！', desc: '' },
];

export default function HundredsTensSubLab() {
  const [problemIndex, setProblemIndex] = useState(0);
  const [method, setMethod] = useState<'A' | 'B'>('A');
  const [step, setStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const problem = PROBLEMS[problemIndex];
  const { a, b, isRegrouping } = problem;
  const answer = a - b;
  const maxSteps = method === 'A' ? METHOD_A_STEPS.length : METHOD_B_STEPS.length;

  useEffect(() => {
    if (!isPlaying) return;
    if (step >= maxSteps) { setIsPlaying(false); return; }
    const timer = setTimeout(() => setStep((s) => Math.min(s + 1, maxSteps)), 2000);
    return () => clearTimeout(timer);
  }, [isPlaying, step, maxSteps]);

  const handleSelectProblem = (idx: number) => {
    setProblemIndex(idx);
    setStep(0);
    setIsPlaying(false);
  };

  const handleMethodChange = (m: 'A' | 'B') => {
    setMethod(m);
    setStep(0);
    setIsPlaying(false);
  };

  const handlePlay = () => { if (step >= maxSteps) setStep(0); setIsPlaying(true); };
  const handlePause = () => setIsPlaying(false);
  const handleNext = () => { setIsPlaying(false); setStep((s) => Math.min(s + 1, maxSteps)); };
  const handleReset = () => { setStep(0); setIsPlaying(false); };

  const aTens = Math.floor(a / 10);
  const bTens = Math.floor(b / 10);
  const diffTens = aTens - bTens;
  const aHundreds = Math.floor(a / 100);
  const aRemainder = a % 100;
  const bHundreds = Math.floor(b / 100);
  const bTensDigit = Math.floor((b % 100) / 10);

  const renderMethodA = () => {
    const cx = 360;
    return (
      <g>
        <rect x={20} y={15} width={680} height={45} rx={12} fill="#E3F2FD" stroke="#1976D2" strokeWidth={2} />
        <text x={cx} y={45} textAnchor="middle" fontSize={22} fontWeight="bold" fill="#1565C0">
          {a} - {b} = ?
        </text>

        {step >= 1 && (
          <g>
            <rect x={30} y={70} width={660} height={80} rx={12} fill="#FFF9C4" stroke="#F9A825" strokeWidth={2} />
            <text x={cx} y={95} textAnchor="middle" fontSize={16} fontWeight="bold" fill="#E65100">
              {a} = {aTens} 个十，{b} = {bTens} 个十
            </text>
            <g>
              {Array.from({ length: Math.min(aTens, 15) }).map((_, i) => (
                <rect key={`at-${i}`} x={50 + i * 32} y={110} width={24} height={28} rx={4} fill="#4CAF50" stroke="#2E7D32" strokeWidth={1.5} />
              ))}
              {aTens > 15 && <text x={50 + 15 * 32 + 12} y={130} fontSize={14} fontWeight="bold" fill="#2E7D32">... 共 {aTens} 个</text>}
            </g>
          </g>
        )}

        {step >= 2 && (
          <g>
            <rect x={30} y={160} width={660} height={80} rx={12} fill="#C8E6C9" stroke="#388E3C" strokeWidth={2} />
            <text x={cx} y={185} textAnchor="middle" fontSize={16} fontWeight="bold" fill="#1B5E20">
              {aTens} 个十 - {bTens} 个十 = {diffTens} 个十
            </text>
            <g>
              {Array.from({ length: Math.min(bTens, 15) }).map((_, i) => (
                <rect key={`bt-${i}`} x={50 + i * 32} y={200} width={24} height={28} rx={4} fill="#EF5350" stroke="#C62828" strokeWidth={1.5} opacity={0.7} />
              ))}
              {bTens > 15 && <text x={50 + 15 * 32 + 12} y={220} fontSize={14} fontWeight="bold" fill="#C62828">... 共 {bTens} 个</text>}
            </g>
          </g>
        )}

        {step >= 3 && (
          <g>
            <rect x={100} y={255} width={520} height={70} rx={14} fill="#E8F5E9" stroke="#2E7D32" strokeWidth={2.5} />
            <text x={cx} y={280} textAnchor="middle" fontSize={16} fontWeight="bold" fill="#1B5E20">
              {diffTens} 个十 = {diffTens * 10}，添回末尾 0
            </text>
            <text x={cx} y={310} textAnchor="middle" fontSize={28} fontWeight="bold" fill="#D32F2F">
              {a} - {b} = {answer} ✓
            </text>
          </g>
        )}

        <rect x={30} y={step >= 3 ? 340 : step >= 2 ? 255 : step >= 1 ? 165 : 75} width={660} height={55} rx={10} fill="#F3E5F5" stroke="#7B1FA2" strokeWidth={1.5} />
        <text x={cx} y={(step >= 3 ? 340 : step >= 2 ? 255 : step >= 1 ? 165 : 75) + 22} textAnchor="middle" fontSize={14} fill="#4A148C">
          {step === 0 && '点击「播放」或「下一步」开始演示'}
          {step === 1 && '把几百几十看成几十个十，方便计算！'}
          {step === 2 && `十位相减：${aTens} - ${bTens} = ${diffTens}`}
          {step >= 3 && `方法A完成！${a} - ${b} = ${answer}`}
        </text>

        {step >= 1 && (
          <g>
            <rect x={500} y={70} width={180} height={40} rx={8} fill="#FFEB3B" stroke="#F57F17" strokeWidth={2}>
              <animate attributeName="opacity" values="1;0.6;1" dur="1.5s" repeatCount="indefinite" />
            </rect>
            <text x={590} y={95} textAnchor="middle" fontSize={13} fontWeight="bold" fill="#E65100">
              💡 看成几十个十！
            </text>
          </g>
        )}
      </g>
    );
  };

  const renderMethodB = () => {
    const cx = 360;
    return (
      <g>
        <rect x={20} y={15} width={680} height={45} rx={12} fill="#E3F2FD" stroke="#1976D2" strokeWidth={2} />
        <text x={cx} y={45} textAnchor="middle" fontSize={22} fontWeight="bold" fill="#1565C0">
          {a} - {b} = ?
        </text>

        {step >= 1 && (
          <g>
            <rect x={30} y={70} width={660} height={55} rx={10} fill="#FFEBEE" stroke="#C62828" strokeWidth={2} />
            <text x={cx} y={92} textAnchor="middle" fontSize={15} fontWeight="bold" fill="#B71C1C">
              检查：十位 {Math.floor(aRemainder / 10)} 减 {bTensDigit}
              {isRegrouping ? ' → 不够减！需要退位' : ' → 够减，不需要退位'}
            </text>
            <text x={cx} y={115} textAnchor="middle" fontSize={13} fill="#C62828">
              {isRegrouping ? `${Math.floor(aRemainder / 10)} < ${bTensDigit}，从百位借1个百` : '直接计算即可'}
            </text>
          </g>
        )}

        {step >= 2 && isRegrouping && (
          <g>
            <rect x={30} y={135} width={660} height={70} rx={10} fill="#FFF3E0" stroke="#E65100" strokeWidth={2} />
            <text x={cx} y={158} textAnchor="middle" fontSize={15} fontWeight="bold" fill="#BF360C">
              借位：从 {aHundreds} 个百中借 1 个百 → 变成 {aHundreds - 1} 个百 + {aRemainder + 100}
            </text>
            <g>
              <rect x={80} y={170} width={120} height={30} rx={6} fill="#FFAB91" stroke="#D84315" strokeWidth={1.5} />
              <text x={140} y={190} textAnchor="middle" fontSize={13} fontWeight="bold" fill="#BF360C">{aHundreds - 1} 个百</text>
              <rect x={220} y={170} width={160} height={30} rx={6} fill="#A5D6A7" stroke="#2E7D32" strokeWidth={1.5} />
              <text x={300} y={190} textAnchor="middle" fontSize={13} fontWeight="bold" fill="#1B5E20">{aRemainder + 100}（含借来的）</text>
            </g>
          </g>
        )}

        {step >= 3 && (
          <g>
            <rect x={30} y={isRegrouping ? 215 : 135} width={660} height={55} rx={10} fill="#E8F5E9" stroke="#2E7D32" strokeWidth={2} />
            <text x={cx} y={(isRegrouping ? 215 : 135) + 22} textAnchor="middle" fontSize={15} fontWeight="bold" fill="#1B5E20">
              先算低位：{isRegrouping ? aRemainder + 100 : aRemainder} - {bTensDigit * 10} = {aRemainder - bTensDigit * 10 + (isRegrouping ? 100 : 0)}
            </text>
            <text x={cx} y={(isRegrouping ? 215 : 135) + 45} textAnchor="middle" fontSize={14} fill="#2E7D32">
              {aRemainder - bTensDigit * 10 + (isRegrouping ? 100 : 0)}
            </text>
          </g>
        )}

        {step >= 4 && (
          <g>
            <rect x={30} y={isRegrouping ? 280 : 200} width={660} height={55} rx={10} fill="#E3F2FD" stroke="#1565C0" strokeWidth={2} />
            <text x={cx} y={(isRegrouping ? 280 : 200) + 22} textAnchor="middle" fontSize={15} fontWeight="bold" fill="#0D47A1">
              再算高位：{aHundreds - (isRegrouping ? 1 : 0)} 个百 - {bHundreds} 个百 = {(aHundreds - (isRegrouping ? 1 : 0) - bHundreds) * 100}
            </text>
            <text x={cx} y={(isRegrouping ? 280 : 200) + 45} textAnchor="middle" fontSize={14} fill="#1565C0">
              {(aHundreds - (isRegrouping ? 1 : 0) - bHundreds) * 100}
            </text>
          </g>
        )}

        {step >= 5 && (
          <g>
            <rect x={80} y={isRegrouping ? 345 : 265} width={560} height={60} rx={14} fill="#C8E6C9" stroke="#2E7D32" strokeWidth={2.5} />
            <text x={cx} y={(isRegrouping ? 345 : 265) + 25} textAnchor="middle" fontSize={16} fontWeight="bold" fill="#1B5E20">
              {(aHundreds - (isRegrouping ? 1 : 0) - bHundreds) * 100} + {aRemainder - bTensDigit * 10 + (isRegrouping ? 100 : 0)} = {answer}
            </text>
            <text x={cx} y={(isRegrouping ? 345 : 265) + 50} textAnchor="middle" fontSize={22} fontWeight="bold" fill="#D32F2F">
              {a} - {b} = {answer} ✓
            </text>
          </g>
        )}

        {step < 5 && (
          <>
            <rect x={30} y={step >= 4 ? (isRegrouping ? 345 : 265) : step >= 3 ? (isRegrouping ? 280 : 200) : step >= 2 ? (isRegrouping ? 215 : 135) : step >= 1 ? 135 : 75} width={660} height={40} rx={8} fill="#F3E5F5" stroke="#7B1FA2" strokeWidth={1.5} />
            <text x={cx} y={(step >= 4 ? (isRegrouping ? 345 : 265) : step >= 3 ? (isRegrouping ? 280 : 200) : step >= 2 ? (isRegrouping ? 215 : 135) : step >= 1 ? 135 : 75) + 25} textAnchor="middle" fontSize={13} fill="#4A148C">
              {step === 0 && '点击「播放」或「下一步」开始演示退位减法'}
              {step === 1 && (isRegrouping ? '十位不够减，需要向百位借位！' : '十位够减，直接分步计算')}
              {step === 2 && (isRegrouping ? '从百位借1个百变成10个十加到十位上' : '直接准备计算低位差')}
              {step === 3 && '先算低位（十位和个位）的差'}
              {step === 4 && '再算高位（百位）的差'}
            </text>
          </>
        )}
      </g>
    );
  };

  return (
    <div className={styles.labContainer}>
      <div className={styles.labToolbar}>
        <span style={{ fontSize: 18, fontWeight: 'bold', color: '#1565C0' }}>
          <Sparkles size={20} style={{ verticalAlign: 'middle', marginRight: 6 }} />
          几百几十口算减法 - 互动实验室
        </span>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
        {PROBLEMS.map((p, idx) => (
          <button
            key={idx}
            className={idx === problemIndex ? styles.controlBtnActive : styles.controlBtn}
            onClick={() => handleSelectProblem(idx)}
          >
            {p.a} - {p.b} {p.isRegrouping ? '(退位)' : '(不退位)'}
          </button>
        ))}
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
        <button
          className={method === 'A' ? styles.controlBtnActive : styles.controlBtn}
          onClick={() => handleMethodChange('A')}
        >
          方法A：看成几十个十
        </button>
        <button
          className={method === 'B' ? styles.controlBtnActive : styles.controlBtn}
          onClick={() => handleMethodChange('B')}
        >
          方法B：退位借1当10
        </button>
      </div>

      <div className={styles.canvasWrapper}>
        <svg viewBox="0 0 720 420" width="100%" style={{ maxHeight: 420, display: 'block' }}>
          <rect x={0} y={0} width={720} height={420} fill="#FAFAFA" rx={8} />
          {method === 'A' ? renderMethodA() : renderMethodB()}
        </svg>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 10 }}>
        {!isPlaying ? (
          <button className={styles.controlBtn} onClick={handlePlay}>
            <Play size={16} style={{ verticalAlign: 'middle', marginRight: 4 }} />
            播放
          </button>
        ) : (
          <button className={styles.controlBtnActive} onClick={handlePause}>
            <Pause size={16} style={{ verticalAlign: 'middle', marginRight: 4 }} />
            暂停
          </button>
        )}
        <button className={styles.controlBtn} onClick={handleNext} disabled={step >= maxSteps}>
          <ChevronRight size={16} style={{ verticalAlign: 'middle', marginRight: 4 }} />
          下一步
        </button>
        <button className={styles.controlBtn} onClick={handleReset}>
          <RotateCcw size={16} style={{ verticalAlign: 'middle', marginRight: 4 }} />
          重置
        </button>
      </div>

      {step >= maxSteps && (
        <div style={{ marginTop: 12, padding: '10px 16px', background: '#E8F5E9', borderRadius: 8, border: '2px solid #4CAF50' }}>
          <CheckCircle2 size={18} style={{ verticalAlign: 'middle', marginRight: 6, color: '#2E7D32' }} />
          <span style={{ fontSize: 15, fontWeight: 'bold', color: '#1B5E20' }}>
            太棒了！{a} - {b} = {answer}，你学会了吗？试试其他题目吧！
          </span>
        </div>
      )}
    </div>
  );
}