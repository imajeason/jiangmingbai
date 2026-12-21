'use client';

import React, { useState } from 'react';
import { Sparkles, RotateCcw } from 'lucide-react';
import styles from '@/styles/animations.module.css';

interface SceneData {
  title: string;
  btnLabel: string;
  leftTitle: string;
  rightTitle: string;
  iconLabel: string;
  unit: string;
  mulA: number;
  mulB: number;
  addA: number;
  addB: number;
}

const SCENES: SceneData[] = [
  {
    title: '摆桌子',
    btnLabel: '摆桌子(4和5)',
    leftTitle: '4排桌子，每排5张',
    rightTitle: '2排桌子：一排4张，一排5张',
    iconLabel: '桌',
    unit: '张',
    mulA: 4,
    mulB: 5,
    addA: 4,
    addB: 5,
  },
  {
    title: '买铅笔',
    btnLabel: '买铅笔(3和6)',
    leftTitle: '3盒铅笔，每盒6支',
    rightTitle: '2盒铅笔：一盒3支，一盒6支',
    iconLabel: '笔',
    unit: '支',
    mulA: 3,
    mulB: 6,
    addA: 3,
    addB: 6,
  },
  {
    title: '种小树',
    btnLabel: '种小树(5和4)',
    leftTitle: '5行小树，每行4棵',
    rightTitle: '2行小树：一行5棵，一行4棵',
    iconLabel: '树',
    unit: '棵',
    mulA: 5,
    mulB: 4,
    addA: 5,
    addB: 4,
  },
  {
    title: '插花瓶',
    btnLabel: '插花瓶(6和3)',
    leftTitle: '6个花瓶，每个插3朵',
    rightTitle: '2个花瓶：一个插6朵，一个插3朵',
    iconLabel: '花',
    unit: '朵',
    mulA: 6,
    mulB: 3,
    addA: 6,
    addB: 3,
  },
];

function renderMulGrid(scene: SceneData, ox: number, oy: number) {
  const { mulA: rows, mulB: cols } = scene;
  const cw = Math.min(30, Math.floor(190 / cols));
  const ch = Math.min(26, Math.floor(156 / rows));
  const gw = cols * cw;
  const gh = rows * ch;
  const sx = ox + 74 + (200 - gw) / 2;
  const sy = oy + (168 - gh) / 2;
  const cells: React.ReactNode[] = [];

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      cells.push(
        <g key={`m${r}-${c}`}>
          <rect
            x={sx + c * cw + 2}
            y={sy + r * ch + 2}
            width={cw - 4}
            height={ch - 4}
            rx={4}
            fill="#60a5fa"
            stroke="#2563eb"
            strokeWidth={1}
          />
          <text
            x={sx + c * cw + cw / 2}
            y={sy + r * ch + ch / 2}
            textAnchor="middle"
            dominantBaseline="central"
            fontSize={Math.min(11, ch - 6)}
            fill="#ffffff"
            fontWeight={700}
          >
            {scene.iconLabel}
          </text>
        </g>
      );
    }
    cells.push(
      <text
        key={`mc${r}`}
        x={sx + gw + 8}
        y={sy + r * ch + ch / 2}
        textAnchor="start"
        dominantBaseline="central"
        fontSize={12.5}
        fill="#1e40af"
        fontWeight={800}
      >
        {cols}
      </text>
    );
  }

  const bx = sx - 8;
  const by = sy + 2;
  const bh = gh - 4;

  return (
    <g>
      {cells}
      <path
        d={`M${bx + 6},${by} L${bx},${by} L${bx},${by + bh} L${bx + 6},${by + bh}`}
        fill="none"
        stroke="#2563eb"
        strokeWidth={2.2}
      />
      <text
        x={bx - 6}
        y={by + bh / 2}
        textAnchor="end"
        dominantBaseline="central"
        fontSize={12.5}
        fill="#1e40af"
        fontWeight={800}
      >
        {`${rows}个${cols}`}
      </text>
    </g>
  );
}

function renderAddRows(scene: SceneData, ox: number, oy: number) {
  const { addA: n1, addB: n2 } = scene;
  const maxN = Math.max(n1, n2);
  const cw = Math.min(30, Math.floor(190 / maxN));
  const ch = 30;
  const rowGap = 18;
  const totalH = ch + rowGap + ch;
  const sy = oy + (168 - totalH) / 2;
  const sx = ox + 78;
  const items: React.ReactNode[] = [];

  for (let c = 0; c < n1; c++) {
    items.push(
      <g key={`a1-${c}`}>
        <rect
          x={sx + c * cw + 2}
          y={sy + 2}
          width={cw - 4}
          height={ch - 4}
          rx={4}
          fill="#fb923c"
          stroke="#ea580c"
          strokeWidth={1}
        />
        <text
          x={sx + c * cw + cw / 2}
          y={sy + ch / 2}
          textAnchor="middle"
          dominantBaseline="central"
          fontSize={12}
          fill="#ffffff"
          fontWeight={700}
        >
          {scene.iconLabel}
        </text>
      </g>
    );
  }
  items.push(
    <text
      key="a1l"
      x={sx + n1 * cw + 10}
      y={sy + ch / 2}
      textAnchor="start"
      dominantBaseline="central"
      fontSize={13.5}
      fill="#9a3412"
      fontWeight={800}
    >
      {n1}
    </text>
  );

  const sy2 = sy + ch + rowGap;
  for (let c = 0; c < n2; c++) {
    items.push(
      <g key={`a2-${c}`}>
        <rect
          x={sx + c * cw + 2}
          y={sy2 + 2}
          width={cw - 4}
          height={ch - 4}
          rx={4}
          fill="#f97316"
          stroke="#c2410c"
          strokeWidth={1}
        />
        <text
          x={sx + c * cw + cw / 2}
          y={sy2 + ch / 2}
          textAnchor="middle"
          dominantBaseline="central"
          fontSize={12}
          fill="#ffffff"
          fontWeight={700}
        >
          {scene.iconLabel}
        </text>
      </g>
    );
  }
  items.push(
    <text
      key="a2l"
      x={sx + n2 * cw + 10}
      y={sy2 + ch / 2}
      textAnchor="start"
      dominantBaseline="central"
      fontSize={13.5}
      fill="#9a3412"
      fontWeight={800}
    >
      {n2}
    </text>
  );

  const lx = sx - 8;
  const ly = sy + 2;
  const lh = totalH - 4;
  items.push(
    <path
      key="brace"
      d={`M${lx + 6},${ly} L${lx},${ly} L${lx},${ly + lh} L${lx + 6},${ly + lh}`}
      fill="none"
      stroke="#ea580c"
      strokeWidth={2.2}
    />,
    <text
      key="bl"
      x={lx - 6}
      y={ly + lh / 2}
      textAnchor="end"
      dominantBaseline="central"
      fontSize={12.5}
      fill="#9a3412"
      fontWeight={800}
    >
      {`${n1}和${n2}`}
    </text>
  );

  return <g>{items}</g>;
}

export default function ChooseAddOrMulLab() {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [quizMode, setQuizMode] = useState(false);
  const [revealed, setRevealed] = useState(true);
  const [answers, setAnswers] = useState<{ left: 'mul' | 'add' | null; right: 'mul' | 'add' | null }>({
    left: null,
    right: null,
  });

  const scene = SCENES[sceneIdx];
  const mulAns = scene.mulA * scene.mulB;
  const addAns = scene.addA + scene.addB;

  const switchScene = (i: number) => {
    setSceneIdx(i);
    setAnswers({ left: null, right: null });
    setRevealed(!quizMode);
  };

  const toggleQuiz = (toQuiz: boolean) => {
    setQuizMode(toQuiz);
    setAnswers({ left: null, right: null });
    setRevealed(!toQuiz);
  };

  const handleAnswer = (side: 'left' | 'right', val: 'mul' | 'add') => {
    setAnswers((prev) => ({ ...prev, [side]: val }));
  };

  const leftCorrect = answers.left === 'mul';
  const rightCorrect = answers.right === 'add';
  const showFormula = !quizMode || revealed;

  return (
    <div className={styles.labContainer}>
      <div className={styles.labToolbar}>
        <Sparkles size={20} color="#6366f1" />
        <span style={{ fontWeight: 700, fontSize: 16, color: '#4338ca' }}>选择运算：乘法还是加法？</span>
        <button
          className={styles.controlBtn}
          onClick={() => {
            setAnswers({ left: null, right: null });
            setRevealed(!quizMode);
          }}
        >
          <RotateCcw size={14} /> 重置
        </button>
      </div>

      <div className={styles.canvasWrapper}>
        <svg viewBox="0 0 720 420" width="100%" style={{ display: 'block', borderRadius: 12 }}>
          <rect width={720} height={420} fill="#f8fafc" rx={12} />

          {/* Left card: Multiplication */}
          <rect x={20} y={16} width={326} height={328} rx={12} fill="#eff6ff" stroke="#93c5fd" strokeWidth={2} />
          <text x={183} y={42} textAnchor="middle" fontSize={14.5} fontWeight={800} fill="#1e40af">
            {`题①：${scene.leftTitle}`}
          </text>
          <text x={183} y={60} textAnchor="middle" fontSize={11.5} fontWeight={600} fill="#3b82f6">
            {`每份一样多（整齐方阵）`}
          </text>

          {renderMulGrid(scene, 20, 68)}

          {showFormula ? (
            <g>
              <rect x={44} y={248} width={278} height={44} rx={8} fill="#dbeafe" stroke="#3b82f6" strokeWidth={1.6} />
              <text x={183} y={276} textAnchor="middle" fontSize={18} fontWeight={900} fill="#1e3a8a">
                {`${scene.mulA} × ${scene.mulB} = ${mulAns}（${scene.unit}）`}
              </text>
            </g>
          ) : (
            <g>
              <rect x={83} y={248} width={200} height={42} rx={8} fill="#ffffff" stroke="#93c5fd" strokeWidth={1.5} strokeDasharray="5 3" />
              <text x={183} y={274} textAnchor="middle" fontSize={14} fontWeight={700} fill="#64748b">
                先猜一猜：用 × 还是 + ？
              </text>
            </g>
          )}

          {quizMode && !revealed && (
            <g>
              <g onClick={() => handleAnswer('left', 'mul')} style={{ cursor: 'pointer' }}>
                <rect
                  x={78}
                  y={302}
                  width={96}
                  height={28}
                  rx={7}
                  fill={answers.left === 'mul' ? '#2563eb' : '#ffffff'}
                  stroke="#3b82f6"
                  strokeWidth={1.5}
                />
                <text x={126} y={320} textAnchor="middle" fontSize={13} fontWeight={700} fill={answers.left === 'mul' ? '#ffffff' : '#1e40af'}>
                  用乘法 (×)
                </text>
              </g>
              <g onClick={() => handleAnswer('left', 'add')} style={{ cursor: 'pointer' }}>
                <rect
                  x={190}
                  y={302}
                  width={96}
                  height={28}
                  rx={7}
                  fill={answers.left === 'add' ? '#2563eb' : '#ffffff'}
                  stroke="#3b82f6"
                  strokeWidth={1.5}
                />
                <text x={238} y={320} textAnchor="middle" fontSize={13} fontWeight={700} fill={answers.left === 'add' ? '#ffffff' : '#1e40af'}>
                  用加法 (+)
                </text>
              </g>
            </g>
          )}
          {quizMode && revealed && answers.left !== null && (
            <text x={183} y={320} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={leftCorrect ? '#16a34a' : '#dc2626'}>
              {leftCorrect ? '✓ 答对啦！每份一样多用乘法！' : '✗ 错啦！每份一样多要用乘法！'}
            </text>
          )}
          {!quizMode && (
            <text x={183} y={318} textAnchor="middle" fontSize={12} fontWeight={700} fill="#1d4ed8">
              {`求 ${scene.mulA} 个 ${scene.mulB} 相加 → 用乘法`}
            </text>
          )}

          {/* Right card: Addition */}
          <rect x={374} y={16} width={326} height={328} rx={12} fill="#fff7ed" stroke="#fdba74" strokeWidth={2} />
          <text x={537} y={42} textAnchor="middle" fontSize={14.5} fontWeight={800} fill="#9a3412">
            {`题②：${scene.rightTitle}`}
          </text>
          <text x={537} y={60} textAnchor="middle" fontSize={11.5} fontWeight={600} fill="#ea580c">
            两份不一样多（长短不齐）
          </text>

          {renderAddRows(scene, 374, 68)}

          {showFormula ? (
            <g>
              <rect x={398} y={248} width={278} height={44} rx={8} fill="#ffedd5" stroke="#f97316" strokeWidth={1.6} />
              <text x={537} y={276} textAnchor="middle" fontSize={18} fontWeight={900} fill="#9a3412">
                {`${scene.addA} + ${scene.addB} = ${addAns}（${scene.unit}）`}
              </text>
            </g>
          ) : (
            <g>
              <rect x={437} y={248} width={200} height={42} rx={8} fill="#ffffff" stroke="#fdba74" strokeWidth={1.5} strokeDasharray="5 3" />
              <text x={537} y={274} textAnchor="middle" fontSize={14} fontWeight={700} fill="#64748b">
                先猜一猜：用 × 还是 + ？
              </text>
            </g>
          )}

          {quizMode && !revealed && (
            <g>
              <g onClick={() => handleAnswer('right', 'add')} style={{ cursor: 'pointer' }}>
                <rect
                  x={432}
                  y={302}
                  width={96}
                  height={28}
                  rx={7}
                  fill={answers.right === 'add' ? '#ea580c' : '#ffffff'}
                  stroke="#f97316"
                  strokeWidth={1.5}
                />
                <text x={480} y={320} textAnchor="middle" fontSize={13} fontWeight={700} fill={answers.right === 'add' ? '#ffffff' : '#9a3412'}>
                  用加法 (+)
                </text>
              </g>
              <g onClick={() => handleAnswer('right', 'mul')} style={{ cursor: 'pointer' }}>
                <rect
                  x={544}
                  y={302}
                  width={96}
                  height={28}
                  rx={7}
                  fill={answers.right === 'mul' ? '#ea580c' : '#ffffff'}
                  stroke="#f97316"
                  strokeWidth={1.5}
                />
                <text x={592} y={320} textAnchor="middle" fontSize={13} fontWeight={700} fill={answers.right === 'mul' ? '#ffffff' : '#9a3412'}>
                  用乘法 (×)
                </text>
              </g>
            </g>
          )}
          {quizMode && revealed && answers.right !== null && (
            <text x={537} y={320} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={rightCorrect ? '#16a34a' : '#dc2626'}>
              {rightCorrect ? '✓ 答对啦！两份不同用加法！' : '✗ 错啦！两份不一样多用加法！'}
            </text>
          )}
          {!quizMode && (
            <text x={537} y={318} textAnchor="middle" fontSize={12} fontWeight={700} fill="#c2410c">
              {`把 ${scene.addA} 和 ${scene.addB} 合起来 → 用加法`}
            </text>
          )}

          {/* VS badge */}
          <circle cx={360} cy={175} r={20} fill="#fbbf24" stroke="#d97706" strokeWidth={2} />
          <text x={360} y={176} textAnchor="middle" dominantBaseline="central" fontSize={14} fontWeight={900} fill="#ffffff">
            VS
          </text>

          {/* Bottom summary bar */}
          <rect x={20} y={356} width={680} height={48} rx={10} fill="#fefce8" stroke="#facc15" strokeWidth={1.8} />
          <text x={360} y={385} textAnchor="middle" fontSize={13.5} fontWeight={800} fill="#854d0e">
            🔑 画图看队形：每排一样多（整齐方阵）→ 用乘法 × ；每排不一样多（长短不齐）→ 用加法 + ！
          </text>
        </svg>

        {/* Controls below SVG */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 10 }}>
          {SCENES.map((s, idx) => (
            <button
              key={s.title}
              className={`${styles.controlBtn} ${sceneIdx === idx ? styles.controlBtnActive : ''}`}
              onClick={() => switchScene(idx)}
            >
              {s.btnLabel}
            </button>
          ))}
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 8 }}>
          <button
            className={`${styles.controlBtn} ${!quizMode ? styles.controlBtnActive : ''}`}
            onClick={() => toggleQuiz(false)}
          >
            双题对比模式
          </button>
          <button
            className={`${styles.controlBtn} ${quizMode ? styles.controlBtnActive : ''}`}
            onClick={() => toggleQuiz(true)}
          >
            隐藏算式自测
          </button>
          {quizMode && (
            <button
              className={`${styles.controlBtn} ${revealed ? styles.controlBtnActive : ''}`}
              onClick={() => setRevealed((v) => !v)}
            >
              {revealed ? '重新遮住算式' : '揭晓算式与答案'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
