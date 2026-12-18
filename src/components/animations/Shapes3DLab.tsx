'use client';

import React, { useState, useEffect } from 'react';
import { Sparkles, Play, Pause, RotateCcw, ChevronRight, CheckCircle2 } from 'lucide-react';
import styles from '@/styles/animations.module.css';

type ShapeId = 0 | 1 | 2 | 3;
type ModeId = 0 | 1 | 2;

interface ShapeInfo {
  name: string;
  example: string;
  emoji: string;
  color: string;
  flatCount: number;
  curvedCount: number;
  canRoll: boolean;
  rollDesc: string;
  stackStable: boolean;
}

const SHAPES: ShapeInfo[] = [
  { name: '长方体', example: '牙膏盒', emoji: '📦', color: '#3b82f6', flatCount: 6, curvedCount: 0, canRoll: false, rollDesc: '稳稳不动', stackStable: true },
  { name: '正方体', example: '魔方', emoji: '🎲', color: '#8b5cf6', flatCount: 6, curvedCount: 0, canRoll: false, rollDesc: '稳稳不动', stackStable: true },
  { name: '圆柱', example: '易拉罐', emoji: '🥫', color: '#f59e0b', flatCount: 2, curvedCount: 1, canRoll: true, rollDesc: '横放能滚', stackStable: false },
  { name: '球', example: '皮球', emoji: '⚽', color: '#ef4444', flatCount: 0, curvedCount: 1, canRoll: true, rollDesc: '到处乱滚', stackStable: false },
];

const MODES: { label: string; icon: string }[] = [
  { label: '摸一摸', icon: '🖐️' },
  { label: '滚一滚', icon: '⚡' },
  { label: '搭一搭', icon: '🧱' },
];

export default function Shapes3DLab() {
  const [shapeIdx, setShapeIdx] = useState<number>(0);
  const [modeIdx, setModeIdx] = useState<number>(0);
  const [animStep, setAnimStep] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const shape = SHAPES[shapeIdx];

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    if (isPlaying) {
      const maxStep = modeIdx === 1 ? 3 : 2;
      if (animStep < maxStep) {
        timer = setTimeout(() => setAnimStep((p) => p + 1), 1400);
      } else {
        setIsPlaying(false);
      }
    }
    return () => clearTimeout(timer);
  }, [isPlaying, animStep, modeIdx]);

  const switchShape = (idx: number): void => {
    setShapeIdx(idx);
    setAnimStep(0);
    setIsPlaying(false);
  };

  const switchMode = (idx: number): void => {
    setModeIdx(idx);
    setAnimStep(0);
    setIsPlaying(false);
  };

  const handlePlay = (): void => {
    if (animStep >= (modeIdx === 1 ? 3 : 2)) setAnimStep(0);
    setIsPlaying(!isPlaying);
  };

  const handleNext = (): void => {
    setIsPlaying(false);
    const maxStep = modeIdx === 1 ? 3 : 2;
    setAnimStep((p) => (p < maxStep ? p + 1 : 0));
  };

  const handleReset = (): void => {
    setIsPlaying(false);
    setAnimStep(0);
  };

  /* ─── SVG shape renderers ─── */

  const renderCuboid = (ox: number, oy: number, hl: boolean): React.ReactElement => {
    const w = 80, h = 52, d = 34;
    return (
      <g transform={`translate(${ox},${oy})`}>
        <polygon points={`${-w / 2},${-h} ${-w / 2 + d},${-h - d * 0.6} ${w / 2 + d},${-h - d * 0.6} ${w / 2},${-h}`} fill="#93c5fd" stroke="#1d4ed8" strokeWidth="1.5" />
        <polygon points={`${w / 2},${-h} ${w / 2 + d},${-h - d * 0.6} ${w / 2 + d},${0} ${w / 2},0`} fill="#60a5fa" stroke="#1d4ed8" strokeWidth="1.5" />
        <rect x={-w / 2} y={-h} width={w} height={h} rx="3" fill="#3b82f6" stroke="#1d4ed8" strokeWidth="2" />
        {hl && (
          <>
            <rect x={-w / 2 + 5} y={-h + 5} width={w - 10} height={h - 10} rx="2" fill="rgba(96,165,250,0.3)" stroke="#2563eb" strokeWidth="2.5" />
            <text x="0" y={-h / 2 + 4} textAnchor="middle" fontSize="13" fontWeight="900" fill="#1e40af">平面</text>
          </>
        )}
      </g>
    );
  };

  const renderCube = (ox: number, oy: number, hl: boolean): React.ReactElement => {
    const s = 58, d = 32;
    return (
      <g transform={`translate(${ox},${oy})`}>
        <polygon points={`${-s / 2},${-s} ${-s / 2 + d},${-s - d * 0.6} ${s / 2 + d},${-s - d * 0.6} ${s / 2},${-s}`} fill="#c4b5fd" stroke="#6d28d9" strokeWidth="1.5" />
        <polygon points={`${s / 2},${-s} ${s / 2 + d},${-s - d * 0.6} ${s / 2 + d},0 ${s / 2},0`} fill="#a78bfa" stroke="#6d28d9" strokeWidth="1.5" />
        <rect x={-s / 2} y={-s} width={s} height={s} rx="3" fill="#8b5cf6" stroke="#6d28d9" strokeWidth="2" />
        {[-(s / 2) + s / 3, -(s / 2) + (2 * s) / 3].map((x, i) => (
          <line key={`v${i}`} x1={x} y1={-s} x2={x} y2={0} stroke="#7c3aed" strokeWidth="1.5" />
        ))}
        {[-s + s / 3, -s + (2 * s) / 3].map((y, i) => (
          <line key={`h${i}`} x1={-s / 2} y1={y} x2={s / 2} y2={y} stroke="#7c3aed" strokeWidth="1.5" />
        ))}
        {hl && (
          <>
            <rect x={-s / 2 + 4} y={-s + 4} width={s - 8} height={s - 8} rx="2" fill="rgba(167,139,250,0.3)" stroke="#7c3aed" strokeWidth="2.5" />
            <text x="0" y={-s / 2 + 4} textAnchor="middle" fontSize="13" fontWeight="900" fill="#5b21b6">平面</text>
          </>
        )}
      </g>
    );
  };

  const renderCylinder = (ox: number, oy: number, hl: boolean): React.ReactElement => {
    return (
      <g transform={`translate(${ox},${oy})`}>
        <rect x={-32} y={-68} width={64} height={58} fill="#fbbf24" stroke="#b45309" strokeWidth="1.5" />
        <ellipse cx="0" cy="-10" rx="32" ry="10" fill="#f59e0b" stroke="#b45309" strokeWidth="1.5" />
        <ellipse cx="0" cy="-68" rx="32" ry="10" fill="#fde68a" stroke="#b45309" strokeWidth="1.5" />
        {hl && (
          <>
            <ellipse cx="0" cy="-68" rx="26" ry="7" fill="rgba(59,130,246,0.25)" stroke="#2563eb" strokeWidth="2.5" />
            <text x="0" y="-78" textAnchor="middle" fontSize="11" fontWeight="800" fill="#1e40af">平面</text>
            <rect x={-36} y={-55} width={6} height={42} rx="3" fill="rgba(249,115,22,0.5)" stroke="#ea580c" strokeWidth="1.5" />
            <text x="-50" y="-30" textAnchor="middle" fontSize="11" fontWeight="800" fill="#c2410c">曲面</text>
          </>
        )}
      </g>
    );
  };

  const renderSphere = (ox: number, oy: number, hl: boolean): React.ReactElement => {
    return (
      <g transform={`translate(${ox},${oy})`}>
        <circle cx="0" cy="-34" r="34" fill="#ef4444" stroke="#b91c1c" strokeWidth="2" />
        <ellipse cx="-10" cy="-46" rx="12" ry="8" fill="rgba(255,255,255,0.3)" transform="rotate(-20,-10,-46)" />
        {hl && (
          <>
            <circle cx="0" cy="-34" r="30" fill="none" stroke="#ea580c" strokeWidth="3" strokeDasharray="6 4" />
            <text x="0" y="-74" textAnchor="middle" fontSize="12" fontWeight="900" fill="#c2410c">全是曲面！</text>
          </>
        )}
      </g>
    );
  };

  const renderShape = (idx: number, ox: number, oy: number, hl: boolean): React.ReactElement => {
    switch (idx) {
      case 0: return renderCuboid(ox, oy, hl);
      case 1: return renderCube(ox, oy, hl);
      case 2: return renderCylinder(ox, oy, hl);
      default: return renderSphere(ox, oy, hl);
    }
  };

  /* ─── Mode SVG content ─── */

  const renderTouchMode = (): React.ReactElement => {
    const info = SHAPES[shapeIdx];
    return (
      <g>
        {renderShape(shapeIdx, 280, 190, true)}
        <text x="460" y="110" fontSize="18" fontWeight="900" fill={info.color}>{`${shape.name}（${shape.example}）`}</text>
        {shape.flatCount > 0 && (
          <g transform="translate(450,130)">
            <rect x="0" y="0" width="220" height="36" rx="8" fill="#dbeafe" stroke="#3b82f6" strokeWidth="2" />
            <text x="110" y="24" textAnchor="middle" fontSize="15" fontWeight="800" fill="#1e40af">{`🔵 平面：${shape.flatCount} 个`}</text>
          </g>
        )}
        {shape.curvedCount > 0 && (
          <g transform={`translate(450,${shape.flatCount > 0 ? 176 : 130})`}>
            <rect x="0" y="0" width="220" height="36" rx="8" fill="#ffedd5" stroke="#f97316" strokeWidth="2" />
            <text x="110" y="24" textAnchor="middle" fontSize="15" fontWeight="800" fill="#c2410c">{`🟠 曲面：${shape.curvedCount} 个面`}</text>
          </g>
        )}
        <g transform="translate(450,230)">
          <rect x="0" y="0" width="220" height="60" rx="10" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.5" />
          <text x="110" y="22" textAnchor="middle" fontSize="12" fontWeight="700" fill="#475569">特征卡片</text>
          <text x="110" y="44" textAnchor="middle" fontSize="13" fontWeight="800" fill={info.color}>
            {shape.flatCount === 0 ? '没有平面，全是曲面！' : shape.curvedCount === 0 ? '只有平面，没有曲面！' : '既有平面又有曲面'}
          </text>
        </g>
      </g>
    );
  };

  const renderRollMode = (): React.ReactElement => {
    const info = SHAPES[shapeIdx];
    let shapeX = 120;
    if (animStep >= 1) {
      if (shapeIdx === 3) shapeX = 480;
      else if (shapeIdx === 2) shapeX = 360;
    }
    const rotDeg = animStep >= 2 && (shapeIdx === 2 || shapeIdx === 3) ? 720 : 0;

    return (
      <g>
        {/* ramp */}
        <polygon points="80,160 250,240 250,260 80,180" fill="#d1d5db" stroke="#9ca3af" strokeWidth="1.5" />
        <line x1="80" y1="170" x2="250" y2="250" stroke="#6b7280" strokeWidth="2" />
        {/* flat ground */}
        <rect x="250" y="240" width="420" height="20" rx="3" fill="#e5e7eb" stroke="#9ca3af" strokeWidth="1.5" />
        <text x="460" y="278" textAnchor="middle" fontSize="12" fontWeight="700" fill="#6b7280">桌面</text>

        {/* shape on ramp/ground */}
        {animStep === 0 && renderShape(shapeIdx, 140, 195, false)}
        {animStep >= 1 && (
          <g transform={`translate(${shapeX},240) rotate(${rotDeg})`}>
            {renderShape(shapeIdx, 0, 0, false)}
          </g>
        )}

        {/* motion lines */}
        {animStep >= 2 && (shapeIdx === 2 || shapeIdx === 3) && (
          <g>
            {[0, 1, 2].map((i) => (
              <line key={i} x1={shapeX - 50 - i * 18} y1={215 + i * 6} x2={shapeX - 30 - i * 18} y2={215 + i * 6} stroke="#f97316" strokeWidth="2.5" strokeLinecap="round" />
            ))}
          </g>
        )}

        {/* result card */}
        <g transform="translate(400,80)">
          <rect x="0" y="0" width="270" height={animStep >= 3 ? 100 : 56} rx="10" fill={animStep >= 3 ? '#ecfdf5' : '#f1f5f9'} stroke={animStep >= 3 ? '#22c55e' : '#cbd5e1'} strokeWidth="2" />
          <text x="135" y="24" textAnchor="middle" fontSize="14" fontWeight="800" fill="#334155">{`${shape.name}能滚吗？`}</text>
          {animStep >= 3 ? (
            <>
              <text x="135" y="50" textAnchor="middle" fontSize="16" fontWeight="900" fill={info.canRoll ? '#ea580c' : '#2563eb'}>
                {info.canRoll ? `✅ 能滚！${info.rollDesc}` : '❌ 不能滚，稳稳不动！'}
              </text>
              <text x="135" y="76" textAnchor="middle" fontSize="12" fontWeight="700" fill="#475569">
                {info.canRoll ? '因为有曲面，所以能滚动' : '因为全是平面，所以滚不动'}
              </text>
            </>
          ) : (
            <text x="135" y="46" textAnchor="middle" fontSize="12" fontWeight="700" fill="#94a3b8">点击播放观察实验</text>
          )}
        </g>

        {/* step indicators */}
        {['放到斜坡上', '开始滚动', '滚到桌面'].map((label, i) => (
          <g key={i} transform={`translate(${100 + i * 180},310)`}>
            <circle cx="0" cy="0" r="12" fill={animStep > i ? '#22c55e' : animStep === i ? '#f59e0b' : '#e2e8f0'} />
            <text x="0" y="4" textAnchor="middle" fontSize="11" fontWeight="800" fill={animStep >= i ? '#fff' : '#94a3b8'}>{i + 1}</text>
            <text x="0" y="22" textAnchor="middle" fontSize="11" fontWeight="600" fill="#64748b">{label}</text>
          </g>
        ))}
      </g>
    );
  };

  const renderStackMode = (): React.ReactElement => {
    const info = SHAPES[shapeIdx];
    const stable = info.stackStable;
    let topY = 100;
    if (animStep >= 1) topY = stable ? 135 : 175;

    return (
      <g>
        {/* base block */}
        {renderShape(shapeIdx, 260, 280, false)}

        {/* top block falling */}
        <g transform={`translate(260,${topY})`}>
          {renderShape(shapeIdx, 0, 0, false)}
        </g>

        {/* arrow hint */}
        {animStep === 0 && (
          <>
            <line x1="260" y1="80" x2="260" y2="130" stroke="#f59e0b" strokeWidth="3" markerEnd="url(#stackArrow)" />
            <defs>
              <marker id="stackArrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                <path d="M0 0 L8 4 L0 8 Z" fill="#f59e0b" />
              </marker>
            </defs>
          </>
        )}

        {/* result */}
        {animStep >= 2 && (
          <g transform="translate(380,100)">
            <rect x="0" y="0" width="290" height="110" rx="12" fill={stable ? '#ecfdf5' : '#fef2f2'} stroke={stable ? '#22c55e' : '#ef4444'} strokeWidth="2.5" />
            <text x="145" y="30" textAnchor="middle" fontSize="18" fontWeight="900" fill={stable ? '#15803d' : '#dc2626'}>
              {stable ? '✅ 稳如泰山！' : '❌ 滑落啦！'}
            </text>
            <text x="145" y="58" textAnchor="middle" fontSize="13" fontWeight="700" fill="#475569">
              {stable ? '平面对平面，放得稳稳的' : '曲面接触面小，容易滑落'}
            </text>
            <text x="145" y="82" textAnchor="middle" fontSize="13" fontWeight="800" fill={info.color}>
              {shape.name}搭积木：{stable ? '很稳！' : '不稳！'}
            </text>
          </g>
        )}

        {/* comparison hint */}
        <g transform="translate(60,100)">
          <rect x="0" y="0" width="140" height="80" rx="10" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
          <text x="70" y="24" textAnchor="middle" fontSize="12" fontWeight="800" fill="#334155">搭积木口诀</text>
          <text x="70" y="46" textAnchor="middle" fontSize="11" fontWeight="700" fill="#2563eb">平面朝下更稳固</text>
          <text x="70" y="64" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ea580c">曲面接触易滑落</text>
        </g>

        {animStep >= 2 && stable && (
          <g transform="translate(340,230)">
            <path d="M0-14 L4-4 L15-4 L6 3 L9 13 L0 7 L-9 13 L-6 3 L-15-4 L-4-4 Z" fill="#f59e0b" stroke="#b45309" strokeWidth="1.5" />
          </g>
        )}
      </g>
    );
  };

  /* ─── Main render ─── */

  return (
    <div className={styles.labContainer}>
      {/* Toolbar */}
      <div className={styles.labToolbar}>
        <div className={styles.labTitle}>
          <Sparkles size={18} color="#2563eb" />
          <span>立体图形实验室：认识长方体、正方体、圆柱和球</span>
          <span style={{ fontSize: '0.72rem', fontWeight: 700, color: '#6d28d9', background: '#ede9fe', padding: '3px 10px', borderRadius: 'var(--radius-full)' }}>
            一年级上册 · 认识图形
          </span>
        </div>
        <div className={styles.labControls}>
          {MODES.map((m, idx) => (
            <button
              key={idx}
              className={`${styles.controlBtn} ${modeIdx === idx ? styles.controlBtnActive : ''}`}
              onClick={() => switchMode(idx)}
              style={{ fontSize: '0.82rem' }}
            >
              {m.icon} {m.label}
            </button>
          ))}
        </div>
      </div>

      {/* Shape selector */}
      <div className={styles.sliderPanel} style={{ padding: '10px 16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '0.825rem', fontWeight: 600, color: '#64748b' }}>选择图形：</span>
          {SHAPES.map((s, idx) => (
            <button
              key={idx}
              className={`${styles.controlBtn} ${shapeIdx === idx ? styles.controlBtnActive : ''}`}
              onClick={() => switchShape(idx)}
              style={{ fontSize: '0.82rem', borderColor: shapeIdx === idx ? s.color : undefined }}
            >
              {s.emoji} {s.name}（{s.example}）
            </button>
          ))}
        </div>
      </div>

      {/* SVG Canvas */}
      <div className={styles.canvasWrapper} style={{ minHeight: '400px', padding: '12px' }}>
        <svg viewBox="0 0 720 360" width="100%" height="360" style={{ maxWidth: '720px' }}>
          <defs>
            <radialGradient id="s3dSphereGrad" cx="35%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#fca5a5" />
              <stop offset="50%" stopColor="#ef4444" />
              <stop offset="100%" stopColor="#b91c1c" />
            </radialGradient>
          </defs>

          {/* Mode title */}
          <text x="360" y="28" textAnchor="middle" fontSize="20" fontWeight="900" fill="#0f172a">
            {`${MODES[modeIdx].icon} ${MODES[modeIdx].label}：${shape.name}`}
          </text>

          {modeIdx === 0 && renderTouchMode()}
          {modeIdx === 1 && renderRollMode()}
          {modeIdx === 2 && renderStackMode()}
        </svg>
      </div>

      {/* Bottom: comparison table + controls */}
      <div className={styles.sliderPanel}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', width: '100%' }}>
          {/* Feature comparison table */}
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.78rem' }}>
              <thead>
                <tr style={{ background: '#f1f5f9' }}>
                  <th style={{ padding: '6px 8px', textAlign: 'left', fontWeight: 800, color: '#334155', borderBottom: '2px solid #e2e8f0' }}>特征</th>
                  {SHAPES.map((s, i) => (
                    <th key={i} style={{ padding: '6px 8px', textAlign: 'center', fontWeight: 800, color: shapeIdx === i ? s.color : '#334155', borderBottom: '2px solid #e2e8f0', background: shapeIdx === i ? '#f0f9ff' : undefined }}>
                      {s.emoji} {s.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ padding: '5px 8px', fontWeight: 700, color: '#475569', borderBottom: '1px solid #f1f5f9' }}>平面数</td>
                  {SHAPES.map((s, i) => (
                    <td key={i} style={{ padding: '5px 8px', textAlign: 'center', fontWeight: 700, color: '#2563eb', borderBottom: '1px solid #f1f5f9', background: shapeIdx === i ? '#f0f9ff' : undefined }}>
                      {s.flatCount} 个
                    </td>
                  ))}
                </tr>
                <tr>
                  <td style={{ padding: '5px 8px', fontWeight: 700, color: '#475569', borderBottom: '1px solid #f1f5f9' }}>曲面数</td>
                  {SHAPES.map((s, i) => (
                    <td key={i} style={{ padding: '5px 8px', textAlign: 'center', fontWeight: 700, color: '#ea580c', borderBottom: '1px solid #f1f5f9', background: shapeIdx === i ? '#f0f9ff' : undefined }}>
                      {s.curvedCount} 个
                    </td>
                  ))}
                </tr>
                <tr>
                  <td style={{ padding: '5px 8px', fontWeight: 700, color: '#475569', borderBottom: '1px solid #f1f5f9' }}>能不能滚</td>
                  {SHAPES.map((s, i) => (
                    <td key={i} style={{ padding: '5px 8px', textAlign: 'center', fontWeight: 700, color: s.canRoll ? '#ea580c' : '#2563eb', borderBottom: '1px solid #f1f5f9', background: shapeIdx === i ? '#f0f9ff' : undefined }}>
                      {s.canRoll ? '✅ 能滚' : '❌ 不能'}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td style={{ padding: '5px 8px', fontWeight: 700, color: '#475569' }}>搭积木稳不稳</td>
                  {SHAPES.map((s, i) => (
                    <td key={i} style={{ padding: '5px 8px', textAlign: 'center', fontWeight: 700, color: s.stackStable ? '#15803d' : '#dc2626', background: shapeIdx === i ? '#f0f9ff' : undefined }}>
                      {s.stackStable ? '✅ 稳' : '❌ 不稳'}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>

          {/* Playback controls */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', borderTop: '1px solid #f1f5f9', paddingTop: '10px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <button className="btn btn-primary" onClick={handlePlay} style={{ padding: '8px 16px', fontSize: '0.85rem' }}>
                {isPlaying ? <Pause size={15} /> : <Play size={15} />}
                <span>{isPlaying ? '暂停' : '自动演示'}</span>
              </button>
              <button className="btn btn-secondary" onClick={handleNext} style={{ padding: '8px 16px', fontSize: '0.85rem' }}>
                <span>下一步</span>
                <ChevronRight size={14} />
              </button>
              <button className="btn btn-secondary" onClick={handleReset} style={{ padding: '8px 12px', fontSize: '0.85rem' }} title="重置">
                <RotateCcw size={14} />
                <span>重置</span>
              </button>
            </div>

            {/* Step progress */}
            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
              {(modeIdx === 0 ? ['观察图形', '标注面'] : modeIdx === 1 ? ['放到斜坡', '开始滚动', '滚到桌面', '得出结论'] : ['准备叠放', '放下积木', '观察结果']).map((label, idx) => (
                <span
                  key={idx}
                  style={{
                    fontSize: '0.72rem',
                    padding: '3px 8px',
                    borderRadius: 'var(--radius-full)',
                    background: animStep === idx ? 'var(--color-primary, #3b82f6)' : '#f1f5f9',
                    color: animStep === idx ? '#ffffff' : '#64748b',
                    fontWeight: 600,
                  }}
                >
                  {idx + 1}. {label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}