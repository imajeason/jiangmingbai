'use client';
import React, { useState } from 'react';
import styles from '@/styles/animations.module.css';

export default function RectSquarePropsLab() {
  const [width, setWidth] = useState(8);
  const [height, setHeight] = useState(5);
  const [showRight, setShowRight] = useState(true);
  const [showFold, setShowFold] = useState(false);
  const [showCut, setShowCut] = useState(false);

  const S = 28, cx = 220, cy = 195;
  const pw = width * S, ph = height * S;
  const lx = cx - pw / 2, ly = cy - ph / 2;
  const rx = cx + pw / 2, ry = cy + ph / 2;
  const isSq = width === height;
  const eC = isSq ? '#8b5cf6' : '#3b82f6';
  const sC = isSq ? '#8b5cf6' : '#f97316';
  const gName = isSq ? '正方形' : '长方形';
  const cutS = Math.min(width, height);

  const adj = (s: 'w' | 'h', d: number) => {
    if (s === 'w') setWidth(v => Math.max(4, Math.min(10, v + d)));
    else setHeight(v => Math.max(4, Math.min(8, v + d)));
  };

  const rSz = 14;
  const corners = [
    { x: lx, y: ly, dx: 1, dy: 1 }, { x: rx, y: ly, dx: -1, dy: 1 },
    { x: rx, y: ry, dx: -1, dy: -1 }, { x: lx, y: ry, dx: 1, dy: -1 }
  ];

  const btnBase: React.CSSProperties = {
    padding: '6px 12px', borderRadius: 8, border: 'none', cursor: 'pointer',
    fontSize: 13, fontWeight: 600, background: '#e2e8f0', color: '#334155'
  };
  const btnOn: React.CSSProperties = { ...btnBase, background: '#8b5cf6', color: '#fff' };

  return (
    <div className={styles.labContainer} style={{ fontFamily: 'system-ui, sans-serif' }}>
      <div className={styles.labToolbar}>
        <h3 style={{ margin: 0, fontSize: 17 }}>📐 长方形和正方形的特征</h3>
      </div>
      <div className={styles.canvasWrapper}>
        <svg viewBox="0 0 720 420" style={{ width: '100%', background: '#f8fafc', borderRadius: 12 }}>
          {/* Grid */}
          {Array.from({ length: 15 }, (_, i) => (
            <line key={'gv' + i} x1={30 + i * 28} y1={40} x2={30 + i * 28} y2={390} stroke="#e2e8f0" strokeWidth={0.5} />
          ))}
          {Array.from({ length: 13 }, (_, i) => (
            <line key={'gh' + i} x1={30} y1={40 + i * 28} x2={420} y2={40 + i * 28} stroke="#e2e8f0" strokeWidth={0.5} />
          ))}

          {/* Shape fill */}
          <rect x={lx} y={ly} width={pw} height={ph} fill={isSq ? '#ede9fe' : '#dbeafe'} rx={1} />

          {/* Fold lines */}
          {showFold && <>
            <line x1={cx} y1={ly} x2={cx} y2={ry} stroke="#ef4444" strokeWidth={1.5} strokeDasharray="6 3" opacity={0.7} />
            <line x1={lx} y1={cy} x2={rx} y2={cy} stroke="#ef4444" strokeWidth={1.5} strokeDasharray="6 3" opacity={0.7} />
          </>}

          {/* Cut line */}
          {showCut && width !== height && <>
            <rect x={lx} y={ly} width={cutS * S} height={cutS * S} fill="none" stroke="#10b981" strokeWidth={2} strokeDasharray="8 4" />
            <text x={lx + cutS * S / 2} y={ly + cutS * S / 2 + 5} textAnchor="middle" fontSize={13} fill="#10b981" fontWeight="bold">最大正方形</text>
          </>}

          {/* Edges */}
          <line x1={lx} y1={ly} x2={rx} y2={ly} stroke={eC} strokeWidth={4} strokeLinecap="round" />
          <line x1={lx} y1={ry} x2={rx} y2={ry} stroke={eC} strokeWidth={4} strokeLinecap="round" />
          <line x1={lx} y1={ly} x2={lx} y2={ry} stroke={sC} strokeWidth={4} strokeLinecap="round" />
          <line x1={rx} y1={ly} x2={rx} y2={ry} stroke={sC} strokeWidth={4} strokeLinecap="round" />

          {/* Edge labels */}
          <text x={cx} y={ly - 8} textAnchor="middle" fontSize={13} fill={eC} fontWeight="bold">{width} cm</text>
          <text x={cx} y={ry + 16} textAnchor="middle" fontSize={13} fill={eC} fontWeight="bold">{width} cm</text>
          <text x={lx - 8} y={cy} textAnchor="end" dominantBaseline="middle" fontSize={13} fill={sC} fontWeight="bold">{height} cm</text>
          <text x={rx + 8} y={cy} textAnchor="start" dominantBaseline="middle" fontSize={13} fill={sC} fontWeight="bold">{height} cm</text>

          {/* Right angle marks */}
          {showRight && corners.map((c, i) => (
            <polyline key={'ra' + i} points={`${c.x + c.dx * rSz},${c.y} ${c.x + c.dx * rSz},${c.y + c.dy * rSz} ${c.x},${c.y + c.dy * rSz}`} fill="none" stroke="#ef4444" strokeWidth={1.5} />
          ))}

          {/* Square badge */}
          {isSq && (
            <g>
              <rect x={60} y={355} width={320} height={36} rx={18} fill="#fbbf24" opacity={0.95} />
              <text x={220} y={378} textAnchor="middle" fontSize={13} fontWeight="bold" fill="#1e293b">✨ 四边相等！它变身成了正方形！</text>
            </g>
          )}

          {/* Right panel */}
          <rect x={430} y={30} width={270} height={365} rx={12} fill="#fff" stroke="#e2e8f0" strokeWidth={1.5} />
          <text x={565} y={60} textAnchor="middle" fontSize={16} fontWeight="bold" fill="#1e293b">🔍 特征核对清单</text>

          <rect x={475} y={72} width={180} height={30} rx={15} fill={isSq ? '#8b5cf6' : '#3b82f6'} />
          <text x={565} y={92} textAnchor="middle" fontSize={14} fontWeight="bold" fill="#fff">当前图形：{gName}</text>

          {['上边', '下边', '左边', '右边'].map((lb, i) => (
            <text key={'el' + i} x={450} y={125 + i * 26} fontSize={13} fill="#475569">
              {lb} = {i < 2 ? width : height} cm{' '}
              {i < 2 ? (isSq ? '🟪' : '🔵') : (isSq ? '🟪' : '🟠')}
            </text>
          ))}

          <line x1={450} y1={230} x2={680} y2={230} stroke="#e2e8f0" strokeWidth={1} />
          <text x={450} y={252} fontSize={13} fill="#475569">✅ 四个角都是直角（90°）</text>
          <text x={450} y={278} fontSize={13} fill="#475569">✅ 对边相等</text>

          <rect x={445} y={295} width={240} height={50} rx={8} fill="#f0fdf4" stroke="#86efac" strokeWidth={1} />
          <text x={455} y={315} fontSize={12} fill="#166534">💡 剪最大正方形：</text>
          <text x={455} y={335} fontSize={12} fill="#166534" fontWeight="bold">边长 = 较短边 = {cutS} cm</text>

          <rect x={445} y={355} width={240} height={30} rx={8} fill="#fefce8" stroke="#fde047" strokeWidth={1} />
          <text x={455} y={375} fontSize={11} fill="#854d0e">📌 正方形是特殊的长方形！</text>
        </svg>

        {/* Controls */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, padding: '10px 0', justifyContent: 'center' }}>
          <span style={{ fontSize: 13, fontWeight: 600, lineHeight: '32px' }}>长:</span>
          <button className={styles.controlBtn} onClick={() => adj('w', -1)} style={btnBase}>−</button>
          <span style={{ width: 28, textAlign: 'center', lineHeight: '32px', fontWeight: 700 }}>{width}</span>
          <button className={styles.controlBtn} onClick={() => adj('w', 1)} style={btnBase}>+</button>

          <span style={{ fontSize: 13, fontWeight: 600, lineHeight: '32px', marginLeft: 8 }}>宽:</span>
          <button className={styles.controlBtn} onClick={() => adj('h', -1)} style={btnBase}>−</button>
          <span style={{ width: 28, textAlign: 'center', lineHeight: '32px', fontWeight: 700 }}>{height}</span>
          <button className={styles.controlBtn} onClick={() => adj('h', 1)} style={btnBase}>+</button>

          <button onClick={() => { setWidth(height); }} style={{ ...btnBase, background: '#8b5cf6', color: '#fff' }}>✨ 变身正方形</button>
          <button onClick={() => setShowRight(!showRight)} style={showRight ? btnOn : btnBase}>直角符号</button>
          <button onClick={() => setShowFold(!showFold)} style={showFold ? btnOn : btnBase}>中线对折</button>
          <button onClick={() => setShowCut(!showCut)} style={showCut ? btnOn : btnBase}>剪正方形</button>
        </div>
      </div>
    </div>
  );
}