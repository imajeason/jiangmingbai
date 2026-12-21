'use client';

import React, { useState } from 'react';
import { Sparkles, RotateCcw } from 'lucide-react';
import styles from '@/styles/animations.module.css';

interface DecProblem {
  label: string;
  a: string;
  b: string;
  op: '+' | '-';
  r: string;
  carry?: boolean;
  borrow?: boolean;
  tipLines: string[];
  warn: string;
}

const PROBLEMS: DecProblem[] = [
  {
    label: '0.8 + 0.6（进位）',
    a: '0.8',
    b: '0.6',
    op: '+',
    r: '1.4',
    carry: true,
    tipLines: ['0.8元 = 8角，0.6元 = 6角', '8角 + 6角 = 14角 = 1元4角', '所以 0.8 + 0.6 = 1.4'],
    warn: '十分位 8 + 6 = 14，满 10 向个位进 1！',
  },
  {
    label: '2.5 + 1.3（不进位）',
    a: '2.5',
    b: '1.3',
    op: '+',
    r: '3.8',
    tipLines: ['2.5元 = 2元5角，1.3元 = 1元3角', '5角 + 3角 = 8角，2元 + 1元 = 3元', '合起来 = 3元8角 = 3.8'],
    warn: '小数点对齐，元对元、角对角直接加！',
  },
  {
    label: '1.2 − 0.6（退位）',
    a: '1.2',
    b: '0.6',
    op: '-',
    r: '0.6',
    borrow: true,
    tipLines: ['2角不够减6角，向个位借1元当10角', '12角 − 6角 = 6角', '个位借走1剩0，得 0.6'],
    warn: '退位后个位 1 − 1 = 0，写 0 占位再点小数点！',
  },
  {
    label: '3.4 − 1.8（退位）',
    a: '3.4',
    b: '1.8',
    op: '-',
    r: '1.6',
    borrow: true,
    tipLines: ['4角不够减8角，向3元借1元当10角', '14角 − 8角 = 6角', '个位剩2元 − 1元 = 1元，得 1.6'],
    warn: '退位点提醒：个位 3 借走 1 后只剩 2！',
  },
  {
    label: '5 − 1.4（整数补.0）',
    a: '5',
    b: '1.4',
    op: '-',
    r: '3.6',
    borrow: true,
    tipLines: ['把整数 5 改写成 5.0 再对齐小数点！', '0角不够减4角，向5元借1元当10角', '10角 − 4角 = 6角，4元 − 1元 = 3元 → 3.6'],
    warn: '⚠️ 易错王：整数减小数必须先补 .0，别直接落 4！',
  },
];

const STEP_LABELS = ['第1步：对齐小数点', '第2步：算十分位(角)', '第3步：算个位(元)点小数点'];

export default function SimpleDecimalAddSubLab() {
  const [pi, setPi] = useState(4); // 默认展示最易错的 5 - 1.4
  const [step, setStep] = useState(2);
  const p = PROBLEMS[pi];
  const isInt = !p.a.includes('.');
  const dispA = isInt ? `${p.a}.0` : p.a;

  // 列坐标：个位(x=150), 小数点(x=200), 十分位(x=250)
  const colX = [150, 200, 250];
  const yA = 128;
  const yB = 188;
  const yR = 258;

  return (
    <div className={styles.labContainer}>
      <div className={styles.labToolbar}>
        <Sparkles size={20} color="#0284c7" />
        <span style={{ fontWeight: 700, fontSize: 16, color: '#0369a1' }}>简单的小数加、减法 · 小数点对齐竖式实验室</span>
        <button className={styles.controlBtn} onClick={() => setStep(0)}>
          <RotateCcw size={14} /> 从第1步重看
        </button>
      </div>

      <div className={styles.canvasWrapper}>
        <svg viewBox="0 0 720 420" width="100%" style={{ background: '#f8fafc', borderRadius: 12, display: 'block' }}>
          {/* Left vertical calculation card */}
          <rect x={20} y={16} width={350} height={328} rx={14} fill="#ffffff" stroke="#93c5fd" strokeWidth={2} />
          <text x={195} y={44} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e3a8a">
            {`🏪 横式：${p.a} ${p.op === '-' ? '−' : '+'} ${p.b} = ${step >= 2 ? p.r : '?'}`}
          </text>

          {/* Column headers */}
          <text x={colX[0]} y={74} textAnchor="middle" fontSize={12} fontWeight={700} fill="#64748b">
            个位(元)
          </text>
          <text x={colX[1]} y={74} textAnchor="middle" fontSize={12} fontWeight={800} fill="#dc2626">
            小数点
          </text>
          <text x={colX[2]} y={74} textAnchor="middle" fontSize={12} fontWeight={700} fill="#64748b">
            十分位(角)
          </text>

          {/* Step 1 tenths column highlight (behind digits) */}
          {step >= 1 && (
            <rect x={colX[2] - 24} y={88} width={48} height={186} rx={8} fill="#fef9c3" stroke="#facc15" strokeWidth={1.2} />
          )}

          {/* Red decimal alignment dashed line */}
          <line x1={colX[1]} y1={82} x2={colX[1]} y2={284} stroke="#ef4444" strokeWidth={2} strokeDasharray="5 4" />

          {/* Int .0 highlight */}
          {isInt && (
            <rect x={colX[1] - 12} y={yA - 32} width={86} height={42} rx={8} fill="#dcfce7" stroke="#22c55e" strokeWidth={1.4} />
          )}

          {/* Carry / Borrow markers above ones digit */}
          {step >= 1 && p.carry && (
            <text x={colX[0] + 22} y={yB + 14} textAnchor="middle" fontSize={15} fontWeight={900} fill="#d97706">
              ₁
            </text>
          )}
          {step >= 1 && p.borrow && (
            <circle cx={colX[0]} cy={yA - 36} r={4.5} fill="#dc2626" />
          )}

          {/* First operand */}
          {dispA.split('').map((ch, i) => (
            <text
              key={`a-${i}`}
              x={colX[i]}
              y={yA}
              textAnchor="middle"
              fontSize={36}
              fontFamily="'Courier New', monospace"
              fontWeight={900}
              fill={ch === '.' ? '#dc2626' : isInt && i >= 1 ? '#15803d' : '#1e293b'}
            >
              {ch}
            </text>
          ))}

          {/* Operator */}
          <text x={96} y={yB} textAnchor="middle" fontSize={32} fontWeight={900} fill="#2563eb">
            {p.op === '-' ? '−' : '+'}
          </text>

          {/* Second operand */}
          {p.b.split('').map((ch, i) => (
            <text
              key={`b-${i}`}
              x={colX[i]}
              y={yB}
              textAnchor="middle"
              fontSize={36}
              fontFamily="'Courier New', monospace"
              fontWeight={900}
              fill={ch === '.' ? '#dc2626' : '#1e293b'}
            >
              {ch}
            </text>
          ))}

          {/* Horizontal bar */}
          <line x1={74} y1={212} x2={290} y2={212} stroke="#1e293b" strokeWidth={3} strokeLinecap="round" />

          {/* Result digits */}
          {step >= 1 && (
            <text
              x={colX[2]}
              y={yR}
              textAnchor="middle"
              fontSize={36}
              fontFamily="'Courier New', monospace"
              fontWeight={900}
              fill="#16a34a"
            >
              {p.r[2]}
            </text>
          )}
          {step >= 2 && (
            <>
              <text
                x={colX[1]}
                y={yR}
                textAnchor="middle"
                fontSize={36}
                fontFamily="'Courier New', monospace"
                fontWeight={900}
                fill="#dc2626"
              >
                .
              </text>
              <text
                x={colX[0]}
                y={yR}
                textAnchor="middle"
                fontSize={36}
                fontFamily="'Courier New', monospace"
                fontWeight={900}
                fill="#16a34a"
              >
                {p.r[0]}
              </text>
            </>
          )}

          {/* Alignment note under vertical */}
          <text x={195} y={322} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#dc2626">
            {isInt ? '✨ 整数 5 补成 5.0，小数点串成一条红线！' : '🔴 红色虚线把小数点串成一条直线！'}
          </text>

          {/* Right explanation card */}
          <rect x={390} y={16} width={310} height={198} rx={14} fill="#eff6ff" stroke="#93c5fd" strokeWidth={1.8} />
          <text x={410} y={46} fontSize={14.5} fontWeight={800} fill="#1d4ed8">
            💡 元和角生活解释
          </text>
          {p.tipLines.map((line, i) => (
            <text key={line} x={410} y={82 + i * 36} fontSize={13.5} fontWeight={700} fill="#1e293b">
              {`${i + 1}. ${line}`}
            </text>
          ))}

          {/* Right warning card */}
          <rect x={390} y={230} width={310} height={114} rx={14} fill="#fef2f2" stroke="#fca5a5" strokeWidth={1.8} />
          <text x={410} y={260} fontSize={14} fontWeight={800} fill="#dc2626">
            🚨 本题避坑要点
          </text>
          <text x={410} y={292} fontSize={13} fontWeight={700} fill="#991b1b">
            {p.warn.slice(0, 19)}
          </text>
          {p.warn.length > 19 && (
            <text x={410} y={316} fontSize={13} fontWeight={700} fill="#991b1b">
              {p.warn.slice(19)}
            </text>
          )}

          {/* Bottom rule bar */}
          <rect x={20} y={358} width={680} height={46} rx={10} fill="#fefce8" stroke="#facc15" strokeWidth={1.6} />
          <text x={360} y={386} textAnchor="middle" fontSize={13.5} fontWeight={800} fill="#854d0e">
            🔑 竖式铁律：① 小数点对齐（整数先补 .0） → ② 从十分位算起（满十进一、退一当十） → ③ 得数对齐点上小数点！
          </text>
        </svg>

        {/* Controls below SVG */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 10 }}>
          {PROBLEMS.map((item, i) => (
            <button
              key={item.label}
              className={`${styles.controlBtn} ${pi === i ? styles.controlBtnActive : ''}`}
              onClick={() => {
                setPi(i);
                setStep(0);
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 8 }}>
          {STEP_LABELS.map((label, i) => (
            <button
              key={label}
              className={`${styles.controlBtn} ${step === i ? styles.controlBtnActive : ''}`}
              onClick={() => setStep(i)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
