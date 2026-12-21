'use client';

import React, { useState } from 'react';
import { Sparkles, RotateCcw } from 'lucide-react';
import styles from '@/styles/animations.module.css';

interface MixedQuestion {
  btnLabel: string;
  title: string;
  step1: string[];
  bridgeLabel: string;
  bridgeOp: string;
  bridgeRes: string;
  finalOp: string;
  finalRes: string;
  isMulFirst: boolean;
  typeLabel: string;
  tip: string;
}

const QS: MixedQuestion[] = [
  {
    btnLabel: '① 彩笔分人（先×后÷）',
    title: '3盒彩笔每盒4支，平均分给6人，每人分几支？',
    step1: ['每盒 4 支', '一共 3 盒', '平均分给 6 人'],
    bridgeLabel: '桥梁数：彩笔总数',
    bridgeOp: '3 × 4',
    bridgeRes: '12 支',
    finalOp: '12 ÷ 6',
    finalRes: '2 支',
    isMulFirst: true,
    typeLabel: '先乘后除（先求总数再重分）',
    tip: '不知道一共有多少支彩笔，先用乘法搭出「总数」这座桥！',
  },
  {
    btnLabel: '② 苹果装袋（先×后÷）',
    title: '4盘苹果每盘6个，平均装进3个袋子，每袋几个？',
    step1: ['每盘 6 个', '一共 4 盘', '装进 3 个袋子'],
    bridgeLabel: '桥梁数：苹果总数',
    bridgeOp: '4 × 6',
    bridgeRes: '24 个',
    finalOp: '24 ÷ 3',
    finalRes: '8 个',
    isMulFirst: true,
    typeLabel: '先乘后除（先求总数再重分）',
    tip: '先用乘法算出一共有 24 个苹果，再平均装进 3 个袋子！',
  },
  {
    btnLabel: '③ 买面包（先÷后×）',
    title: '12元买了3个同样的面包，买5个这样的面包要几元？',
    step1: ['3个共 12 元', '单价相同', '要买 5 个'],
    bridgeLabel: '桥梁数：1个面包单价',
    bridgeOp: '12 ÷ 3',
    bridgeRes: '4 元',
    finalOp: '4 × 5',
    finalRes: '20 元',
    isMulFirst: false,
    typeLabel: '先除后乘（先求1份单价）',
    tip: '不知道 1 个面包多少钱，先用除法搭出「单价」这座桥！',
  },
  {
    btnLabel: '④ 买笔记本（先÷后×）',
    title: '18元买了3本同样的笔记本，买4本要几元？',
    step1: ['3本共 18 元', '单价相同', '要买 4 本'],
    bridgeLabel: '桥梁数：1本笔记本单价',
    bridgeOp: '18 ÷ 3',
    bridgeRes: '6 元',
    finalOp: '6 × 4',
    finalRes: '24 元',
    isMulFirst: false,
    typeLabel: '先除后乘（先求1份单价）',
    tip: '先用除法算出 1 本笔记本 6 元，再乘 4 本得出总价！',
  },
];

export default function MulDivMixedLab() {
  const [qi, setQi] = useState(0);
  const [step, setStep] = useState(3);
  const q = QS[qi];
  const bc = q.isMulFirst ? '#7c3aed' : '#2563eb';
  const bcBg = q.isMulFirst ? '#f5f3ff' : '#eff6ff';

  return (
    <div className={styles.labContainer}>
      <div className={styles.labToolbar}>
        <Sparkles size={20} color={bc} />
        <span style={{ fontWeight: 700, fontSize: 16, color: '#1e293b' }}>表内乘、除法综合运用 · 桥梁两步流程图</span>
        <button className={styles.controlBtn} onClick={() => setStep(1)}>
          <RotateCcw size={14} /> 从第1步重看
        </button>
      </div>

      <div className={styles.canvasWrapper}>
        <svg viewBox="0 0 720 420" width="100%" style={{ background: '#f8fafc', borderRadius: 12, display: 'block' }}>
          <defs>
            <marker id="mixArrow" markerWidth={8} markerHeight={8} refX={6} refY={4} orient="auto">
              <path d="M0,0 L8,4 L0,8 Z" fill="#64748b" />
            </marker>
          </defs>

          {/* Problem title banner */}
          <rect x={20} y={12} width={680} height={46} rx={10} fill="#eef2ff" stroke="#a5b4fc" strokeWidth={1.6} />
          <text x={360} y={40} textAnchor="middle" fontSize={15.5} fontWeight={800} fill="#312e81">
            {q.title}
          </text>

          {/* Step 1: Known conditions */}
          <rect x={20} y={70} width={680} height={78} rx={10} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.5} />
          <text x={360} y={91} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#4f46e5">
            📋 第 1 步：审题找已知条件（还缺中间的“桥梁数”）
          </text>
          {q.step1.map((s, i) => (
            <g key={s}>
              <rect x={44 + i * 218} y={102} width={196} height={36} rx={8} fill="#f1f5f9" stroke="#cbd5e1" strokeWidth={1.2} />
              <text x={142 + i * 218} y={125} textAnchor="middle" fontSize={14} fontWeight={700} fill="#1e293b">
                {s}
              </text>
            </g>
          ))}

          {/* Arrow 1 -> 2 */}
          <line x1={360} y1={148} x2={360} y2={170} stroke="#64748b" strokeWidth={2.2} markerEnd="url(#mixArrow)" />

          {/* Step 2: Bridge */}
          {step >= 2 ? (
            <g>
              <rect x={120} y={174} width={480} height={78} rx={12} fill={bcBg} stroke={bc} strokeWidth={2} />
              <text x={360} y={196} textAnchor="middle" fontSize={13} fontWeight={800} fill={bc}>
                {`🌉 第 2 步：先算${q.bridgeLabel}`}
              </text>
              <rect x={210} y={206} width={300} height={36} rx={8} fill={bc} />
              <text x={360} y={230} textAnchor="middle" fontSize={19} fontWeight={900} fill="#ffffff">
                {`${q.bridgeOp} = ${q.bridgeRes}`}
              </text>
            </g>
          ) : (
            <g>
              <rect x={120} y={174} width={480} height={78} rx={12} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.6} strokeDasharray="6 3" />
              <text x={360} y={218} textAnchor="middle" fontSize={14} fontWeight={700} fill="#64748b">
                点击「第2步：算桥梁数」，揭晓先算什么！
              </text>
            </g>
          )}

          {/* Arrow 2 -> 3 */}
          <line x1={360} y1={252} x2={360} y2={274} stroke="#64748b" strokeWidth={2.2} markerEnd="url(#mixArrow)" />

          {/* Step 3: Final Answer */}
          {step >= 3 ? (
            <g>
              <rect x={120} y={278} width={480} height={78} rx={12} fill="#ecfdf5" stroke="#16a34a" strokeWidth={2} />
              <text x={360} y={300} textAnchor="middle" fontSize={13} fontWeight={800} fill="#15803d">
                ✅ 第 3 步：带着桥梁数，算出最终答案
              </text>
              <rect x={210} y={310} width={300} height={36} rx={8} fill="#16a34a" />
              <text x={360} y={334} textAnchor="middle" fontSize={19} fontWeight={900} fill="#ffffff">
                {`${q.finalOp} = ${q.finalRes}`}
              </text>
            </g>
          ) : (
            <g>
              <rect x={120} y={278} width={480} height={78} rx={12} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.6} strokeDasharray="6 3" />
              <text x={360} y={322} textAnchor="middle" fontSize={14} fontWeight={700} fill="#64748b">
                点击「第3步：算出答案」，完成两步接力！
              </text>
            </g>
          )}

          {/* Bottom rule banner */}
          <rect x={20} y={368} width={680} height={40} rx={10} fill="#fefce8" stroke="#facc15" strokeWidth={1.5} />
          <text x={360} y={393} textAnchor="middle" fontSize={13} fontWeight={800} fill="#92400e">
            {step === 1
              ? `💡 思路提示：${q.tip}`
              : `🔑 模型识别：${q.typeLabel} · 口诀：要总数先乘，要1份先除！`}
          </text>
        </svg>

        {/* Controls below SVG */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 10 }}>
          {QS.map((item, i) => (
            <button
              key={item.btnLabel}
              className={`${styles.controlBtn} ${qi === i ? styles.controlBtnActive : ''}`}
              onClick={() => {
                setQi(i);
                setStep(1);
              }}
            >
              {item.btnLabel}
            </button>
          ))}
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 8 }}>
          {[
            { l: '第1步：审题找桥梁', s: 1 },
            { l: '第2步：算中间桥梁数', s: 2 },
            { l: '第3步：算出最终答案', s: 3 },
          ].map((b) => (
            <button
              key={b.s}
              className={`${styles.controlBtn} ${step === b.s ? styles.controlBtnActive : ''}`}
              onClick={() => setStep(b.s)}
            >
              {b.l}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
