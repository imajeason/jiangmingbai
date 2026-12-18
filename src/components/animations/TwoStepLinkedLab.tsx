'use client';
import React, { useState, useEffect } from 'react';
import { Sparkles, Play, Pause, RotateCcw, ChevronRight, CheckCircle2 } from 'lucide-react';
import styles from '@/styles/animations.module.css';

interface ProblemData {
  title: string;
  scenario: string;
  q1: string;
  q2: string;
  formula1: string;
  ans1: number;
  formula2: string;
  ans2: number;
}

const problems: ProblemData[] = [
  {
    title: '美术班',
    scenario: '每组6人，有4组女生，男生有15人。',
    q1: '女生有多少人？',
    q2: '美术班一共有多少人？',
    formula1: '6 × 4 = 24（人）',
    ans1: 24,
    formula2: '24 + 15 = 39（人）',
    ans2: 39,
  },
  {
    title: '果园摘桃',
    scenario: '每筐装8个桃，摘了5筐，送给邻居12个。',
    q1: '一共摘了多少个？',
    q2: '还剩多少个？',
    formula1: '8 × 5 = 40（个）',
    ans1: 40,
    formula2: '40 - 12 = 28（个）',
    ans2: 28,
  },
  {
    title: '图书角',
    scenario: '书架有3层，每层放9本故事书，又买来14本。',
    q1: '原来有多少本？',
    q2: '现在一共有多少本？',
    formula1: '9 × 3 = 27（本）',
    ans1: 27,
    formula2: '27 + 14 = 41（本）',
    ans2: 41,
  },
];

export default function TwoStepLinkedLab() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [step, setStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [completed, setCompleted] = useState(false);

  const prob = problems[selectedIdx];

  useEffect(() => {
    if (!isPlaying) return;
    if (step >= 2) {
      setIsPlaying(false);
      return;
    }
    const timer = setTimeout(() => {
      setStep((s) => s + 1);
    }, 1800);
    return () => clearTimeout(timer);
  }, [isPlaying, step]);

  useEffect(() => {
    if (step === 2) {
      const t = setTimeout(() => setCompleted(true), 600);
      return () => clearTimeout(t);
    } else {
      setCompleted(false);
    }
  }, [step]);

  const handleSelect = (idx: number) => {
    setSelectedIdx(idx);
    setStep(0);
    setIsPlaying(false);
    setCompleted(false);
  };

  const handlePlay = () => {
    if (step >= 2) {
      setStep(0);
      setCompleted(false);
      setTimeout(() => setIsPlaying(true), 100);
    } else {
      setIsPlaying(!isPlaying);
    }
  };

  const handleNext = () => {
    if (step < 2) {
      setStep(step + 1);
      setIsPlaying(false);
    }
  };

  const handleReset = () => {
    setStep(0);
    setIsPlaying(false);
    setCompleted(false);
  };

  return (
    <div className={styles.labContainer}>
      <div className={styles.labToolbar}>
        <Sparkles size={20} color="#FF6B35" />
        <span style={{ fontWeight: 700, fontSize: 16, color: '#333' }}>
          连续两问 · 接力棒解题法
        </span>
      </div>

      {/* Problem selector pills */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, padding: '8px 0' }}>
        {problems.map((p, idx) => (
          <button
            key={idx}
            onClick={() => handleSelect(idx)}
            className={idx === selectedIdx ? styles.controlBtnActive : styles.controlBtn}
            style={{ fontSize: 14 }}
          >
            {p.title}
          </button>
        ))}
      </div>

      <div className={styles.canvasWrapper}>
        <svg viewBox="0 0 720 420" width="100%" height="auto" style={{ display: 'block' }}>
          {/* Background */}
          <rect x="0" y="0" width="720" height="420" fill="#F8FAFF" rx="12" />

          {/* Title bar */}
          <rect x="15" y="15" width="690" height="36" rx="8" fill="#4A90D9" opacity="0.9" />
          <text x="360" y="39" textAnchor="middle" fill="#fff" fontSize="16" fontWeight="bold">
            {prob.title} — 连续两问应用题
          </text>

          {/* Scenario box */}
          <rect x="40" y="62" width="640" height="38" rx="6" fill="#FFF3E0" stroke="#FFB74D" strokeWidth="1.5" />
          <text x="360" y="86" textAnchor="middle" fill="#5D4037" fontSize="14">
            {prob.scenario}
          </text>

          {/* Question ① box */}
          <rect
            x="40"
            y="110"
            width="300"
            height="36"
            rx="6"
            fill={step >= 0 ? '#E3F2FD' : '#F5F5F5'}
            stroke={step >= 0 ? '#1976D2' : '#BDBDBD'}
            strokeWidth={step === 0 ? 2.5 : 1.5}
          />
          <text x="50" y="133" fill="#1565C0" fontSize="14" fontWeight="bold">
            {'① ' + prob.q1}
          </text>
          {step === 0 && (
            <circle cx="320" cy="128" r="10" fill="none" stroke="#E53935" strokeWidth="2.5">
              <animate attributeName="r" values="8;12;8" dur="1.2s" repeatCount="indefinite" />
            </circle>
          )}

          {/* Question ② box */}
          <rect
            x="380"
            y="110"
            width="300"
            height="36"
            rx="6"
            fill={step >= 0 ? '#FFF8E1' : '#F5F5F5'}
            stroke={step >= 0 ? '#F57C00' : '#BDBDBD'}
            strokeWidth={step === 0 ? 2.5 : 1.5}
          />
          <text x="390" y="133" fill="#E65100" fontSize="14" fontWeight="bold">
            {'② ' + prob.q2}
          </text>
          {step === 0 && (
            <circle cx="660" cy="128" r="10" fill="none" stroke="#E53935" strokeWidth="2.5">
              <animate attributeName="r" values="8;12;8" dur="1.2s" repeatCount="indefinite" />
            </circle>
          )}

          {/* Step 1: First calculation card */}
          {step >= 1 && (
            <g>
              <rect x="40" y="160" width="300" height="80" rx="10" fill="#E3F2FD" stroke="#1976D2" strokeWidth="2" />
              <text x="55" y="182" fill="#1565C0" fontSize="13" fontWeight="bold">
                第一步：算第①问
              </text>
              <text x="55" y="205" fill="#333" fontSize="15" fontWeight="bold">
                {prob.formula1}
              </text>
              <rect x="55" y="215" width="80" height="22" rx="4" fill="#4CAF50" />
              <text x="95" y="231" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="bold">
                {'答案: ' + prob.ans1}
              </text>
            </g>
          )}

          {/* Step 2: Relay baton arrow and second calculation */}
          {step >= 2 && (
            <g>
              {/* Orange relay baton arrow from ans1 to step 2 card */}
              <path
                d="M 340 226 C 370 226, 380 290, 400 290"
                fill="none"
                stroke="#FF6D00"
                strokeWidth="3.5"
                strokeLinecap="round"
              >
                <animate attributeName="stroke-dasharray" values="0,200;100,0" dur="0.8s" fill="freeze" />
              </path>
              {/* Arrow head */}
              <polygon points="395,284 405,290 395,296" fill="#FF6D00" />
              {/* Label on arrow */}
              <rect x="345" y="248" width="55" height="20" rx="4" fill="#FF6D00" />
              <text x="372" y="262" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="bold">
                接力棒!
              </text>

              {/* Second calculation card */}
              <rect x="400" y="260" width="280" height="80" rx="10" fill="#FFF3E0" stroke="#F57C00" strokeWidth="2" />
              <text x="415" y="282" fill="#E65100" fontSize="13" fontWeight="bold">
                第二步：算第②问（用第一步答案）
              </text>
              <text x="415" y="305" fill="#333" fontSize="15" fontWeight="bold">
                {prob.formula2}
              </text>
              <rect x="415" y="315" width="80" height="22" rx="4" fill="#4CAF50" />
              <text x="455" y="331" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="bold">
                {'答案: ' + prob.ans2}
              </text>
            </g>
          )}

          {/* Step indicator */}
          <rect x="40" y="360" width="640" height="45" rx="8" fill="#FAFAFA" stroke="#E0E0E0" strokeWidth="1" />
          {[0, 1, 2].map((s) => (
            <g key={s}>
              <circle
                cx={160 + s * 200}
                cy={382}
                r="14"
                fill={step >= s ? (completed && step === 2 ? '#4CAF50' : '#1976D2') : '#E0E0E0'}
              />
              <text
                x={160 + s * 200}
                y={387}
                textAnchor="middle"
                fill="#fff"
                fontSize="12"
                fontWeight="bold"
              >
                {s}
              </text>
              <text
                x={160 + s * 200}
                y={405}
                textAnchor="middle"
                fill="#666"
                fontSize="11"
              >
                {s === 0 ? '读题' : s === 1 ? '算第①问' : '算第②问'}
              </text>
              {s < 2 && (
                <line
                  x1={174 + s * 200}
                  y1="382"
                  x2={346 + s * 200 - 14}
                  y2="382"
                  stroke={step > s ? '#1976D2' : '#E0E0E0'}
                  strokeWidth="2"
                />
              )}
            </g>
          ))}

          {/* Completion badge */}
          {completed && (
            <g>
              <rect x="540" y="160" width="140" height="36" rx="8" fill="#4CAF50" />
              <text x="610" y="183" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="bold">
                ✓ 解题完成!
              </text>
            </g>
          )}
        </svg>

        {/* Control buttons below SVG */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, padding: '10px 0' }}>
          <button
            className={isPlaying ? styles.controlBtnActive : styles.controlBtn}
            onClick={handlePlay}
          >
            {isPlaying ? <Pause size={16} /> : <Play size={16} />}
            <span style={{ marginLeft: 4 }}>{isPlaying ? '暂停' : '播放'}</span>
          </button>
          <button
            className={styles.controlBtn}
            onClick={handleNext}
            disabled={step >= 2}
          >
            <ChevronRight size={16} />
            <span style={{ marginLeft: 4 }}>下一步</span>
          </button>
          <button
            className={styles.controlBtn}
            onClick={handleReset}
          >
            <RotateCcw size={16} />
            <span style={{ marginLeft: 4 }}>重置</span>
          </button>
        </div>
      </div>

      {/* Tip area */}
      <div style={{ padding: '8px 12px', background: '#FFFDE7', borderRadius: 8, fontSize: 13, color: '#5D4037', lineHeight: 1.6 }}>
        <strong>💡 小提示：</strong>连续两问的题，第一问的答案就是第二问的"接力棒"！先算出第①问，再把答案传给第②问用，就能顺利解出来啦！
      </div>
    </div>
  );
}