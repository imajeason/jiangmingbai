'use client';
import React, { useState, useEffect } from 'react';
import { Sparkles, Play, Pause, RotateCcw, ChevronRight, CheckCircle2 } from 'lucide-react';
import styles from '@/styles/animations.module.css';

const KOUJUE: Record<number, string[]> = {
  7: ['一七得七','二七十四','三七二十一','四七二十八','五七三十五','六七四十二','七七四十九','七八五十六','七九六十三'],
  8: ['一八得八','二八十六','三八二十四','四八三十二','五八四十','六八四十八','七八五十六','八八六十四','八九七十二'],
  9: ['一九得九','二九十八','三九二十七','四九三十六','五九四十五','六九五十四','七九六十三','八九七十二','九九八十一'],
};

function getKouJue(a: number, b: number): string {
  const t = KOUJUE[a];
  if (t) return t[b - 1];
  return '';
}

export default function MultiplicationTable79Lab() {
  const [mode, setMode] = useState<'A' | 'B'>('A');
  const [a, setA] = useState(7);
  const [b, setB] = useState(8);
  const [showSplit, setShowSplit] = useState(false);
  const [n, setN] = useState(7);

  const product = a * b;
  const kouJue = getKouJue(a, b);

  // Mode A dot grid
  const renderDotGrid = () => {
    const dots: React.ReactNode[] = [];
    const dotR = 10;
    const gapX = 36;
    const gapY = 34;
    const startX = 80;
    const startY = 50;

    for (let row = 0; row < a; row++) {
      for (let col = 0; col < b; col++) {
        let fill = '#FF6B6B';
        if (showSplit) {
          fill = col < 5 ? '#4DABF7' : '#FF922B';
        }
        dots.push(
          <circle
            key={`d-${row}-${col}`}
            cx={startX + col * gapX}
            cy={startY + row * gapY}
            r={dotR}
            fill={fill}
            stroke="#fff"
            strokeWidth={2}
          />
        );
      }
    }

    // Split line
    let splitLine: React.ReactNode = null;
    if (showSplit && b > 5) {
      const lineX = startX + 4.5 * gapX - gapX / 2 + gapX / 2;
      const lx = startX + 5 * gapX - gapX / 2;
      splitLine = (
        <line
          x1={lx}
          y1={startY - 18}
          x2={lx}
          y2={startY + a * gapY - gapY + 18}
          stroke="#E03131"
          strokeWidth={3}
          strokeDasharray="6,4"
        />
      );
    }

    // Labels for split
    let splitLabels: React.ReactNode = null;
    if (showSplit) {
      const leftCount = Math.min(b, 5);
      const rightCount = b - leftCount;
      const leftCenterX = startX + ((leftCount - 1) * gapX) / 2;
      const labelY = startY + a * gapY - gapY + 40;

      splitLabels = (
        <>
          <text x={leftCenterX} y={labelY} textAnchor="middle" fill="#4DABF7" fontSize={18} fontWeight="bold">
            {a}×{leftCount}={a * leftCount}
          </text>
          {rightCount > 0 && (
            <>
              <text x={startX + (leftCount - 1) * gapX + ((rightCount - 1) * gapX) / 2 + gapX / 2} y={labelY} textAnchor="middle" fill="#FF922B" fontSize={18} fontWeight="bold">
                {a}×{rightCount}={a * rightCount}
              </text>
              <text x={(startX + startX + (leftCount - 1) * gapX + ((rightCount - 1) * gapX) / 2 + gapX / 2) / 2} y={labelY + 28} textAnchor="middle" fill="#333" fontSize={20} fontWeight="bold">
                {a * leftCount} + {a * rightCount} = {product}
              </text>
            </>
          )}
        </>
      );
    }

    return (
      <>
        {/* Title */}
        <text x={360} y={32} textAnchor="middle" fill="#333" fontSize={22} fontWeight="bold">
          {a} × {b} = {product} 的点阵图
        </text>
        {dots}
        {splitLine}
        {splitLabels}

        {/* Kou Jue display */}
        <rect x={430} y={60} width={270} height={80} rx={16} fill="#FFF3BF" stroke="#FAB005" strokeWidth={3} />
        <text x={565} y={95} textAnchor="middle" fill="#E67700" fontSize={24} fontWeight="bold">
          口诀：{kouJue}
        </text>
        <text x={565} y={125} textAnchor="middle" fill="#C92A2A" fontSize={28} fontWeight="bold">
          {a} × {b} = {product}
        </text>

        {/* Legend for split */}
        {showSplit && (
          <>
            <rect x={430} y={160} width={270} height={55} rx={10} fill="#E7F5FF" stroke="#4DABF7" strokeWidth={2} />
            <circle cx={455} cy={187} r={8} fill="#4DABF7" />
            <text x={475} y={193} fill="#1971C2" fontSize={16}>前5列（蓝色）</text>
            {b > 5 && (
              <>
                <circle cx={600} cy={187} r={8} fill="#FF922B" />
                <text x={620} y={193} fill="#E8590C" fontSize={16}>剩余列（橙色）</text>
              </>
            )}
          </>
        )}

        {/* Tip */}
        {!showSplit && (
          <rect x={430} y={170} width={270} height={90} rx={10} fill="#F8F9FA" stroke="#DEE2E6" strokeWidth={2} />
        )}
        {showSplit && b > 5 && (
          <rect x={430} y={230} width={270} height={70} rx={10} fill="#FFF5F5" stroke="#FFA8A8" strokeWidth={2} />
        )}
        {showSplit && b > 5 && (
          <text x={565} y={258} textAnchor="middle" fill="#C92A2A" fontSize={15}>
            💡 忘了口诀？用熟记的
          </text>
        )}
        {showSplit && b > 5 && (
          <text x={565} y={280} textAnchor="middle" fill="#C92A2A" fontSize={15}>
            "乘5口诀"加上剩余部分！
          </text>
        )}
      </>
    );
  };

  // Mode B: n×9 = n×10 - n
  const renderGrid9 = () => {
    const cells: React.ReactNode[] = [];
    const cellSize = 32;
    const gap = 4;
    const startX = 50;
    const startY = 60;

    for (let row = 0; row < n; row++) {
      for (let col = 0; col < 10; col++) {
        const cx = startX + col * (cellSize + gap);
        const cy = startY + row * (cellSize + gap);
        const isLast = col === 9;

        cells.push(
          <g key={`c-${row}-${col}`}>
            <rect
              x={cx}
              y={cy}
              width={cellSize}
              height={cellSize}
              rx={4}
              fill={isLast ? '#FFE3E3' : '#D3F9D8'}
              stroke={isLast ? '#FF6B6B' : '#51CF66'}
              strokeWidth={2}
            />
            <text
              x={cx + cellSize / 2}
              y={cy + cellSize / 2 + 6}
              textAnchor="middle"
              fill={isLast ? '#E03131' : '#2B8A3E'}
              fontSize={14}
              fontWeight="bold"
            >
              {col + 1}
            </text>
          </g>
        );

        if (isLast) {
          // Red X on last cell
          cells.push(
            <g key={`x-${row}`}>
              <line x1={cx + 4} y1={cy + 4} x2={cx + cellSize - 4} y2={cy + cellSize - 4} stroke="#E03131" strokeWidth={3} />
              <line x1={cx + cellSize - 4} y1={cy + 4} x2={cx + 4} y2={cy + cellSize - 4} stroke="#E03131" strokeWidth={3} />
            </g>
          );
        }
      }

      // Row label
      cells.push(
        <text key={`rl-${row}`} x={startX - 12} y={startY + row * (cellSize + gap) + cellSize / 2 + 5} textAnchor="end" fill="#495057" fontSize={16} fontWeight="bold">
          {row + 1}
        </text>
      );
    }

    // Column header "×10"
    const totalW = 10 * (cellSize + gap) - gap;

    return (
      <>
        <text x={360} y={32} textAnchor="middle" fill="#333" fontSize={22} fontWeight="bold">
          {n} × 9 的减法魔法：先算 {n} × 10，再减去 {n}
        </text>

        {/* Grid area */}
        <rect x={startX - 5} y={startY - 5} width={totalW + 10} height={n * (cellSize + gap) - gap + 10} rx={8} fill="none" stroke="#ADB5BD" strokeWidth={2} />

        {cells}

        {/* Right side explanation */}
        <rect x={460} y={60} width={245} height={265} rx={14} fill="#FFF9DB" stroke="#FAB005" strokeWidth={3} />

        <text x={582} y={95} textAnchor="middle" fill="#E67700" fontSize={20} fontWeight="bold">
          魔法步骤 ✨
        </text>

        <text x={582} y={135} textAnchor="middle" fill="#2B8A3E" fontSize={18} fontWeight="bold">
          第1步：{n} × 10 = {n * 10}
        </text>
        <text x={582} y={165} textAnchor="middle" fill="#868E96" fontSize={15}>
          （数全部格子）
        </text>

        <text x={582} y={200} textAnchor="middle" fill="#E03131" fontSize={18} fontWeight="bold">
          第2步：减去 {n}（划掉的）
        </text>
        <text x={582} y={230} textAnchor="middle" fill="#868E96" fontSize={15}>
          （每行去掉最右1个）
        </text>

        <line x1={490} y1={250} x2={675} y2={250} stroke="#FAB005" strokeWidth={2} />

        <text x={582} y={280} textAnchor="middle" fill="#C92A2A" fontSize={22} fontWeight="bold">
          {n} × 9 = {n * 10} − {n}
        </text>
        <text x={582} y={315} textAnchor="middle" fill="#C92A2A" fontSize={26} fontWeight="bold">
          = {n * 9}
        </text>

        {/* Kou Jue */}
        <rect x={470} y={335} width={225} height={45} rx={10} fill="#D3F9D8" stroke="#40C057" strokeWidth={2} />
        <text x={582} y={363} textAnchor="middle" fill="#2B8A3E" fontSize={18} fontWeight="bold">
          口诀：{getKouJue(9, n)}
        </text>
      </>
    );
  };

  return (
    <div className={styles.labContainer}>
      {/* Toolbar */}
      <div className={styles.labToolbar}>
        <span style={{ fontSize: 20, fontWeight: 'bold', color: '#5C36A8' }}>
          <Sparkles size={22} style={{ verticalAlign: 'middle', marginRight: 6 }} />
          7～9的乘法口诀实验室
        </span>
        <div style={{ display: 'flex', gap: 8, marginLeft: 'auto' }}>
          <button
            className={mode === 'A' ? styles.controlBtnActive : styles.controlBtn}
            onClick={() => setMode('A')}
          >
            点阵拆解推算
          </button>
          <button
            className={mode === 'B' ? styles.controlBtnActive : styles.controlBtn}
            onClick={() => setMode('B')}
          >
            9的减法魔法
          </button>
        </div>
      </div>

      {/* Canvas */}
      <div className={styles.canvasWrapper}>
        <svg viewBox="0 0 720 420" width="100%" style={{ background: '#FEFEFE', borderRadius: 12, border: '2px solid #DEE2E6' }}>
          {mode === 'A' ? renderDotGrid() : renderGrid9()}
        </svg>
      </div>

      {/* Controls below SVG */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, padding: '10px 0', alignItems: 'center' }}>
        {mode === 'A' && (
          <>
            {[7, 8, 9].map((v) => (
              <button
                key={v}
                className={a === v ? styles.controlBtnActive : styles.controlBtn}
                onClick={() => { setA(v); setShowSplit(false); }}
                style={{ minWidth: 60, fontSize: 18 }}
              >
                ×{v}
              </button>
            ))}
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ fontWeight: 'bold', color: '#495057' }}>乘数 b：</span>
              <input
                type="range"
                min={1}
                max={9}
                value={b}
                onChange={(e) => setB(Number(e.target.value))}
                style={{ width: 140 }}
              />
              <span style={{ fontWeight: 'bold', color: '#C92A2A', fontSize: 18 }}>{b}</span>
            </div>
            <button
              className={showSplit ? styles.controlBtnActive : styles.controlBtn}
              onClick={() => setShowSplit(!showSplit)}
            >
              {showSplit ? '✅ 拆分辅助线' : '拆分辅助线'}
            </button>
          </>
        )}

        {mode === 'B' && (
          <>
            <span style={{ fontWeight: 'bold', color: '#495057' }}>选择 n：</span>
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((v) => (
              <button
                key={v}
                className={n === v ? styles.controlBtnActive : styles.controlBtn}
                onClick={() => setN(v)}
                style={{ minWidth: 40 }}
              >
                {v}
              </button>
            ))}
          </>
        )}

        <button
          className={styles.controlBtn}
          onClick={() => {
            if (mode === 'A') { setA(7); setB(8); setShowSplit(false); }
            else { setN(7); }
          }}
        >
          <RotateCcw size={16} /> 重置
        </button>
      </div>

      {/* Bottom tips */}
      <div style={{ background: '#FFF9DB', borderRadius: 10, padding: '12px 16px', border: '2px solid #FAB005' }}>
        <p style={{ margin: 0, fontWeight: 'bold', color: '#E67700', fontSize: 16 }}>
          📌 核心口诀：{mode === 'A' ? `${kouJue}，${a}×${b}=${product}` : `九的乘法口诀：几九就是几十减几！`}
        </p>
        <p style={{ margin: '6px 0 0', color: '#868E96', fontSize: 14 }}>
          {mode === 'A'
            ? '💡 避坑提示：7×8和8×7结果相同（都是56），但口诀不同——"七八五十六"和"八七五十六"要记牢哦！'
            : '💡 避坑提示：n×9 不等于 n×10+n，是 n×10−n！比如 3×9=30−3=27，不是 33！'}
        </p>
      </div>
    </div>
  );
}