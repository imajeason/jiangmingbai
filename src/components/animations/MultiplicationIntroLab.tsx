'use client';

import React, { useState, useEffect } from 'react';
import { Sparkles, Play, Pause, RotateCcw, ChevronRight, CheckCircle2 } from 'lucide-react';
import styles from '@/styles/animations.module.css';

const COLORS = ['#FF6B6B', '#4ECDC4', '#FFD93D', '#6BCB77', '#4D96FF', '#FF922B'];
const APPLE_COLORS = ['#E74C3C', '#E74C3C', '#E74C3C', '#E74C3C', '#E74C3C', '#E74C3C'];

export default function MultiplicationIntroLab() {
  const [perGroup, setPerGroup] = useState(3);
  const [groupCount, setGroupCount] = useState(4);
  const [lastDiffMode, setLastDiffMode] = useState(false);
  const [showMagic, setShowMagic] = useState(false);
  const [animPhase, setAnimPhase] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    setShowMagic(false);
    setAnimPhase(0);
  }, [perGroup, groupCount, lastDiffMode]);

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      setAnimPhase((p) => {
        if (p >= 2) {
          setPlaying(false);
          return 2;
        }
        return p + 1;
      });
    }, 1200);
    return () => clearInterval(timer);
  }, [playing]);

  const startMagic = () => {
    setShowMagic(false);
    setAnimPhase(0);
    setPlaying(true);
  };

  const reset = () => {
    setPerGroup(3);
    setGroupCount(4);
    setLastDiffMode(false);
    setShowMagic(false);
    setAnimPhase(0);
    setPlaying(false);
  };

  const actualCounts = Array.from({ length: groupCount }, (_, i) => {
    if (lastDiffMode && i === groupCount - 1) return perGroup - 1;
    return perGroup;
  });

  const totalSum = actualCounts.reduce((a, b) => a + b, 0);
  const canConvert = !lastDiffMode;

  const presets = [
    { label: '3组×4个', pg: 4, gc: 3 },
    { label: '5组×2个', pg: 2, gc: 5 },
    { label: '4组×6个', pg: 6, gc: 4 },
    { label: '2组×5个', pg: 5, gc: 2 },
  ];

  // SVG layout calculations
  const svgW = 720;
  const svgH = 420;
  const trayAreaTop = 38;
  const trayAreaHeight = 200;
  const formulaAreaTop = 250;

  const maxTrayWidth = svgW - 60;
  const trayGap = 16;
  const totalGaps = (groupCount - 1) * trayGap;
  const trayWidth = Math.min(140, (maxTrayWidth - totalGaps) / groupCount);
  const totalTrayWidth = groupCount * trayWidth + totalGaps;
  const startX = (svgW - totalTrayWidth) / 2;

  const dotRadius = Math.min(16, (trayWidth - 20) / (Math.ceil(Math.sqrt(perGroup)) * 2.5));
  const trayHeight = 130;

  return (
    <div className={styles.labContainer}>
      {/* Toolbar */}
      <div className={styles.labToolbar}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          <Sparkles size={20} color="#FFD93D" />
          <span style={{ fontWeight: 700, fontSize: 16, color: '#fff' }}>乘法的初步认识</span>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {presets.map((p) => (
            <button
              key={p.label}
              className={perGroup === p.pg && groupCount === p.gc ? styles.controlBtnActive : styles.controlBtn}
              onClick={() => { setPerGroup(p.pg); setGroupCount(p.gc); }}
              style={{ fontSize: 13, padding: '4px 12px' }}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* Controls */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, padding: '8px 16px', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <span style={{ fontSize: 13, color: '#555', fontWeight: 600 }}>每组有几个：</span>
          <input
            type="range"
            min={2}
            max={6}
            value={perGroup}
            onChange={(e) => setPerGroup(Number(e.target.value))}
            style={{ width: 100, accentColor: '#4D96FF' }}
          />
          <span style={{ fontWeight: 700, color: '#4D96FF', fontSize: 15 }}>{perGroup}</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <span style={{ fontSize: 13, color: '#555', fontWeight: 600 }}>一共几组：</span>
          <input
            type="range"
            min={2}
            max={6}
            value={groupCount}
            onChange={(e) => setGroupCount(Number(e.target.value))}
            style={{ width: 100, accentColor: '#6BCB77' }}
          />
          <span style={{ fontWeight: 700, color: '#6BCB77', fontSize: 15 }}>{groupCount}</span>
        </div>
        <button
          className={lastDiffMode ? styles.controlBtnActive : styles.controlBtn}
          onClick={() => setLastDiffMode(!lastDiffMode)}
          style={{ fontSize: 13, padding: '4px 12px', background: lastDiffMode ? '#FF6B6B' : undefined }}
        >
          {lastDiffMode ? '最后一组不同（避坑）' : '加数全相同'}
        </button>
      </div>

      {/* Canvas */}
      <div className={styles.canvasWrapper}>
        <svg viewBox={`0 0 ${svgW} ${svgH}`} style={{ width: '100%', height: 'auto', display: 'block' }}>
          {/* Background */}
          <rect x="0" y="0" width={svgW} height={svgH} rx="16" fill="#F8F9FA" />

          {/* Title bar */}
          <rect x="0" y="0" width={svgW} height={24} rx="16" fill="#E9ECEF" />
          <text x={svgW / 2} y={17} textAnchor="middle" fontSize="13" fill="#868E96" fontWeight="600">
            {'拖拽滑块或点击预设，探索乘法的秘密！'}
          </text>

          {/* Trays */}
          {actualCounts.map((count, gi) => {
            const tx = startX + gi * (trayWidth + trayGap);
            const ty = trayAreaTop;
            const isLastDiff = lastDiffMode && gi === groupCount - 1;

            return (
              <g key={gi}>
                {/* Tray background */}
                <rect
                  x={tx}
                  y={ty}
                  width={trayWidth}
                  height={trayHeight}
                  rx="14"
                  fill={isLastDiff ? '#FFF3F3' : '#FFFFFF'}
                  stroke={COLORS[gi % COLORS.length]}
                  strokeWidth="2.5"
                  strokeDasharray={isLastDiff ? '6 3' : 'none'}
                />
                {/* Group label */}
                <rect x={tx + trayWidth / 2 - 24} y={ty - 10} width={48} height={20} rx="10" fill={COLORS[gi % COLORS.length]} />
                <text x={tx + trayWidth / 2} y={ty + 4} textAnchor="middle" fontSize="11" fill="#fff" fontWeight="700">
                  {'第' + (gi + 1) + '组'}
                </text>

                {/* Apples/dots */}
                {Array.from({ length: count }, (_, di) => {
                  const cols = Math.min(count, Math.ceil(trayWidth / (dotRadius * 2.8)));
                  const rows = Math.ceil(count / cols);
                  const col = di % cols;
                  const row = Math.floor(di / cols);
                  const cellW = (trayWidth - 16) / cols;
                  const cellH = (trayHeight - 30) / rows;
                  const cx = tx + 8 + col * cellW + cellW / 2;
                  const cy = ty + 24 + row * cellH + cellH / 2;

                  return (
                    <g key={di}>
                      {/* Apple body */}
                      <circle cx={cx} cy={cy} r={dotRadius} fill="#E74C3C" />
                      {/* Apple highlight */}
                      <circle cx={cx - dotRadius * 0.25} cy={cy - dotRadius * 0.25} r={dotRadius * 0.3} fill="#FF8A8A" opacity="0.6" />
                      {/* Stem */}
                      <line x1={cx} y1={cy - dotRadius} x2={cx + 2} y2={cy - dotRadius - 5} stroke="#5D4037" strokeWidth="1.5" strokeLinecap="round" />
                      {/* Leaf */}
                      <ellipse cx={cx + 4} cy={cy - dotRadius - 4} rx="4" ry="2.5" fill="#6BCB77" transform={`rotate(30 ${cx + 4} ${cy - dotRadius - 4})`} />
                    </g>
                  );
                })}

                {/* Count label under tray */}
                <text x={tx + trayWidth / 2} y={ty + trayHeight + 18} textAnchor="middle" fontSize="14" fill="#333" fontWeight="700">
                  {count + '个'}
                </text>

                {/* Plus sign between groups */}
                {gi < groupCount - 1 && (
                  <text x={tx + trayWidth + trayGap / 2} y={ty + trayHeight / 2 + 6} textAnchor="middle" fontSize="22" fill="#868E96" fontWeight="700">
                    +
                  </text>
                )}
              </g>
            );
          })}

          {/* Warning banner for lastDiffMode */}
          {lastDiffMode && (
            <g>
              <rect x={svgW / 2 - 220} y={trayAreaTop + trayHeight + 30} width="440" height="36" rx="18" fill="#FFF3CD" stroke="#FFD93D" strokeWidth="2" />
              <text x={svgW / 2} y={trayAreaTop + trayHeight + 53} textAnchor="middle" fontSize="14" fill="#E67700" fontWeight="700">
                {'⚠️ 加数不完全相同，不能直接写成乘法哦！'}
              </text>
            </g>
          )}

          {/* Addition formula */}
          <g>
            <rect x={40} y={formulaAreaTop} width={svgW - 80} height={54} rx="12" fill="#E8F5E9" stroke="#6BCB77" strokeWidth="2" />
            <text x={svgW / 2} y={formulaAreaTop + 19} textAnchor="middle" fontSize="13" fill="#2E7D32" fontWeight="700">
              {canConvert
                ? `连加算式（${groupCount} 个 ${perGroup} 相加）：`
                : '连加算式（加数不完全相同，不能直接改乘法）：'}
            </text>
            <text x={svgW / 2} y={formulaAreaTop + 42} textAnchor="middle" fontSize="19" fill="#1B5E20" fontWeight="800" fontFamily="var(--font-mono)">
              {`${actualCounts.join(' + ')} = ${totalSum}`}
            </text>
          </g>

          {/* Magic multiplication formula */}
          {canConvert && (animPhase >= 1 || showMagic) && (
            <g opacity={animPhase >= 2 || showMagic ? 1 : 0.5}>
              <rect x={40} y={formulaAreaTop + 60} width={svgW - 80} height={70} rx="12" fill="#EDE7F6" stroke="#7C4DFF" strokeWidth="2" />

              {/* Sparkle effects */}
              {(animPhase >= 1 || showMagic) && (
                <>
                  <text x={80} y={formulaAreaTop + 85} fontSize="16">✨</text>
                  <text x={svgW - 90} y={formulaAreaTop + 85} fontSize="16">✨</text>
                </>
              )}

              <text x={svgW / 2} y={formulaAreaTop + 78} textAnchor="middle" fontSize="13" fill="#4A148C" fontWeight="600">
                {'🪄 乘法魔法转换！'}
              </text>

              {/* Multiplication formula with labels */}
              <g>
                {/* "份数 × 每份数 = 积" structure */}
                <text x={svgW / 2 - 80} y={formulaAreaTop + 105} textAnchor="middle" fontSize="24" fill="#7C4DFF" fontWeight="800">
                  {String(groupCount)}
                </text>
                <text x={svgW / 2 - 80} y={formulaAreaTop + 120} textAnchor="middle" fontSize="10" fill="#9E9E9E">
                  {'（份数）'}
                </text>

                <text x={svgW / 2 - 40} y={formulaAreaTop + 105} textAnchor="middle" fontSize="24" fill="#E67700" fontWeight="800">
                  {'×'}
                </text>
                <text x={svgW / 2 - 40} y={formulaAreaTop + 120} textAnchor="middle" fontSize="10" fill="#9E9E9E">
                  {'（乘号）'}
                </text>

                <text x={svgW / 2} y={formulaAreaTop + 105} textAnchor="middle" fontSize="24" fill="#7C4DFF" fontWeight="800">
                  {String(perGroup)}
                </text>
                <text x={svgW / 2} y={formulaAreaTop + 120} textAnchor="middle" fontSize="10" fill="#9E9E9E">
                  {'（每份数）'}
                </text>

                <text x={svgW / 2 + 40} y={formulaAreaTop + 105} textAnchor="middle" fontSize="24" fill="#333" fontWeight="800">
                  {'='}
                </text>

                <text x={svgW / 2 + 80} y={formulaAreaTop + 105} textAnchor="middle" fontSize="24" fill="#E67700" fontWeight="800">
                  {String(totalSum)}
                </text>
                <text x={svgW / 2 + 80} y={formulaAreaTop + 120} textAnchor="middle" fontSize="10" fill="#9E9E9E">
                  {'（积）'}
                </text>
              </g>

              {animPhase >= 2 && (
                <text x={svgW / 2} y={formulaAreaTop + 140} textAnchor="middle" fontSize="12" fill="#6BCB77" fontWeight="600">
                  {'🎉 太棒了！几个相同加数相加，可以用乘法表示！'}
                </text>
              )}
            </g>
          )}

          {/* Cannot convert message */}
          {lastDiffMode && (
            <g>
              <rect x={40} y={formulaAreaTop + 60} width={svgW - 80} height={70} rx="12" fill="#FFF3E0" stroke="#FF9800" strokeWidth="2" />
              <text x={svgW / 2} y={formulaAreaTop + 85} textAnchor="middle" fontSize="14" fill="#E65100" fontWeight="700">
                {'🤔 想一想：'}
              </text>
              <text x={svgW / 2} y={formulaAreaTop + 105} textAnchor="middle" fontSize="13" fill="#BF360C">
                {`${actualCounts.join(' + ')} = ${totalSum}`}
              </text>
              <text x={svgW / 2} y={formulaAreaTop + 122} textAnchor="middle" fontSize="12" fill="#E65100">
                {'加数有的一样、有的不一样，不能直接写成乘法！'}
              </text>
            </g>
          )}

          {/* Decorative corner elements */}
          <circle cx={30} cy={svgH - 20} r={8} fill="#FFD93D" opacity="0.5" />
          <circle cx={svgW - 30} cy={svgH - 20} r={8} fill="#4ECDC4" opacity="0.5" />
        </svg>

        {/* Control buttons below SVG */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, padding: '8px 16px', justifyContent: 'center' }}>
          <button
            className={playing ? styles.controlBtnActive : styles.controlBtn}
            onClick={() => {
              if (playing) {
                setPlaying(false);
              } else {
                startMagic();
              }
            }}
            disabled={!canConvert && !lastDiffMode}
            style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 14 }}
          >
            {playing ? <Pause size={16} /> : <Play size={16} />}
            {'魔法转换'}
          </button>
          <button
            className={styles.controlBtn}
            onClick={() => { setShowMagic(true); setAnimPhase(2); }}
            disabled={!canConvert}
            style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 14 }}
          >
            <ChevronRight size={16} />
            {'直接显示'}
          </button>
          <button
            className={styles.controlBtn}
            onClick={reset}
            style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 14 }}
          >
            <RotateCcw size={16} />
            {'重置'}
          </button>
        </div>
      </div>

      {/* Knowledge tip */}
      <div style={{ padding: '8px 16px', background: '#F3E5F5', borderRadius: 8, margin: '0 16px 12px', fontSize: 13, color: '#4A148C' }}>
        <CheckCircle2 size={14} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 4 }} />
        {'知识点：求几个相同加数的和，可以用乘法简便计算。例如 3+3+3+3 = 4×3 = 12'}
      </div>
    </div>
  );
}