'use client';

import React, { useState, useEffect } from 'react';
import { Sparkles, Play, Pause, RotateCcw, ChevronRight, CheckCircle2 } from 'lucide-react';
import styles from '@/styles/animations.module.css';

interface ProblemData {
  num1: number;
  num2: number;
}

const PROBLEMS: ProblemData[] = [
  { num1: 380, num2: 550 },
  { num1: 260, num2: 470 },
  { num1: 420, num2: 350 },
  { num1: 190, num2: 640 },
];

const METHOD_A_STEPS = 4;
const METHOD_B_STEPS = 4;

export default function HundredsTensAddLab() {
  const [problemIndex, setProblemIndex] = useState(0);
  const [method, setMethod] = useState<'A' | 'B'>('A');
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);

  const { num1, num2 } = PROBLEMS[problemIndex];
  const sum = num1 + num2;

  const h1 = Math.floor(num1 / 100);
  const t1 = Math.floor((num1 % 100) / 10);
  const h2 = Math.floor(num2 / 100);
  const t2 = Math.floor((num2 % 100) / 10);

  const tens1 = num1 / 10;
  const tens2 = num2 / 10;
  const tensSum = tens1 + tens2;

  const hundredSum = (h1 + h2) * 100;
  const tenPartSum = t1 * 10 + t2 * 10;
  const carryHundred = Math.floor(tenPartSum / 100);
  const carryRemainder = tenPartSum % 100;

  useEffect(() => {
    if (!playing) return;
    const maxStep = method === 'A' ? METHOD_A_STEPS : METHOD_B_STEPS;
    if (step >= maxStep) { setPlaying(false); return; }
    const timer = setTimeout(() => setStep(s => s + 1), 2200);
    return () => clearTimeout(timer);
  }, [playing, step, method]);

  const selectProblem = (idx: number) => {
    setProblemIndex(idx);
    setStep(0);
    setPlaying(false);
  };

  const switchMethod = (m: 'A' | 'B') => {
    setMethod(m);
    setStep(0);
    setPlaying(false);
  };

  const handlePlay = () => {
    if (playing) { setPlaying(false); return; }
    const maxStep = method === 'A' ? METHOD_A_STEPS : METHOD_B_STEPS;
    if (step >= maxStep) setStep(0);
    setPlaying(true);
  };

  const handleNext = () => {
    const maxStep = method === 'A' ? METHOD_A_STEPS : METHOD_B_STEPS;
    if (step < maxStep) setStep(s => s + 1);
    setPlaying(false);
  };

  const handleReset = () => { setStep(0); setPlaying(false); };

  const renderMethodA = () => {
    const cx = 360;
    return (
      <g>
        <text x={cx} y={42} textAnchor="middle" fill="#1a237e" fontSize={22} fontWeight="bold">
          {'方法 A：看成几十个十'}
        </text>

        {step >= 1 && (
          <g>
            <rect x={60} y={65} width={280} height={95} rx={14} fill="#E3F2FD" stroke="#1565C0" strokeWidth={2.5} />
            <text x={200} y={95} textAnchor="middle" fill="#1565C0" fontSize={17} fontWeight="bold">
              {`${num1} = ${tens1} 个十`}
            </text>
            <text x={200} y={138} textAnchor="middle" fill="#0D47A1" fontSize={36} fontWeight="bold">
              {String(tens1)}
            </text>
          </g>
        )}

        {step >= 1 && (
          <g>
            <rect x={380} y={65} width={280} height={95} rx={14} fill="#FFF3E0" stroke="#E65100" strokeWidth={2.5} />
            <text x={520} y={95} textAnchor="middle" fill="#E65100" fontSize={17} fontWeight="bold">
              {`${num2} = ${tens2} 个十`}
            </text>
            <text x={520} y={138} textAnchor="middle" fill="#BF360C" fontSize={36} fontWeight="bold">
              {String(tens2)}
            </text>
          </g>
        )}

        {step >= 2 && (
          <g>
            <line x1={180} y1={175} x2={340} y2={215} stroke="#9E9E9E" strokeWidth={2} />
            <line x1={540} y1={175} x2={380} y2={215} stroke="#9E9E9E" strokeWidth={2} />
            <rect x={260} y={210} width={200} height={55} rx={12} fill="#FFFDE7" stroke="#F57F17" strokeWidth={2.5} />
            <text x={360} y={244} textAnchor="middle" fill="#E65100" fontSize={28} fontWeight="bold">
              {`${tens1} + ${tens2}`}
            </text>
          </g>
        )}

        {step >= 3 && (
          <g>
            <rect x={240} y={280} width={240} height={55} rx={12} fill="#E8F5E9" stroke="#2E7D32" strokeWidth={2.5} />
            <text x={360} y={314} textAnchor="middle" fill="#1B5E20" fontSize={28} fontWeight="bold">
              {`${tensSum} 个十 = ${sum}`}
            </text>
          </g>
        )}

        {step >= 4 && (
          <g>
            <rect x={195} y={350} width={330} height={52} rx={16} fill="#C8E6C9" stroke="#1B5E20" strokeWidth={3} />
            <text x={360} y={383} textAnchor="middle" fill="#1B5E20" fontSize={24} fontWeight="bold">
              {`✅ ${num1} + ${num2} = ${sum}`}
            </text>
          </g>
        )}

        {step === 0 && (
          <text x={cx} y={230} textAnchor="middle" fill="#9E9E9E" fontSize={18}>
            {'点击「播放」或「下一步」开始演示'}
          </text>
        )}
      </g>
    );
  };

  const renderMethodB = () => {
    const cx = 360;
    return (
      <g>
        <text x={cx} y={42} textAnchor="middle" fill="#1a237e" fontSize={22} fontWeight="bold">
          {'方法 B：百位十位拆开算'}
        </text>

        {step >= 1 && (
          <g>
            <rect x={50} y={60} width={290} height={80} rx={14} fill="#E3F2FD" stroke="#1565C0" strokeWidth={2.5} />
            <text x={195} y={88} textAnchor="middle" fill="#1565C0" fontSize={17} fontWeight="bold">
              {`${num1} 拆成`}
            </text>
            <text x={195} y={122} textAnchor="middle" fill="#0D47A1" fontSize={28} fontWeight="bold">
              {`${h1 * 100} + ${t1 * 10}`}
            </text>
          </g>
        )}

        {step >= 1 && (
          <g>
            <rect x={380} y={60} width={290} height={80} rx={14} fill="#FFF3E0" stroke="#E65100" strokeWidth={2.5} />
            <text x={525} y={88} textAnchor="middle" fill="#E65100" fontSize={17} fontWeight="bold">
              {`${num2} 拆成`}
            </text>
            <text x={525} y={122} textAnchor="middle" fill="#BF360C" fontSize={28} fontWeight="bold">
              {`${h2 * 100} + ${t2 * 10}`}
            </text>
          </g>
        )}

        {step >= 2 && (
          <g>
            <rect x={50} y={160} width={290} height={58} rx={12} fill="#E8F5E9" stroke="#2E7D32" strokeWidth={2.5} />
            <text x={195} y={184} textAnchor="middle" fill="#388E3C" fontSize={15}>
              {'百位相加'}
            </text>
            <text x={195} y={206} textAnchor="middle" fill="#1B5E20" fontSize={24} fontWeight="bold">
              {`${h1 * 100} + ${h2 * 100} = ${hundredSum}`}
            </text>
          </g>
        )}

        {step >= 2 && (
          <g>
            <rect x={380} y={160} width={290} height={58} rx={12} fill="#FFF8E1" stroke="#F57F17" strokeWidth={2.5} />
            <text x={525} y={184} textAnchor="middle" fill="#F57F17" fontSize={15}>
              {'十位相加'}
            </text>
            <text x={525} y={206} textAnchor="middle" fill="#E65100" fontSize={24} fontWeight="bold">
              {`${t1 * 10} + ${t2 * 10} = ${tenPartSum}`}
            </text>
          </g>
        )}

        {step >= 3 && carryHundred > 0 && (
          <g>
            <rect x={175} y={238} width={370} height={46} rx={10} fill="#FFEBEE" stroke="#C62828" strokeWidth={2.5} />
            <text x={360} y={267} textAnchor="middle" fill="#C62828" fontSize={18} fontWeight="bold">
              {`⚠ ${tenPartSum} 里面有 ${carryHundred} 个百，要进到百位！`}
            </text>
          </g>
        )}

        {step >= 3 && (
          <g>
            <rect x={155} y={298} width={410} height={52} rx={12} fill="#E8F5E9" stroke="#2E7D32" strokeWidth={2.5} />
            <text x={360} y={330} textAnchor="middle" fill="#1B5E20" fontSize={24} fontWeight="bold">
              {`${hundredSum} + ${tenPartSum} = ${sum}`}
            </text>
          </g>
        )}

        {step >= 4 && (
          <g>
            <rect x={195} y={362} width={330} height={48} rx={16} fill="#C8E6C9" stroke="#1B5E20" strokeWidth={3} />
            <text x={360} y={393} textAnchor="middle" fill="#1B5E20" fontSize={24} fontWeight="bold">
              {`✅ ${num1} + ${num2} = ${sum}`}
            </text>
          </g>
        )}

        {step === 0 && (
          <text x={cx} y={230} textAnchor="middle" fill="#9E9E9E" fontSize={18}>
            {'点击「播放」或「下一步」开始演示'}
          </text>
        )}
      </g>
    );
  };

  return (
    <div className={styles.labContainer}>
      <div className={styles.labToolbar}>
        <span style={{ fontWeight: 'bold', fontSize: 18, color: '#1a237e' }}>
          {'几百几十口算加法'}
        </span>
        <Sparkles size={20} color="#FF9800" />
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
        {PROBLEMS.map((p, idx) => (
          <button
            key={idx}
            className={idx === problemIndex ? styles.controlBtnActive : styles.controlBtn}
            onClick={() => selectProblem(idx)}
          >
            {`${p.num1} + ${p.num2}`}
          </button>
        ))}
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
        <button
          className={method === 'A' ? styles.controlBtnActive : styles.controlBtn}
          onClick={() => switchMethod('A')}
        >
          {'方法 A：看成几十个十'}
        </button>
        <button
          className={method === 'B' ? styles.controlBtnActive : styles.controlBtn}
          onClick={() => switchMethod('B')}
        >
          {'方法 B：百位十位拆开算'}
        </button>
      </div>

      <div className={styles.canvasWrapper}>
        <svg viewBox="0 0 720 420" width="100%" style={{ display: 'block', background: '#FAFAFA', borderRadius: 12 }}>
          {method === 'A' ? renderMethodA() : renderMethodB()}
        </svg>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 10 }}>
        <button className={playing ? styles.controlBtnActive : styles.controlBtn} onClick={handlePlay}>
          {playing ? <Pause size={16} /> : <Play size={16} />}
          {' '}
          {playing ? '暂停' : '播放'}
        </button>
        <button className={styles.controlBtn} onClick={handleNext}>
          <ChevronRight size={16} /> 下一步
        </button>
        <button className={styles.controlBtn} onClick={handleReset}>
          <RotateCcw size={16} /> 重置
        </button>
        {step >= (method === 'A' ? METHOD_A_STEPS : METHOD_B_STEPS) && (
          <span style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#2E7D32', fontWeight: 'bold' }}>
            <CheckCircle2 size={18} /> {'演示完成！'}
          </span>
        )}
      </div>
    </div>
  );
}