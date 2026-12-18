'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { Sparkles, Play, Pause, RotateCcw, HelpCircle } from 'lucide-react';
import styles from '@/styles/animations.module.css';

type ShapeType = 'flag' | 'triangle';
type Direction = 'cw' | 'ccw';

interface Point {
  x: number;
  y: number;
}

const GRID_COLS = 12;
const GRID_ROWS = 10;
const CELL = 40;
const PAD_X = 60;
const PAD_Y = 30;
const SVG_W = GRID_COLS * CELL + PAD_X * 2;
const SVG_H = GRID_ROWS * CELL + PAD_Y * 2;

const CENTER: Point = { x: PAD_X + 6 * CELL, y: PAD_Y + 5 * CELL };

function rotatePoint(p: Point, center: Point, angleDeg: number): Point {
  const rad = (angleDeg * Math.PI) / 180;
  const cos = Math.cos(rad);
  const sin = Math.sin(rad);
  const dx = p.x - center.x;
  const dy = p.y - center.y;
  return {
    x: center.x + dx * cos - dy * sin,
    y: center.y + dx * sin + dy * cos,
  };
}

function getFlagVertices(): Point[] {
  return [
    { x: CENTER.x, y: CENTER.y },
    { x: CENTER.x + 3 * CELL, y: CENTER.y },
    { x: CENTER.x + 3 * CELL, y: CENTER.y - 2 * CELL },
    { x: CENTER.x, y: CENTER.y - 2 * CELL },
  ];
}

function getTriangleVertices(): Point[] {
  return [
    { x: CENTER.x, y: CENTER.y },
    { x: CENTER.x + 3 * CELL, y: CENTER.y },
    { x: CENTER.x, y: CENTER.y - 2 * CELL },
  ];
}

function getFlagPoleTop(): Point {
  return { x: CENTER.x, y: CENTER.y - 3.5 * CELL };
}

function getFlagPennant(): Point[] {
  const top = getFlagPoleTop();
  return [
    { x: top.x, y: top.y },
    { x: top.x + 2 * CELL, y: top.y + 0.75 * CELL },
    { x: top.x, y: top.y + 1.5 * CELL },
  ];
}

function polygonPoints(pts: Point[]): string {
  return pts.map((p) => `${p.x},${p.y}`).join(' ');
}

const ANGLE_PRESETS = [0, 90, 180, 270];

export default function RotationMotionLab() {
  const [shapeType, setShapeType] = useState<ShapeType>('flag');
  const [direction, setDirection] = useState<Direction>('cw');
  const [targetAngle, setTargetAngle] = useState<number>(90);
  const [currentAngle, setCurrentAngle] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [showKeyEdges, setShowKeyEdges] = useState<boolean>(true);

  const animRef = React.useRef<number>(0);
  const startAngleRef = React.useRef<number>(0);
  const startTimeRef = React.useRef<number>(0);
  const targetAngleRef = React.useRef<number>(90);
  const directionRef = React.useRef<Direction>('cw');

  const animateRotation = useCallback(
    (from: number, to: number, dir: Direction) => {
      cancelAnimationFrame(animRef.current);
      startAngleRef.current = from;
      targetAngleRef.current = to;
      directionRef.current = dir;
      startTimeRef.current = performance.now();

      const duration = Math.abs(to - from) * 12 + 400;

      const tick = (now: number) => {
        const elapsed = now - startTimeRef.current;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const angle = from + (to - from) * eased;
        setCurrentAngle(angle);

        if (progress < 1) {
          animRef.current = requestAnimationFrame(tick);
        } else {
          setCurrentAngle(to);
          setIsPlaying(false);
        }
      };

      animRef.current = requestAnimationFrame(tick);
    },
    []
  );

  useEffect(() => {
    return () => cancelAnimationFrame(animRef.current);
  }, []);

  const handlePlayToTarget = (angle: number) => {
    setIsPlaying(true);
    animateRotation(currentAngle, angle, direction);
  };

  const handlePresetClick = (angle: number) => {
    setTargetAngle(angle);
    handlePlayToTarget(angle);
  };

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Number(e.target.value);
    setTargetAngle(val);
    cancelAnimationFrame(animRef.current);
    setIsPlaying(false);
    setCurrentAngle(val);
  };

  const handleReset = () => {
    cancelAnimationFrame(animRef.current);
    setIsPlaying(false);
    setCurrentAngle(0);
    setTargetAngle(90);
  };

  const handleTogglePlay = () => {
    if (isPlaying) {
      cancelAnimationFrame(animRef.current);
      setIsPlaying(false);
    } else {
      setIsPlaying(true);
      animateRotation(currentAngle, targetAngle, direction);
    }
  };

  const signedAngle = direction === 'cw' ? currentAngle : -currentAngle;
  const vertices = shapeType === 'flag' ? getFlagVertices() : getTriangleVertices();
  const rotatedVertices = vertices.map((v) => rotatePoint(v, CENTER, signedAngle));

  const poleTop = shapeType === 'flag' ? getFlagPoleTop() : null;
  const pennant = shapeType === 'flag' ? getFlagPennant() : null;
  const rotatedPoleTop = poleTop ? rotatePoint(poleTop, CENTER, signedAngle) : null;
  const rotatedPennant = pennant
    ? pennant.map((p) => rotatePoint(p, CENTER, signedAngle))
    : null;

  const keyEdgeA: Point = vertices[1];
  const keyEdgeB: Point = vertices[2];
  const rotKeyA = rotatePoint(keyEdgeA, CENTER, signedAngle);
  const rotKeyB = rotatePoint(keyEdgeB, CENTER, signedAngle);

  const edgeALen = Math.sqrt(
    (keyEdgeA.x - CENTER.x) ** 2 + (keyEdgeA.y - CENTER.y) ** 2
  );
  const edgeBLen = Math.sqrt(
    (keyEdgeB.x - CENTER.x) ** 2 + (keyEdgeB.y - CENTER.y) ** 2
  );

  const arcRadius = Math.min(edgeALen, edgeBLen) * 0.45;

  function describeArc(
    cx: number,
    cy: number,
    r: number,
    startDeg: number,
    endDeg: number
  ): string {
    const sRad = (startDeg * Math.PI) / 180;
    const eRad = (endDeg * Math.PI) / 180;
    const sx = cx + r * Math.cos(sRad);
    const sy = cy + r * Math.sin(sRad);
    const ex = cx + r * Math.cos(eRad);
    const ey = cy + r * Math.sin(eRad);
    let sweep = endDeg - startDeg;
    if (sweep < 0) sweep += 360;
    const largeArc = sweep > 180 ? 1 : 0;
    const sweepFlag = direction === 'cw' ? 1 : 0;
    return `M ${sx} ${sy} A ${r} ${r} 0 ${largeArc} ${sweepFlag} ${ex} ${ey}`;
  }

  const showArcs = showKeyEdges && Math.abs(currentAngle) > 2;

  const startAngleA = Math.atan2(keyEdgeA.y - CENTER.y, keyEdgeA.x - CENTER.x) * (180 / Math.PI);
  const endAngleA = startAngleA + signedAngle;

  const startAngleB = Math.atan2(keyEdgeB.y - CENTER.y, keyEdgeB.x - CENTER.x) * (180 / Math.PI);
  const endAngleB = startAngleB + signedAngle;

  return (
    <div className={styles.labContainer}>
      <div className={styles.labToolbar}>
        <div className={styles.labTitle}>
          <Sparkles size={18} color="#7c3aed" />
          <span>图形的旋转实验室：三要素与画旋转图的秘诀</span>
          <span
            style={{
              fontSize: '0.72rem',
              fontWeight: 700,
              color: '#6d28d9',
              background: '#ede9fe',
              padding: '3px 10px',
              borderRadius: 'var(--radius-full)',
            }}
          >
            五年级下册 · 旋转
          </span>
        </div>
        <div className={styles.labControls}>
          <span
            style={{
              fontSize: '0.78rem',
              fontWeight: 700,
              color: '#9333ea',
              background: '#faf5ff',
              padding: '4px 10px',
              borderRadius: 'var(--radius-full)',
            }}
          >
            <HelpCircle size={12} style={{ verticalAlign: '-2px', marginRight: '4px' }} />
            秘诀：先转关键边，再补全图形！
          </span>
        </div>
      </div>

      <div className={styles.canvasWrapper} style={{ minHeight: '480px', padding: '16px' }}>
        <svg viewBox={`0 0 ${SVG_W} ${SVG_H}`} width="100%" height="480" style={{ maxWidth: `${SVG_W}px` }}>
          <defs>
            <marker id="rotArrowCw" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
              <path d="M 0 0 L 8 4 L 0 8 Z" fill="#f97316" />
            </marker>
            <marker id="rotArrowCcw" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
              <path d="M 0 0 L 8 4 L 0 8 Z" fill="#2563eb" />
            </marker>
          </defs>

          {/* Grid */}
          {Array.from({ length: GRID_COLS + 1 }).map((_, i) => (
            <line
              key={`gv${i}`}
              x1={PAD_X + i * CELL}
              y1={PAD_Y}
              x2={PAD_X + i * CELL}
              y2={PAD_Y + GRID_ROWS * CELL}
              stroke="#e2e8f0"
              strokeWidth="1"
            />
          ))}
          {Array.from({ length: GRID_ROWS + 1 }).map((_, i) => (
            <line
              key={`gh${i}`}
              x1={PAD_X}
              y1={PAD_Y + i * CELL}
              x2={PAD_X + GRID_COLS * CELL}
              y2={PAD_Y + i * CELL}
              stroke="#e2e8f0"
              strokeWidth="1"
            />
          ))}

          {/* Rotation center O */}
          <circle cx={CENTER.x} cy={CENTER.y} r="6" fill="#ef4444" stroke="#fff" strokeWidth="2" />
          <text
            x={CENTER.x + 10}
            y={CENTER.y - 8}
            fontSize="15"
            fontWeight="900"
            fill="#dc2626"
            fontFamily="var(--font-mono)"
          >
            O（旋转中心）
          </text>

          {/* Key edge arcs */}
          {showArcs && (
            <>
              <path
                d={describeArc(CENTER.x, CENTER.y, arcRadius, startAngleA, endAngleA)}
                fill="none"
                stroke="#f97316"
                strokeWidth="2.5"
                strokeDasharray="6 3"
                markerEnd="url(#rotArrowCw)"
              />
              <path
                d={describeArc(CENTER.x, CENTER.y, arcRadius * 0.7, startAngleB, endAngleB)}
                fill="none"
                stroke="#2563eb"
                strokeWidth="2.5"
                strokeDasharray="6 3"
                markerEnd="url(#rotArrowCcw)"
              />
              <text
                x={CENTER.x + arcRadius + 14}
                y={CENTER.y - arcRadius - 8}
                fontSize="13"
                fontWeight="900"
                fill="#f97316"
              >
                {`${Math.abs(Math.round(currentAngle))}°`}
              </text>
            </>
          )}

          {/* Original shape (ghost) */}
          <g opacity={0.25}>
            {shapeType === 'flag' ? (
              <>
                <line
                  x1={vertices[0].x}
                  y1={vertices[0].y}
                  x2={poleTop!.x}
                  y2={poleTop!.y}
                  stroke="#64748b"
                  strokeWidth="3"
                />
                <polygon
                  points={polygonPoints(getFlagPennant())}
                  fill="#94a3b8"
                  stroke="#64748b"
                  strokeWidth="1.5"
                />
              </>
            ) : (
              <polygon
                points={polygonPoints(vertices)}
                fill="#94a3b8"
                stroke="#64748b"
                strokeWidth="1.5"
              />
            )}
          </g>

          {/* Rotated shape */}
          {shapeType === 'flag' ? (
            <>
              {/* Pole */}
              <line
                x1={rotatedVertices[0].x}
                y1={rotatedVertices[0].y}
                x2={rotatedPoleTop!.x}
                y2={rotatedPoleTop!.y}
                stroke="#334155"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              {/* Pennant */}
              <polygon
                points={polygonPoints(rotatedPennant!)}
                fill="#f97316"
                stroke="#c2410c"
                strokeWidth="2"
                opacity="0.9"
              />
              {/* Base edge (red key edge) */}
              <line
                x1={rotatedVertices[0].x}
                y1={rotatedVertices[0].y}
                x2={rotatedVertices[1].x}
                y2={rotatedVertices[1].y}
                stroke="#ef4444"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              {/* Vertical edge (green key edge) */}
              <line
                x1={rotatedVertices[0].x}
                y1={rotatedVertices[0].y}
                x2={rotatedVertices[3].x}
                y2={rotatedVertices[3].y}
                stroke="#22c55e"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
            </>
          ) : (
            <>
              <polygon
                points={polygonPoints(rotatedVertices)}
                fill="#dbeafe"
                stroke="#2563eb"
                strokeWidth="2.5"
                opacity="0.85"
              />
              {/* Red key edge */}
              <line
                x1={rotatedVertices[0].x}
                y1={rotatedVertices[0].y}
                x2={rotatedVertices[1].x}
                y2={rotatedVertices[1].y}
                stroke="#ef4444"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              {/* Green key edge */}
              <line
                x1={rotatedVertices[0].x}
                y1={rotatedVertices[0].y}
                x2={rotatedVertices[2].x}
                y2={rotatedVertices[2].y}
                stroke="#22c55e"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
            </>
          )}

          {/* Key edge labels */}
          {showKeyEdges && (
            <>
              <text
                x={(rotatedVertices[0].x + rotatedVertices[1].x) / 2}
                y={(rotatedVertices[0].y + rotatedVertices[1].y) / 2 + 18}
                textAnchor="middle"
                fontSize="12"
                fontWeight="800"
                fill="#ef4444"
              >
                关键边①
              </text>
              <text
                x={(rotatedVertices[0].x + (shapeType === 'flag' ? rotatedVertices[3].x : rotatedVertices[2].x)) / 2 - 16}
                y={(rotatedVertices[0].y + (shapeType === 'flag' ? rotatedVertices[3].y : rotatedVertices[2].y)) / 2}
                textAnchor="middle"
                fontSize="12"
                fontWeight="800"
                fill="#22c55e"
              >
                关键边②
              </text>
            </>
          )}

          {/* Angle display */}
          <text
            x={SVG_W - 20}
            y={PAD_Y + 16}
            textAnchor="end"
            fontSize="22"
            fontWeight="900"
            fill="#7c3aed"
            fontFamily="var(--font-mono)"
          >
            {`${Math.abs(Math.round(currentAngle))}°`}
          </text>
          <text
            x={SVG_W - 20}
            y={PAD_Y + 36}
            textAnchor="end"
            fontSize="13"
            fontWeight="700"
            fill="#64748b"
          >
            {direction === 'cw' ? '顺时针 ↻' : '逆时针 ↺'}
          </text>

          {/* Three elements info */}
          <g transform={`translate(${PAD_X}, ${SVG_H - 20})`}>
            <text fontSize="13" fontWeight="800" fill="#7c3aed">
              {`旋转三要素：① 旋转中心 O  ② 旋转方向（${direction === 'cw' ? '顺时针' : '逆时针'}）  ③ 旋转角度（${Math.abs(Math.round(currentAngle))}°）`}
            </text>
          </g>
        </svg>
      </div>

      <div className={styles.sliderPanel}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', width: '100%' }}>
          {/* Shape & Direction selectors */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '0.825rem', fontWeight: 600, color: '#64748b' }}>
              选择图形：
            </span>
            <button
              className={`${styles.controlBtn} ${shapeType === 'flag' ? styles.controlBtnActive : ''}`}
              onClick={() => { setShapeType('flag'); handleReset(); }}
              style={{ fontSize: '0.78rem' }}
            >
              🚩 直角小旗
            </button>
            <button
              className={`${styles.controlBtn} ${shapeType === 'triangle' ? styles.controlBtnActive : ''}`}
              onClick={() => { setShapeType('triangle'); handleReset(); }}
              style={{ fontSize: '0.78rem' }}
            >
              📐 直角三角形
            </button>

            <span style={{ fontSize: '0.825rem', fontWeight: 600, color: '#64748b', marginLeft: '12px' }}>
              方向：
            </span>
            <button
              className={`${styles.controlBtn} ${direction === 'cw' ? styles.controlBtnActive : ''}`}
              onClick={() => { setDirection('cw'); handleReset(); }}
              style={{ fontSize: '0.78rem' }}
            >
              顺时针 ↻
            </button>
            <button
              className={`${styles.controlBtn} ${direction === 'ccw' ? styles.controlBtnActive : ''}`}
              onClick={() => { setDirection('ccw'); handleReset(); }}
              style={{ fontSize: '0.78rem' }}
            >
              逆时针 ↺
            </button>

            <span style={{ marginLeft: 'auto' }}>
              <button
                className={`${styles.controlBtn} ${showKeyEdges ? styles.controlBtnActive : ''}`}
                onClick={() => setShowKeyEdges(!showKeyEdges)}
                style={{ fontSize: '0.78rem' }}
              >
                {showKeyEdges ? '✅ 关键边辅助线' : '⬜ 关键边辅助线'}
              </button>
            </span>
          </div>

          {/* Angle presets & slider */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              flexWrap: 'wrap',
              borderTop: '1px solid #f1f5f9',
              paddingTop: '10px',
            }}
          >
            <span style={{ fontSize: '0.825rem', fontWeight: 600, color: '#64748b' }}>
              目标角度：
            </span>
            {ANGLE_PRESETS.map((a) => (
              <button
                key={a}
                className={`${styles.controlBtn} ${targetAngle === a ? styles.controlBtnActive : ''}`}
                onClick={() => handlePresetClick(a)}
                style={{ fontSize: '0.78rem' }}
              >
                {a === 0 ? '0°（原位）' : `${a}°`}
              </button>
            ))}

            <div className={styles.sliderGroup} style={{ flex: 1, minWidth: '200px' }}>
              <label className={styles.sliderLabel}>
                平滑旋转进度
                <span className={styles.sliderValue}>{Math.round(currentAngle)}°</span>
              </label>
              <input
                type="range"
                className={styles.sliderInput}
                min={0}
                max={360}
                step={1}
                value={currentAngle}
                onChange={handleSliderChange}
              />
            </div>

            <button
              className="btn btn-primary"
              onClick={handleTogglePlay}
              style={{ padding: '8px 16px', fontSize: '0.85rem' }}
            >
              {isPlaying ? <Pause size={15} /> : <Play size={15} />}
              <span>{isPlaying ? '暂停' : '播放旋转'}</span>
            </button>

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

          {/* Tip */}
          <div
            style={{
              fontSize: '0.78rem',
              fontWeight: 600,
              color: '#7c3aed',
              background: '#faf5ff',
              padding: '8px 14px',
              borderRadius: 'var(--radius-full)',
              textAlign: 'center',
            }}
          >
            💡 画旋转图形秘诀：先确定旋转中心 O → 再转关键边（红色底边 + 绿色竖边）→ 最后补全整个图形！
          </div>
        </div>
      </div>
    </div>
  );
}