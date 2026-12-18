'use client';

import React, { useState, useEffect } from 'react';
import { Sparkles, Play, Pause, RotateCcw, ChevronRight, CheckCircle2 } from 'lucide-react';
import styles from '@/styles/animations.module.css';

interface RulerItem {
  name: string;
  length: number;
  color: string;
  strokeColor: string;
}

const ITEMS: RulerItem[] = [
  { name: '铅笔', length: 5, color: '#fbbf24', strokeColor: '#b45309' },
  { name: '橡皮', length: 3, color: '#f472b6', strokeColor: '#be185d' },
  { name: '蜡笔', length: 7, color: '#a78bfa', strokeColor: '#6d28d9' },
  { name: '回形针', length: 4, color: '#34d399', strokeColor: '#047857' },
];

const RULER_LEFT = 50;
const CM_WIDTH = 50;
const MM_WIDTH = 5;
const RULER_TOP = 160;
const RULER_HEIGHT = 52;
const OBJ_Y = 138;
const OBJ_H = 20;

function cmToX(cm: number): number {
  return RULER_LEFT + cm * CM_WIDTH;
}

export default function CentimeterRulerLab() {
  const [itemIndex, setItemIndex] = useState<number>(0);
  const [mode, setMode] = useState<'standard' | 'broken'>('standard');
  const [startCm, setStartCm] = useState<number>(2);
  const [litCount, setLitCount] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [showError, setShowError] = useState<boolean>(false);

  const item = ITEMS[itemIndex];
  const endCm = startCm + item.length;
  const litDone = litCount >= item.length;

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    if (isPlaying && mode === 'broken') {
      if (litCount < item.length) {
        timer = setTimeout(() => setLitCount((p) => p + 1), 600);
      } else {
        setIsPlaying(false);
      }
    }
    return () => clearTimeout(timer);
  }, [isPlaying, litCount, item.length, mode]);

  const handleStartChange = (val: number): void => {
    setStartCm(val);
    setLitCount(0);
    setIsPlaying(false);
  };

  const handleItemChange = (idx: number): void => {
    setItemIndex(idx);
    setLitCount(0);
    setIsPlaying(false);
    setShowError(false);
  };

  const handleModeChange = (m: 'standard' | 'broken'): void => {
    setMode(m);
    setLitCount(0);
    setIsPlaying(false);
    setShowError(false);
  };

  const handleReset = (): void => {
    setStartCm(2);
    setLitCount(0);
    setIsPlaying(false);
    setShowError(false);
  };

  const handlePlay = (): void => {
    if (mode === 'broken') {
      if (litDone) {
        setLitCount(0);
        setTimeout(() => setIsPlaying(true), 100);
      } else {
        setIsPlaying(!isPlaying);
      }
    }
  };

  const renderRuler = (): React.ReactElement => {
    const ticks: React.ReactElement[] = [];
    for (let mm = 0; mm <= 120; mm++) {
      const x = RULER_LEFT + mm * MM_WIDTH;
      if (mm % 10 === 0) {
        const cm = mm / 10;
        ticks.push(
          <line key={`cm-${mm}`} x1={x} y1={RULER_TOP} x2={x} y2={RULER_TOP + 22} stroke="#334155" strokeWidth={2} />,
          <text key={`num-${mm}`} x={x} y={RULER_TOP + 38} textAnchor="middle" fontSize="14" fontWeight="800" fill="#1e293b">
            {cm}
          </text>
        );
      } else if (mm % 5 === 0) {
        ticks.push(
          <line key={`half-${mm}`} x1={x} y1={RULER_TOP} x2={x} y2={RULER_TOP + 14} stroke="#64748b" strokeWidth={1.2} />
        );
      } else {
        ticks.push(
          <line key={`mm-${mm}`} x1={x} y1={RULER_TOP} x2={x} y2={RULER_TOP + 9} stroke="#94a3b8" strokeWidth={0.7} />
        );
      }
    }
    return (
      <g>
        <rect x={RULER_LEFT - 16} y={RULER_TOP} width={12 * CM_WIDTH + 32} height={RULER_HEIGHT} rx={4} fill="#fefce8" stroke="#a16207" strokeWidth={2.5} />
        {ticks}
        <text x={RULER_LEFT + 6 * CM_WIDTH} y={RULER_TOP + 50} textAnchor="middle" fontSize="11" fontWeight="700" fill="#92400e">
          cm（厘米）
        </text>
      </g>
    );
  };

  const renderStandardMode = (): React.ReactElement => {
    const objX = cmToX(0);
    const objW = item.length * CM_WIDTH;
    return (
      <g>
        {/* Object aligned to 0 */}
        <rect x={objX} y={OBJ_Y} width={objW} height={OBJ_H} rx={5} fill={item.color} stroke={item.strokeColor} strokeWidth={2} />
        <text x={objX + objW / 2} y={OBJ_Y + 14} textAnchor="middle" fontSize="13" fontWeight="800" fill={item.strokeColor}>
          {item.name}
        </text>

        {/* Correct alignment indicator */}
        <line x1={objX} y1={OBJ_Y - 6} x2={objX} y2={RULER_TOP + 4} stroke="#22c55e" strokeWidth={2.5} strokeDasharray="4 3" />
        <text x={objX} y={OBJ_Y - 12} textAnchor="middle" fontSize="12" fontWeight="800" fill="#16a34a">
          ✓ 对齐 0 刻度
        </text>

        {/* Length bracket */}
        <line x1={objX} y1={OBJ_Y + OBJ_H + 8} x2={objX + objW} y2={OBJ_Y + OBJ_H + 8} stroke="#2563eb" strokeWidth={2.5} />
        <line x1={objX} y1={OBJ_Y + OBJ_H + 4} x2={objX} y2={OBJ_Y + OBJ_H + 12} stroke="#2563eb" strokeWidth={2} />
        <line x1={objX + objW} y1={OBJ_Y + OBJ_H + 4} x2={objX + objW} y2={OBJ_Y + OBJ_H + 12} stroke="#2563eb" strokeWidth={2} />
        <text x={objX + objW / 2} y={OBJ_Y + OBJ_H + 26} textAnchor="middle" fontSize="14" fontWeight="900" fill="#1d4ed8">
          {item.length} 厘米
        </text>

        {/* Error comparison */}
        <g transform={`translate(50, ${RULER_TOP + RULER_HEIGHT + 60})`}>
          <rect x={0} y={0} width={300} height={90} rx={8} fill="#fef2f2" stroke="#ef4444" strokeWidth={1.5} />
          <text x={150} y={18} textAnchor="middle" fontSize="12" fontWeight="800" fill="#dc2626">
            ✗ 常见错误：对齐尺子边缘而不是 0 刻度！
          </text>
          {/* Mini wrong ruler */}
          <rect x={20} y={30} width={260} height={24} rx={3} fill="#fefce8" stroke="#a16207" strokeWidth={1.5} />
          {[0, 1, 2, 3, 4, 5].map((cm) => (
            <g key={cm}>
              <line x1={30 + cm * 48} y1={30} x2={30 + cm * 48} y2={42} stroke="#64748b" strokeWidth={1} />
              <text x={30 + cm * 48} y={52} textAnchor="middle" fontSize="9" fill="#64748b">{cm}</text>
            </g>
          ))}
          {/* Wrong: object starts at edge not 0 */}
          <rect x={20} y={56} width={item.length * 36} height={12} rx={3} fill={item.color} opacity={0.7} />
          <text x={20 + item.length * 18} y={66} textAnchor="middle" fontSize="9" fontWeight="700" fill="#dc2626">
            ✗ 从边缘开始量 → 读数偏大！
          </text>
        </g>

        {/* Correct tip */}
        <g transform={`translate(380, ${RULER_TOP + RULER_HEIGHT + 60})`}>
          <rect x={0} y={0} width={290} height={90} rx={8} fill="#ecfdf5" stroke="#22c55e" strokeWidth={1.5} />
          <text x={145} y={18} textAnchor="middle" fontSize="12" fontWeight="800" fill="#16a34a">
            ✓ 正确方法：物体左端对齐 0 刻度
          </text>
          {/* Mini correct ruler */}
          <rect x={20} y={30} width={250} height={24} rx={3} fill="#fefce8" stroke="#a16207" strokeWidth={1.5} />
          {[0, 1, 2, 3, 4, 5].map((cm) => (
            <g key={cm}>
              <line x1={30 + cm * 48} y1={30} x2={30 + cm * 48} y2={42} stroke="#64748b" strokeWidth={1} />
              <text x={30 + cm * 48} y={52} textAnchor="middle" fontSize="9" fill="#64748b">{cm}</text>
            </g>
          ))}
          {/* Correct: object starts at 0 */}
          <rect x={30} y={56} width={item.length * 36} height={12} rx={3} fill={item.color} opacity={0.7} />
          <text x={30 + item.length * 18} y={66} textAnchor="middle" fontSize="9" fontWeight="700" fill="#16a34a">
            ✓ 从 0 开始 → 终点读数就是长度！
          </text>
        </g>

        {/* Conclusion */}
        <g transform={`translate(150, ${RULER_TOP + RULER_HEIGHT + 170})`}>
          <rect x={0} y={0} width={400} height={40} rx={8} fill="#dbeafe" stroke="#2563eb" strokeWidth={2} />
          <text x={200} y={26} textAnchor="middle" fontSize="16" fontWeight="900" fill="#1d4ed8">
            {item.name}的长度 = {item.length} 厘米
          </text>
        </g>
      </g>
    );
  };

  const renderBrokenMode = (): React.ReactElement => {
    const objX = cmToX(startCm);
    const objW = item.length * CM_WIDTH;
    const endX = cmToX(endCm);

    return (
      <g>
        {/* Object on ruler */}
        <rect x={objX} y={OBJ_Y} width={objW} height={OBJ_H} rx={5} fill={item.color} stroke={item.strokeColor} strokeWidth={2} />
        <text x={objX + objW / 2} y={OBJ_Y + 14} textAnchor="middle" fontSize="13" fontWeight="800" fill={item.strokeColor}>
          {item.name}
        </text>

        {/* Start marker */}
        <line x1={objX} y1={OBJ_Y - 8} x2={objX} y2={RULER_TOP + 4} stroke="#f59e0b" strokeWidth={2.5} />
        <circle cx={objX} cy={OBJ_Y - 16} r={12} fill="#fef3c7" stroke="#f59e0b" strokeWidth={2} />
        <text x={objX} y={OBJ_Y - 12} textAnchor="middle" fontSize="11" fontWeight="900" fill="#b45309">
          {startCm}
        </text>
        <text x={objX} y={OBJ_Y - 32} textAnchor="middle" fontSize="10" fontWeight="700" fill="#92400e">
          起点 a={startCm}
        </text>

        {/* End marker */}
        <line x1={endX} y1={OBJ_Y - 8} x2={endX} y2={RULER_TOP + 4} stroke="#ef4444" strokeWidth={2.5} />
        <circle cx={endX} cy={OBJ_Y - 16} r={12} fill="#fee2e2" stroke="#ef4444" strokeWidth={2} />
        <text x={endX} y={OBJ_Y - 12} textAnchor="middle" fontSize="11" fontWeight="900" fill="#dc2626">
          {endCm}
        </text>
        <text x={endX} y={OBJ_Y - 32} textAnchor="middle" fontSize="10" fontWeight="700" fill="#b91c1c">
          终点 b={endCm}
        </text>

        {/* Lit segments */}
        {Array.from({ length: item.length }).map((_, i) => {
          const segX = cmToX(startCm + i);
          const isLit = i < litCount;
          return (
            <rect
              key={i}
              x={segX}
              y={RULER_TOP + RULER_HEIGHT + 6}
              width={CM_WIDTH - 2}
              height={16}
              rx={3}
              fill={isLit ? '#22c55e' : '#e2e8f0'}
              stroke={isLit ? '#15803d' : '#94a3b8'}
              strokeWidth={1.5}
            />
          );
        })}

        {/* Count labels on segments */}
        {Array.from({ length: item.length }).map((_, i) => {
          const segX = cmToX(startCm + i);
          const isLit = i < litCount;
          return (
            <text
              key={`lbl-${i}`}
              x={segX + CM_WIDTH / 2 - 1}
              y={RULER_TOP + RULER_HEIGHT + 18}
              textAnchor="middle"
              fontSize="10"
              fontWeight="800"
              fill={isLit ? '#ffffff' : '#64748b'}
            >
              {i + 1}
            </text>
          );
        })}

        {/* Formula */}
        <g transform={`translate(120, ${RULER_TOP + RULER_HEIGHT + 50})`}>
          <rect x={0} y={0} width={460} height={50} rx={10} fill={litDone ? '#ecfdf5' : '#f8fafc'} stroke={litDone ? '#22c55e' : '#cbd5e1'} strokeWidth={2} />
          <text x={230} y={22} textAnchor="middle" fontSize="14" fontWeight="700" fill="#475569">
            长度 = 终点刻度 b − 起点刻度 a
          </text>
          <text x={230} y={42} textAnchor="middle" fontSize="18" fontWeight="900" fill={litDone ? '#15803d' : '#1e293b'}>
            {litDone
              ? `${item.length} = ${endCm} − ${startCm} = ${item.length} 厘米 ✓`
              : `? = ${endCm} − ${startCm} = ? 厘米`}
          </text>
        </g>

        {/* Counting hint */}
        <g transform={`translate(120, ${RULER_TOP + RULER_HEIGHT + 115})`}>
          <rect x={0} y={0} width={460} height={36} rx={8} fill="#eff6ff" stroke="#93c5fd" strokeWidth={1.5} />
          <text x={230} y={24} textAnchor="middle" fontSize="13" fontWeight="700" fill="#1d4ed8">
            {litDone
              ? `🎉 数了 ${item.length} 个大格，就是 ${item.length} 厘米！`
              : `正在数格子...已数 ${litCount} / ${item.length} 个大格`}
          </text>
        </g>

        {/* Star on completion */}
        {litDone && (
          <g transform="translate(620, 310)">
            <path
              d="M 0 -14 L 4 -4 L 15 -4 L 6 3 L 9 13 L 0 7 L -9 13 L -6 3 L -15 -4 L -4 -4 Z"
              fill="#f59e0b"
              stroke="#b45309"
              strokeWidth="1.5"
            />
          </g>
        )}
      </g>
    );
  };

  const svgHeight = mode === 'standard' ? 420 : 380;

  return (
    <div className={styles.labContainer}>
      {/* Toolbar */}
      <div className={styles.labToolbar}>
        <div className={styles.labTitle}>
          <Sparkles size={18} color="#2563eb" />
          <span>厘米尺实验室：认识厘米与测量</span>
          <span style={{ fontSize: '0.72rem', padding: '3px 8px', borderRadius: 'var(--radius-full)', background: '#dbeafe', color: '#1d4ed8', fontWeight: 600 }}>
            二年级上册 · 长度单位
          </span>
        </div>
        <div className={styles.labControls}>
          <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#b45309', background: '#fef3c7', padding: '4px 10px', borderRadius: 'var(--radius-full)' }}>
            核心方法：对齐 0 刻度，终点读数就是长度！断尺时用 b − a
          </span>
        </div>
      </div>

      {/* Mode & Item Selection */}
      <div className={styles.sliderPanel}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: '100%' }}>
          {/* Mode toggle */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '0.825rem', fontWeight: 600, color: '#64748b' }}>测量模式：</span>
            <button
              className={`${styles.controlBtn} ${mode === 'standard' ? styles.controlBtnActive : ''}`}
              onClick={() => handleModeChange('standard')}
              style={{ fontSize: '0.78rem' }}
            >
              标准测量（0刻度对齐）
            </button>
            <button
              className={`${styles.controlBtn} ${mode === 'broken' ? styles.controlBtnActive : ''}`}
              onClick={() => handleModeChange('broken')}
              style={{ fontSize: '0.78rem' }}
            >
              断尺挑战（非0起点）
            </button>
          </div>

          {/* Item selection */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '0.825rem', fontWeight: 600, color: '#64748b' }}>选择物品：</span>
            {ITEMS.map((it, idx) => (
              <button
                key={idx}
                className={`${styles.controlBtn} ${itemIndex === idx ? styles.controlBtnActive : ''}`}
                onClick={() => handleItemChange(idx)}
                style={{ fontSize: '0.78rem' }}
              >
                {it.name}（{it.length}cm）
              </button>
            ))}
          </div>

          {/* Start slider for broken mode */}
          {mode === 'broken' && (
            <div className={styles.sliderGroup}>
              <label className={styles.sliderLabel}>起始刻度 a：</label>
              <input
                className={styles.sliderInput}
                type="range"
                min={0}
                max={5}
                step={1}
                value={startCm}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleStartChange(Number(e.target.value))}
              />
              <span className={styles.sliderValue}>{startCm} cm</span>
            </div>
          )}
        </div>
      </div>

      {/* SVG Canvas */}
      <div className={styles.canvasWrapper} style={{ minHeight: `${svgHeight + 40}px`, padding: '16px' }}>
        <svg viewBox={`0 0 700 ${svgHeight}`} width="100%" height={svgHeight} style={{ maxWidth: '700px' }}>
          {/* Title */}
          <text x="350" y="28" textAnchor="middle" fontSize="20" fontWeight="900" fill="#0f172a">
            {mode === 'standard' ? `用尺子量${item.name}的长度` : `断尺测量：从 ${startCm} 厘米开始`}
          </text>
          <text x="350" y="50" textAnchor="middle" fontSize="12" fontWeight="700" fill="#475569">
            {mode === 'standard'
              ? '把物体左端对齐尺子的 0 刻度，看右端对着几就是几厘米'
              : `物体从 ${startCm} cm 开始，到 ${endCm} cm 结束，长度 = ${endCm} − ${startCm}`}
          </text>

          {/* Ruler */}
          {renderRuler()}

          {/* Mode-specific content */}
          {mode === 'standard' ? renderStandardMode() : renderBrokenMode()}
        </svg>
      </div>

      {/* Bottom Controls */}
      <div className={styles.sliderPanel}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', width: '100%' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              {mode === 'broken' && (
                <button
                  className="btn btn-primary"
                  onClick={handlePlay}
                  style={{ padding: '8px 16px', fontSize: '0.85rem' }}
                >
                  {isPlaying ? <Pause size={15} /> : <Play size={15} />}
                  <span>{litDone ? '重新数格子' : isPlaying ? '暂停' : '自动数格子'}</span>
                </button>
              )}

              <button
                className="btn btn-secondary"
                onClick={handleReset}
                style={{ padding: '8px 12px', fontSize: '0.85rem' }}
                title="重置"
              >
                <RotateCcw size={14} />
                <span>重置</span>
              </button>
            </div>

            {/* Status badge */}
            {mode === 'broken' && (
              <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                <span style={{ fontSize: '0.72rem', padding: '3px 8px', borderRadius: 'var(--radius-full)', background: litDone ? '#dcfce7' : '#f1f5f9', color: litDone ? '#16a34a' : '#64748b', fontWeight: 600 }}>
                  {litDone ? <><CheckCircle2 size={12} style={{ verticalAlign: '-2px', marginRight: '3px' }} />测量完成！</> : `进度：${litCount}/${item.length}`}
                </span>
              </div>
            )}
          </div>

          {/* Educational tip */}
          <div style={{ fontSize: '0.75rem', color: '#64748b', borderTop: '1px solid #f1f5f9', paddingTop: '8px' }}>
            💡 小提示：{mode === 'standard'
              ? '量物体时，一定要把物体的左端对准尺子的"0"刻度线哦！'
              : '如果尺子断了没有 0 刻度，可以用终点刻度减去起点刻度来算长度。'}
          </div>
        </div>
      </div>
    </div>
  );
}