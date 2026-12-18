'use client';

import React, { useState, useEffect } from 'react';
import { Sparkles, Play, RotateCcw, CheckCircle2 } from 'lucide-react';
import styles from '@/styles/animations.module.css';

type SceneType = 'apple' | 'stationery';
type ModeType = 'total' | 'perGroup' | 'groupCount';

const SCENES: Record<SceneType, { title: string; unitName: string; totalLabel: string; perGroupLabel: string; groupCountLabel: string; emoji: string }> = {
  apple: { title: '分苹果', unitName: '个', totalLabel: '总数', perGroupLabel: '每份数', groupCountLabel: '份数', emoji: '🍎' },
  stationery: { title: '买文具', unitName: '元', totalLabel: '总价', perGroupLabel: '单价', groupCountLabel: '数量', emoji: '✏️' },
};

const MODES: Record<ModeType, { label: string; formula: string; opSymbol: string }> = {
  total: { label: '求总数（乘法）', formula: '每份数 × 份数 = 总数', opSymbol: '×' },
  perGroup: { label: '求每份数（除法）', formula: '总数 ÷ 份数 = 每份数', opSymbol: '÷' },
  groupCount: { label: '求份数（除法）', formula: '总数 ÷ 每份数 = 份数', opSymbol: '÷' },
};

export default function MulDivRelationsLab() {
  const [scene, setScene] = useState<SceneType>('apple');
  const [mode, setMode] = useState<ModeType>('total');
  const [perGroupVal, setPerGroupVal] = useState(3);
  const [groupCountVal, setGroupCountVal] = useState(4);
  const [revealed, setRevealed] = useState(false);
  const [showSparkle, setShowSparkle] = useState(false);

  const totalVal = perGroupVal * groupCountVal;
  const sceneInfo = SCENES[scene];
  const modeInfo = MODES[mode];

  useEffect(() => { setRevealed(false); }, [mode]);

  const handleReveal = () => {
    setRevealed(true);
    setShowSparkle(true);
    setTimeout(() => setShowSparkle(false), 1500);
  };

  const handleReset = () => {
    setPerGroupVal(3);
    setGroupCountVal(4);
    setMode('total');
    setRevealed(false);
  };

  const getDisplayTotal = () => (revealed || mode !== 'total' ? totalVal : '?');
  const getDisplayPerGroup = () => (revealed || mode !== 'perGroup' ? perGroupVal : '?');
  const getDisplayGroupCount = () => (revealed || mode !== 'groupCount' ? groupCountVal : '?');

  const renderTriangle = () => {
    const topX = 175, topY = 98;
    const leftX = 82, leftY = 308;
    const rightX = 268, rightY = 308;
    const circleR = 40;

    const isTotalMode = mode === 'total';
    const isPerGroupMode = mode === 'perGroup';
    const isGroupCountMode = mode === 'groupCount';

    return (
      <g>
        {/* Lines */}
        <line x1={topX} y1={topY + circleR} x2={leftX} y2={leftY - circleR} stroke="#94a3b8" strokeWidth="2.5" />
        <line x1={topX} y1={topY + circleR} x2={rightX} y2={rightY - circleR} stroke="#94a3b8" strokeWidth="2.5" />
        <line x1={leftX + circleR} y1={leftY} x2={rightX - circleR} y2={rightY} stroke="#94a3b8" strokeWidth="2.5" />

        {/* Op symbols on edges */}
        {isTotalMode && (
          <>
            <text x={(topX + leftX) / 2 - 10} y={(topY + leftY) / 2 + 5} fontSize="22" fill="#e74c3c" fontWeight="bold">÷</text>
            <text x={(topX + rightX) / 2 + 10} y={(topY + rightY) / 2 + 5} fontSize="22" fill="#e74c3c" fontWeight="bold">÷</text>
            <text x={(leftX + rightX) / 2 - 8} y={leftY + 25} fontSize="26" fill="#2ecc71" fontWeight="bold">×</text>
          </>
        )}
        {isPerGroupMode && (
          <>
            <text x={(topX + rightX) / 2 + 10} y={(topY + rightY) / 2 + 5} fontSize="26" fill="#e74c3c" fontWeight="bold">÷</text>
            <text x={(topX + leftX) / 2 - 10} y={(topY + leftY) / 2 + 5} fontSize="22" fill="#94a3b8">×</text>
            <text x={(leftX + rightX) / 2 - 8} y={leftY + 25} fontSize="22" fill="#94a3b8">×</text>
          </>
        )}
        {isGroupCountMode && (
          <>
            <text x={(topX + leftX) / 2 - 10} y={(topY + leftY) / 2 + 5} fontSize="26" fill="#e74c3c" fontWeight="bold">÷</text>
            <text x={(topX + rightX) / 2 + 10} y={(topY + rightY) / 2 + 5} fontSize="22" fill="#94a3b8">×</text>
            <text x={(leftX + rightX) / 2 - 8} y={leftY + 25} fontSize="22" fill="#94a3b8">×</text>
          </>
        )}

        {/* Top circle - Total */}
        <circle cx={topX} cy={topY} r={circleR} fill={isTotalMode ? '#fff3cd' : revealed || mode === 'perGroup' || mode === 'groupCount' ? '#f8f9fa' : '#e9ecef'} stroke={isTotalMode ? '#f59e0b' : '#6c757d'} strokeWidth={isTotalMode ? 3.5 : 2} />
        <text x={topX} y={topY - 14} textAnchor="middle" fontSize="11" fill="#495057" fontWeight="bold">{sceneInfo.totalLabel}</text>
        <text x={topX} y={topY + 8} textAnchor="middle" fontSize="20" fill={isTotalMode ? '#d97706' : '#212529'} fontWeight="bold">
          {getDisplayTotal()}
        </text>
        <text x={topX} y={topY + 24} textAnchor="middle" fontSize="10" fill="#6c757d">{sceneInfo.unitName}</text>

        {/* Left circle - Per Group */}
        <circle cx={leftX} cy={leftY} r={circleR} fill={isPerGroupMode ? '#d1ecf1' : revealed || mode === 'total' || mode === 'groupCount' ? '#f8f9fa' : '#e9ecef'} stroke={isPerGroupMode ? '#0ea5e9' : '#6c757d'} strokeWidth={isPerGroupMode ? 3.5 : 2} />
        <text x={leftX} y={leftY - 14} textAnchor="middle" fontSize="11" fill="#495057" fontWeight="bold">{sceneInfo.perGroupLabel}</text>
        <text x={leftX} y={leftY + 8} textAnchor="middle" fontSize="20" fill={isPerGroupMode ? '#0369a1' : '#212529'} fontWeight="bold">
          {getDisplayPerGroup()}
        </text>
        <text x={leftX} y={leftY + 24} textAnchor="middle" fontSize="10" fill="#6c757d">{sceneInfo.unitName}</text>

        {/* Right circle - Group Count */}
        <circle cx={rightX} cy={rightY} r={circleR} fill={isGroupCountMode ? '#d4edda' : revealed || mode === 'total' || mode === 'perGroup' ? '#f8f9fa' : '#e9ecef'} stroke={isGroupCountMode ? '#22c55e' : '#6c757d'} strokeWidth={isGroupCountMode ? 3.5 : 2} />
        <text x={rightX} y={rightY - 14} textAnchor="middle" fontSize="11" fill="#495057" fontWeight="bold">{sceneInfo.groupCountLabel}</text>
        <text x={rightX} y={rightY + 8} textAnchor="middle" fontSize="20" fill={isGroupCountMode ? '#15803d' : '#212529'} fontWeight="bold">
          {getDisplayGroupCount()}
        </text>
        <text x={rightX} y={rightY + 24} textAnchor="middle" fontSize="10" fill="#6c757d">{sceneInfo.groupCountLabel}</text>

        {/* Title */}
        <text x={170} y={395} textAnchor="middle" fontSize="13" fill="#6b7280" fontWeight="bold">万能关系三角图</text>
      </g>
    );
  };

  const renderVisual = () => {
    const startX = 368;
    const startY = 64;
    const itemSize = 20;
    const maxPerRow = 3;
    const boxW = 96;
    const boxH = 104;

    const groups: React.ReactNode[] = [];
    const displayCount = groupCountVal;

    for (let g = 0; g < displayCount; g++) {
      const gx = startX + (g % 3) * 110;
      const gy = startY + Math.floor(g / 3) * 124;

      groups.push(
        <g key={`group-${g}`}>
          {/* Group box */}
          <rect x={gx} y={gy} width={boxW} height={boxH} rx="8" fill="#fef9c3" stroke="#fbbf24" strokeWidth="1.5" />
          <text x={gx + boxW / 2} y={gy + boxH - 8} textAnchor="middle" fontSize="11" fontWeight="bold" fill="#92400e">
            第{g + 1}份
          </text>
          {/* Items */}
          {Array.from({ length: perGroupVal }).map((_, i) => {
            const row = Math.floor(i / maxPerRow);
            const col = i % maxPerRow;
            return (
              <text key={`item-${g}-${i}`} x={gx + 22 + col * 26} y={gy + 24 + row * 24} textAnchor="middle" fontSize="16">
                {sceneInfo.emoji}
              </text>
            );
          })}
        </g>
      );
    }

    return (
      <g>
        <text x={525} y={32} textAnchor="middle" fontSize="14" fill="#374151" fontWeight="bold">
          {sceneInfo.title}示意图
        </text>
        {groups}
      </g>
    );
  };

  const renderFormula = () => {
    const formulaY = 365;
    const formulaX = 525;

    let formulaText = '';
    let highlightColor = '#e74c3c';

    if (mode === 'total') {
      formulaText = `${perGroupVal} × ${groupCountVal} = ${revealed ? totalVal : '?'}`;
      highlightColor = '#2ecc71';
    } else if (mode === 'perGroup') {
      formulaText = `${totalVal} ÷ ${groupCountVal} = ${revealed ? perGroupVal : '?'}`;
      highlightColor = '#3498db';
    } else {
      formulaText = `${totalVal} ÷ ${perGroupVal} = ${revealed ? groupCountVal : '?'}`;
      highlightColor = '#9b59b6';
    }

    return (
      <g>
        <rect x={formulaX - 130} y={formulaY - 20} width={260} height={40} rx="8" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1.5" />
        <text x={formulaX} y={formulaY + 6} textAnchor="middle" fontSize="18" fill={highlightColor} fontWeight="bold">
          {formulaText}
        </text>
      </g>
    );
  };

  return (
    <div className={styles.labContainer}>
      <div className={styles.labToolbar}>
        <span style={{ fontSize: '18px', fontWeight: 'bold', color: '#1e40af' }}>
          <Sparkles size={20} style={{ display: 'inline', marginRight: 6 }} />
          乘除关系实验室 — {sceneInfo.title}
        </span>
      </div>

      <div className={styles.canvasWrapper}>
        <svg viewBox="0 0 720 420" width="100%" height="100%" style={{ background: '#ffffff', borderRadius: '12px', border: '2px solid #e2e8f0' }}>
          {/* Background decoration */}
          <rect x="30" y="45" width="290" height="360" rx="12" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="1" />
          <rect x="350" y="45" width="350" height="360" rx="12" fill="#fffbeb" stroke="#fde68a" strokeWidth="1" />

          {renderTriangle()}
          {renderVisual()}
          {renderFormula()}

          {/* Sparkle effect */}
          {showSparkle && (
            <g>
              <text x={500} y={200} textAnchor="middle" fontSize="48">🎉</text>
            </g>
          )}
        </svg>

        {/* Controls below SVG */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '12px', alignItems: 'center' }}>
          {/* Scene switch */}
          <button
            className={scene === 'apple' ? styles.controlBtnActive : styles.controlBtn}
            onClick={() => setScene('apple')}
          >
            🍎 分苹果
          </button>
          <button
            className={scene === 'stationery' ? styles.controlBtnActive : styles.controlBtn}
            onClick={() => setScene('stationery')}
          >
            ✏️ 买文具
          </button>

          {/* Mode buttons */}
          <button
            className={mode === 'total' ? styles.controlBtnActive : styles.controlBtn}
            onClick={() => setMode('total')}
          >
            求总数（乘法）
          </button>
          <button
            className={mode === 'perGroup' ? styles.controlBtnActive : styles.controlBtn}
            onClick={() => setMode('perGroup')}
          >
            求每份数（除法）
          </button>
          <button
            className={mode === 'groupCount' ? styles.controlBtnActive : styles.controlBtn}
            onClick={() => setMode('groupCount')}
          >
            求份数（除法）
          </button>

          {/* Action buttons */}
          <button className={styles.controlBtn} onClick={handleReveal}>
            <CheckCircle2 size={16} style={{ display: 'inline', marginRight: 4 }} />
            揭晓答案
          </button>
          <button className={styles.controlBtn} onClick={handleReset}>
            <RotateCcw size={16} style={{ display: 'inline', marginRight: 4 }} />
            重置
          </button>
        </div>

        {/* Sliders */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', marginTop: '12px', alignItems: 'center' }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px' }}>
            <span style={{ fontWeight: 'bold', color: '#0369a1' }}>{sceneInfo.perGroupLabel}：</span>
            <input
              type="range"
              min={2}
              max={9}
              value={perGroupVal}
              onChange={(e) => { setPerGroupVal(Number(e.target.value)); setRevealed(false); }}
              style={{ width: '120px', accentColor: '#0ea5e9' }}
            />
            <span style={{ fontWeight: 'bold', fontSize: '16px', color: '#0369a1', minWidth: '24px' }}>{perGroupVal}</span>
          </label>

          <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px' }}>
            <span style={{ fontWeight: 'bold', color: '#15803d' }}>{sceneInfo.groupCountLabel}：</span>
            <input
              type="range"
              min={2}
              max={6}
              value={groupCountVal}
              onChange={(e) => { setGroupCountVal(Number(e.target.value)); setRevealed(false); }}
              style={{ width: '120px', accentColor: '#22c55e' }}
            />
            <span style={{ fontWeight: 'bold', fontSize: '16px', color: '#15803d', minWidth: '24px' }}>{groupCountVal}</span>
          </label>
        </div>

        {/* Hint */}
        <div style={{ marginTop: '10px', padding: '8px 12px', background: '#eff6ff', borderRadius: '8px', fontSize: '13px', color: '#1e40af' }}>
          💡 提示：{modeInfo.formula}。拖动滑块改变数字，点击「揭晓答案」验证结果！
        </div>
      </div>
    </div>
  );
}