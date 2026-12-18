'use client';
import React, { useState, useEffect } from 'react';
import { Sparkles, Play, RotateCcw, CheckCircle2 } from 'lucide-react';
import styles from '@/styles/animations.module.css';

interface Scenario {
  id: number;
  name: string;
  item1Name: string;
  item1Price: number;
  item1Est: number;
  item2Name: string;
  item2Price: number;
  item2Est: number;
  budget: number;
  estimateDir: 'up' | 'down';
  conclusion: 'enough' | 'notEnough';
  emoji1: string;
  emoji2: string;
}

const scenarios: Scenario[] = [
  { id: 0, name: '往大估·肯定够', item1Name: '书包', item1Price: 298, item1Est: 300, item2Name: '台灯', item2Price: 195, item2Est: 200, budget: 500, estimateDir: 'up', conclusion: 'enough', emoji1: '🎒', emoji2: '💡' },
  { id: 1, name: '往小估·肯定不够', item1Name: '自行车', item1Price: 312, item1Est: 300, item2Name: '滑板车', item2Price: 218, item2Est: 200, budget: 500, estimateDir: 'down', conclusion: 'notEnough', emoji1: '🚲', emoji2: '🛴' },
  { id: 2, name: '往大估·肯定够', item1Name: '点读笔', item1Price: 389, item1Est: 400, item2Name: '地球仪', item2Price: 196, item2Est: 200, budget: 600, estimateDir: 'up', conclusion: 'enough', emoji1: '🖊️', emoji2: '🌍' },
  { id: 3, name: '往小估·肯定不够', item1Name: '足球', item1Price: 208, item1Est: 200, item2Name: '球鞋', item2Price: 315, item2Est: 300, budget: 500, estimateDir: 'down', conclusion: 'notEnough', emoji1: '⚽', emoji2: '👟' },
];

const stepLabels = ['观察价格', '估算取整', '推理结论'];

export default function AdditionEstimationLab() {
  const [scenarioIndex, setScenarioIndex] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showResult, setShowResult] = useState(false);

  const sc = scenarios[scenarioIndex];
  const actualTotal = sc.item1Price + sc.item2Price;
  const estTotal = sc.item1Est + sc.item2Est;
  const isUp = sc.estimateDir === 'up';

  useEffect(() => {
    if (!isPlaying) return;
    if (currentStep >= 3) { setIsPlaying(false); return; }
    const timer = setTimeout(() => setCurrentStep((s) => s + 1), 2200);
    return () => clearTimeout(timer);
  }, [isPlaying, currentStep]);

  const handlePlay = () => {
    if (currentStep >= 3) { setCurrentStep(0); setShowResult(false); }
    setIsPlaying(true);
  };
  const handleReset = () => { setCurrentStep(0); setIsPlaying(false); setShowResult(false); };
  const handleNext = () => {
    if (currentStep < 2) {
      setCurrentStep((s) => s + 1);
      if (currentStep === 1) setShowResult(true);
    } else {
      setCurrentStep(3);
      setShowResult(true);
    }
  };
  const handleScenario = (idx: number) => { setScenarioIndex(idx); setCurrentStep(0); setIsPlaying(false); setShowResult(false); };

  const axisX1 = 65;
  const axisX2 = 680;
  const axisY = 358;
  const axisMax = 700;
  const priceToX = (p: number) => axisX1 + ((axisX2 - axisX1) * p) / axisMax;

  const budgetX = priceToX(sc.budget);
  const estTotalX = priceToX(estTotal);
  const actualTotalX = priceToX(actualTotal);

  return (
    <div className={styles.labContainer}>
      <div className={styles.labToolbar}>
        <span style={{ fontSize: 18, fontWeight: 'bold', color: '#4a3db5' }}>
          <Sparkles size={20} style={{ verticalAlign: 'middle', marginRight: 6 }} />
          加法估算实验室 — 钱够不够？
        </span>
      </div>

      {/* Scenario selector */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, padding: '4px 12px' }}>
        {scenarios.map((s, i) => (
          <button
            key={s.id}
            className={i === scenarioIndex ? `${styles.controlBtn} ${styles.controlBtnActive}` : styles.controlBtn}
            onClick={() => handleScenario(i)}
            style={{ fontSize: 13 }}
          >
            {s.emoji1}{s.item1Name}+{s.emoji2}{s.item2Name} 带{s.budget}元
          </button>
        ))}
      </div>

      {/* Step indicator */}
      <div style={{ display: 'flex', gap: 6, padding: '4px 12px', alignItems: 'center' }}>
        {stepLabels.map((label, i) => (
          <div key={i} style={{
            padding: '3px 12px', borderRadius: 14, fontSize: 13, fontWeight: 600,
            background: currentStep > i ? '#4caf50' : currentStep === i ? '#ff9800' : '#e0e0e0',
            color: currentStep >= i ? '#fff' : '#888',
          }}>
            {i + 1}.{label}
          </div>
        ))}
      </div>

      <div className={styles.canvasWrapper}>
        <svg viewBox="0 0 720 420" width="100%" style={{ display: 'block', background: '#f8f9ff', borderRadius: 12 }}>
          {/* ===== Title bar ===== */}
          <rect x={15} y={10} width={690} height={32} rx={8} fill="#eef0ff" />
          <text x={360} y={32} textAnchor="middle" fontSize={15} fontWeight="bold" fill="#4a3db5">
            {sc.item1Name}({sc.item1Price}元) + {sc.item2Name}({sc.item2Price}元)，带{sc.budget}元够吗？
          </text>

          {/* ===== Item Card 1 ===== */}
          <rect x={30} y={52} width={290} height={100} rx={14} fill="#fff" stroke="#7c6ce0" strokeWidth={2.5} />
          <text x={175} y={80} textAnchor="middle" fontSize={32}>{sc.emoji1}</text>
          <text x={175} y={104} textAnchor="middle" fontSize={16} fontWeight="bold" fill="#333">
            {sc.item1Name}：{sc.item1Price}元
          </text>
          {currentStep >= 1 && (
            <text x={175} y={134} textAnchor="middle" fontSize={15} fontWeight="bold" fill={isUp ? '#2e7d32' : '#e65100'}>
              {sc.item1Price} → {sc.item1Est}（{isUp ? '往大估' : '往小估'}）
            </text>
          )}

          {/* ===== Item Card 2 ===== */}
          <rect x={390} y={52} width={290} height={100} rx={14} fill="#fff" stroke="#e07c5c" strokeWidth={2.5} />
          <text x={535} y={80} textAnchor="middle" fontSize={32}>{sc.emoji2}</text>
          <text x={535} y={104} textAnchor="middle" fontSize={16} fontWeight="bold" fill="#333">
            {sc.item2Name}：{sc.item2Price}元
          </text>
          {currentStep >= 1 && (
            <text x={535} y={134} textAnchor="middle" fontSize={15} fontWeight="bold" fill={isUp ? '#2e7d32' : '#e65100'}>
              {sc.item2Price} → {sc.item2Est}（{isUp ? '往大估' : '往小估'}）
            </text>
          )}

          {/* ===== Plus sign between cards ===== */}
          <text x={355} y={108} textAnchor="middle" fontSize={28} fontWeight="bold" fill="#666">+</text>

          {/* ===== Estimation summary (step >= 1) ===== */}
          {currentStep >= 1 && (
            <rect x={130} y={165} width={460} height={38} rx={10} fill={isUp ? '#e8f5e9' : '#fff3e0'} stroke={isUp ? '#4caf50' : '#ff9800'} strokeWidth={2} />
          )}
          {currentStep >= 1 && (
            <text x={360} y={190} textAnchor="middle" fontSize={16} fontWeight="bold" fill={isUp ? '#2e7d32' : '#e65100'}>
              {isUp ? '往大估：' : '往小估：'}{sc.item1Est} + {sc.item2Est} = {estTotal}元（预算{sc.budget}元）
            </text>
          )}

          {/* ===== Reasoning box (step >= 2) ===== */}
          {currentStep >= 2 && (
            <rect x={100} y={215} width={520} height={48} rx={10} fill="#fffde7" stroke="#fbc02d" strokeWidth={2} />
          )}
          {currentStep >= 2 && (
            <text x={360} y={237} textAnchor="middle" fontSize={14} fontWeight="bold" fill="#333">
              {isUp
                ? '实际价格都估大了 → 实际总价一定小于' + estTotal + '元'
                : '实际价格都估小了 → 实际总价一定大于' + estTotal + '元'}
            </text>
          )}
          {currentStep >= 2 && (
            <text x={360} y={255} textAnchor="middle" fontSize={14} fontWeight="bold" fill="#555">
              {isUp
                ? '估算总价' + estTotal + (estTotal <= sc.budget ? ' ≤ ' : ' > ') + '预算' + sc.budget + '元 → 实际一定够！'
                : '估算总价' + estTotal + (estTotal >= sc.budget ? ' ≥ ' : '<') + '预算' + sc.budget + '元 → 实际一定不够！'}
            </text>
          )}

          {/* ===== Number line ===== */}
          <line x1={axisX1} y1={axisY} x2={axisX2} y2={axisY} stroke="#555" strokeWidth={2.5} />
          {[0, 100, 200, 300, 400, 500, 600, 700].map((v) => {
            const x = priceToX(v);
            return (
              <g key={v}>
                <line x1={x} y1={axisY - 5} x2={x} y2={axisY + 5} stroke="#555" strokeWidth={1.5} />
                <text x={x} y={axisY + 20} textAnchor="middle" fontSize={11} fill="#666">{v}</text>
              </g>
            );
          })}

          {/* Budget red line */}
          <line x1={budgetX} y1={axisY - 35} x2={budgetX} y2={axisY + 8} stroke="#e53935" strokeWidth={3} strokeDasharray="6,3" />
          <rect x={budgetX - 28} y={axisY - 50} width={56} height={18} rx={4} fill="#e53935" />
          <text x={budgetX} y={axisY - 37} textAnchor="middle" fontSize={11} fontWeight="bold" fill="#fff">预算{sc.budget}</text>

          {/* Estimated total marker (step >= 1) */}
          {currentStep >= 1 && (
            <g>
              <polygon points={`${estTotalX},${axisY - 8} ${estTotalX - 7},${axisY - 20} ${estTotalX + 7},${axisY - 20}`} fill={isUp ? '#4caf50' : '#ff9800'} />
              <rect x={estTotalX - 36} y={axisY - 38} width={72} height={16} rx={4} fill={isUp ? '#4caf50' : '#ff9800'} />
              <text x={estTotalX} y={axisY - 26} textAnchor="middle" fontSize={10} fontWeight="bold" fill="#fff">估算{estTotal}</text>
            </g>
          )}

          {/* Actual total marker (step >= 2) */}
          {currentStep >= 2 && (
            <g>
              <polygon points={`${actualTotalX},${axisY - 8} ${actualTotalX - 7},${axisY + 4} ${actualTotalX + 7},${axisY + 4}`} fill="#1565c0" />
              <rect x={actualTotalX - 36} y={axisY + 26} width={72} height={16} rx={4} fill="#1565c0" />
              <text x={actualTotalX} y={axisY + 38} textAnchor="middle" fontSize={10} fontWeight="bold" fill="#fff">实际{actualTotal}</text>
            </g>
          )}

          {/* Direction arrow on number line (step >= 2) */}
          {currentStep >= 2 && (
            <g>
              {isUp ? (
                <>
                  <line x1={actualTotalX + 5} y1={axisY - 60} x2={estTotalX - 5} y2={axisY - 60} stroke="#4caf50" strokeWidth={2.5} markerEnd="url(#arrowGreen)" />
                  <text x={(actualTotalX + estTotalX) / 2} y={axisY - 65} textAnchor="middle" fontSize={11} fill="#2e7d32">实际 &lt; {estTotal}</text>
                </>
              ) : (
                <>
                  <line x1={estTotalX + 5} y1={axisY - 60} x2={actualTotalX - 5} y2={axisY - 60} stroke="#ff9800" strokeWidth={2.5} markerEnd="url(#arrowOrange)" />
                  <text x={(estTotalX + actualTotalX) / 2} y={axisY - 65} textAnchor="middle" fontSize={11} fill="#e65100">实际 &gt; {estTotal}</text>
                </>
              )}
            </g>
          )}

          {/* Conclusion banner (step >= 3) */}
          {currentStep >= 3 && (
            <g>
              <rect x={160} y={268} width={400} height={34} rx={10} fill={sc.conclusion === 'enough' ? '#c8e6c9' : '#ffcdd2'} stroke={sc.conclusion === 'enough' ? '#388e3c' : '#d32f2f'} strokeWidth={2.5} />
              <text x={360} y={291} textAnchor="middle" fontSize={16} fontWeight="bold" fill={sc.conclusion === 'enough' ? '#2e7d32' : '#c62828'}>
                {sc.conclusion === 'enough' ? '✅ 一定够！放心买！' : '❌ 一定不够！还差一些呢！'}
              </text>
            </g>
          )}

          {/* Arrow marker definitions */}
          <defs>
            <marker id="arrowEst" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
              <polygon points="0,0 8,3 0,6" fill={isUp ? '#4caf50' : '#ff9800'} />
            </marker>
            <marker id="arrowGreen" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
              <polygon points="0,0 8,3 0,6" fill="#4caf50" />
            </marker>
            <marker id="arrowOrange" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
              <polygon points="0,0 8,3 0,6" fill="#ff9800" />
            </marker>
          </defs>

          {/* Watermark */}
          <text x={700} y={412} textAnchor="end" fontSize={10} fill="#ccc">加法估算实验室 v1.0</text>
        </svg>
      </div>

      {/* Control buttons below SVG */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, padding: '8px 12px' }}>
        {!isPlaying ? (
          <button className={styles.controlBtn} onClick={handlePlay}>
            <Play size={16} style={{ verticalAlign: 'middle', marginRight: 4 }} />自动演示
          </button>
        ) : (
          <button className={`${styles.controlBtn} ${styles.controlBtnActive}`} onClick={() => setIsPlaying(false)}>
            <Play size={16} style={{ verticalAlign: 'middle', marginRight: 4 }} />播放中...
          </button>
        )}
        <button className={styles.controlBtn} onClick={handleNext} disabled={currentStep >= 3}>
          下一步 →
        </button>
        <button className={styles.controlBtn} onClick={handleReset}>
          <RotateCcw size={16} style={{ verticalAlign: 'middle', marginRight: 4 }} />重置
        </button>
      </div>

      {/* Knowledge tip */}
      <div style={{ padding: '8px 16px', fontSize: 13, color: '#555', lineHeight: 1.7 }}>
        <strong style={{ color: '#4a3db5' }}>💡 估算小窍门：</strong>
        {isUp
          ? '把价格往大估（估成更大的整百数），如果估大了都够，那实际肯定够！'
          : '把价格往小估（估成更小的整百数），如果估小了都不够，那实际肯定不够！'}
      </div>

      {showResult && currentStep >= 2 && (
        <div style={{ padding: '4px 16px', display: 'flex', alignItems: 'center', gap: 6 }}>
          <CheckCircle2 size={18} color="#4caf50" />
          <span style={{ fontSize: 13, color: '#2e7d32' }}>
            验证：实际 {sc.item1Price} + {sc.item2Price} = {actualTotal}元，预算{sc.budget}元 → {sc.conclusion === 'enough' ? '够了！' : '不够！'}
          </span>
        </div>
      )}
    </div>
  );
}