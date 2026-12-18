'use client';
import React, { useState, useEffect, useCallback } from 'react';
import { Sparkles, Play, Pause, RotateCcw, CheckCircle2 } from 'lucide-react';
import styles from '@/styles/animations.module.css';

/* ───── helpers ───── */
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

function genBezierPath(t: number): string {
  const lx = lerp(100, 50, t);
  const rx = lerp(620, 670, t);
  const cy = lerp(140, 150, t);
  const amp = (1 - t) * 80;
  return `M ${lx} ${cy} C ${lerp(lx, rx, 0.2)} ${cy + amp} ${lerp(lx, rx, 0.4)} ${cy - amp} ${lerp(lx, rx, 0.5)} ${cy} C ${lerp(lx, rx, 0.6)} ${cy + amp * 0.8} ${lerp(lx, rx, 0.8)} ${cy - amp * 0.8} ${rx} ${cy}`;
}

/* ───── quiz data ───── */
const QUIZ_ITEMS = [
  { id: 0, label: '弯曲的线', isSegment: false },
  { id: 1, label: '只有一端有端点', isSegment: false },
  { id: 2, label: '直直的两个端点', isSegment: true },
  { id: 3, label: '斜着的直线段', isSegment: true },
];

export default function LineSegmentLab() {
  /* ── mode ── */
  const [mode, setMode] = useState<'A' | 'B'>('A');

  /* ── Mode A state ── */
  const [progress, setProgress] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [quizAnswers, setQuizAnswers] = useState<Record<number, boolean | undefined>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  /* ── Mode B state ── */
  const [lengthCm, setLengthCm] = useState(4);
  const [drawProgress, setDrawProgress] = useState(0);
  const [drawing, setDrawing] = useState(false);
  const [brokenRuler, setBrokenRuler] = useState(false);

  /* ── animation loops ── */
  useEffect(() => {
    if (!playing) return;
    let raf: number;
    const tick = () => {
      setProgress((p) => {
        if (p >= 1) { setPlaying(false); return 1; }
        return Math.min(1, p + 0.008);
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing]);

  useEffect(() => {
    if (!drawing) return;
    let raf: number;
    const tick = () => {
      setDrawProgress((p) => {
        if (p >= 1) { setDrawing(false); return 1; }
        return Math.min(1, p + 0.012);
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [drawing]);

  /* ── reset ── */
  const resetA = useCallback(() => { setProgress(0); setPlaying(false); setQuizAnswers({}); setQuizSubmitted(false); }, []);
  const resetB = useCallback(() => { setDrawProgress(0); setDrawing(false); }, []);

  /* ── quiz logic ── */
  const toggleQuiz = (id: number) => {
    if (quizSubmitted) return;
    setQuizAnswers((prev) => ({ ...prev, [id]: !prev[id] }));
  };
  const submitQuiz = () => setQuizSubmitted(true);
  const quizScore = QUIZ_ITEMS.filter((q) => quizAnswers[q.id] === q.isSegment).length;

  /* ── ruler helpers ── */
  const startCm = brokenRuler ? 2 : 0;
  const endCm = startCm + lengthCm;
  const rulerLeft = 80;
  const pxPerCm = 70;
  const rulerX = (cm: number) => rulerLeft + cm * pxPerCm;

  /* ── endpoint blink ── */
  const [blinkOn, setBlinkOn] = useState(true);
  useEffect(() => {
    if (mode !== 'A' || progress < 1) return;
    const iv = setInterval(() => setBlinkOn((b) => !b), 500);
    return () => clearInterval(iv);
  }, [mode, progress]);

  /* ═══════════ RENDER ═══════════ */
  return (
    <div className={styles.labContainer}>
      {/* ── toolbar ── */}
      <div className={styles.labToolbar}>
        <Sparkles size={20} color="#f59e0b" />
        <span style={{ fontWeight: 700, fontSize: 16 }}>认识线段 — 互动实验室</span>
        <button
          className={mode === 'A' ? styles.controlBtnActive : styles.controlBtn}
          onClick={() => { setMode('A'); resetA(); }}
        >
          模式 A · 拉直毛线变线段
        </button>
        <button
          className={mode === 'B' ? styles.controlBtnActive : styles.controlBtn}
          onClick={() => { setMode('B'); resetB(); }}
        >
          模式 B · 用尺画线段
        </button>
      </div>

      {/* ── canvas ── */}
      <div className={styles.canvasWrapper}>
        {mode === 'A' ? (
          /* ====== MODE A SVG ====== */
          <svg viewBox="0 0 720 420" style={{ width: '100%', maxWidth: 720, background: '#fefce8', borderRadius: 12 }}>
            {/* title */}
            <text x={360} y={32} textAnchor="middle" fontSize={20} fontWeight={700} fill="#b45309">
              拉直毛线变线段
            </text>

            {/* the yarn / line segment */}
            <path d={genBezierPath(progress)} fill="none" stroke="#e11d48" strokeWidth={4} strokeLinecap="round" />

            {/* left endpoint */}
            {progress >= 1 ? (
              <circle cx={50} cy={150} r={blinkOn ? 10 : 7} fill={blinkOn ? '#facc15' : '#e11d48'} stroke="#b45309" strokeWidth={2}>
                {blinkOn && <animate attributeName="r" values="7;11;7" dur="0.6s" repeatCount="indefinite" />}
              </circle>
            ) : (
              <circle cx={lerp(100, 50, progress)} cy={lerp(140, 150, progress)} r={6} fill="#e11d48" />
            )}

            {/* right endpoint */}
            {progress >= 1 ? (
              <circle cx={670} cy={150} r={blinkOn ? 10 : 7} fill={blinkOn ? '#facc15' : '#e11d48'} stroke="#b45309" strokeWidth={2}>
                {blinkOn && <animate attributeName="r" values="7;11;7" dur="0.6s" repeatCount="indefinite" />}
              </circle>
            ) : (
              <circle cx={lerp(620, 670, progress)} cy={lerp(140, 150, progress)} r={6} fill="#e11d48" />
            )}

            {/* endpoint labels when straight */}
            {progress >= 1 && (
              <>
                <text x={50} y={130} textAnchor="middle" fontSize={14} fontWeight={700} fill="#b45309">端点</text>
                <text x={670} y={130} textAnchor="middle" fontSize={14} fontWeight={700} fill="#b45309">端点</text>
              </>
            )}

            {/* checklist */}
            {progress >= 1 && (
              <g>
                {[
                  '直直的 ✓',
                  '两个端点 ✓',
                  '可测量长度 ✓',
                ].map((txt, i) => (
                  <g key={i}>
                    <rect x={80 + i * 190} y={190} width={175} height={32} rx={8} fill="#dcfce7" stroke="#16a34a" strokeWidth={1.5} />
                    <text x={80 + i * 190 + 87.5} y={211} textAnchor="middle" fontSize={15} fontWeight={700} fill="#15803d">
                      {txt}
                    </text>
                  </g>
                ))}
              </g>
            )}

            {/* ── quiz section ── */}
            <text x={360} y={295} textAnchor="middle" fontSize={17} fontWeight={700} fill="#7c3aed">
              火眼金睛辨线段 — 哪些是线段？（点击选中）
            </text>

            {QUIZ_ITEMS.map((item, i) => {
              const bx = 25 + i * 140;
              const by = 312;
              const selected = quizAnswers[item.id];
              const correct = quizSubmitted && selected === item.isSegment;
              const wrong = quizSubmitted && selected !== undefined && selected !== item.isSegment;

              return (
                <g key={item.id} onClick={() => toggleQuiz(item.id)} style={{ cursor: 'pointer' }}>
                  {/* card bg */}
                  <rect
                    x={bx} y={by} width={128} height={68} rx={10}
                    fill={correct ? '#dcfce7' : wrong ? '#fecaca' : selected ? '#ede9fe' : '#f3f4f6'}
                    stroke={correct ? '#16a34a' : wrong ? '#ef4444' : selected ? '#7c3aed' : '#d1d5db'}
                    strokeWidth={2}
                  />

                  {/* mini shape illustration */}
                  {item.id === 0 && (
                    <path d={`M ${bx + 20} ${by + 28} Q ${bx + 64} ${by + 10} ${bx + 108} ${by + 28}`} fill="none" stroke="#6b7280" strokeWidth={3} />
                  )}
                  {item.id === 1 && (
                    <>
                      <line x1={bx + 28} y1={by + 28} x2={bx + 100} y2={by + 28} stroke="#6b7280" strokeWidth={3} />
                      <circle cx={bx + 28} cy={by + 28} r={5} fill="#ef4444" />
                    </>
                  )}
                  {item.id === 2 && (
                    <>
                      <line x1={bx + 22} y1={by + 28} x2={bx + 106} y2={by + 28} stroke="#6b7280" strokeWidth={3} />
                      <circle cx={bx + 22} cy={by + 28} r={5} fill="#16a34a" />
                      <circle cx={bx + 106} cy={by + 28} r={5} fill="#16a34a" />
                    </>
                  )}
                  {item.id === 3 && (
                    <>
                      <line x1={bx + 24} y1={by + 40} x2={bx + 104} y2={by + 16} stroke="#6b7280" strokeWidth={3} />
                      <circle cx={bx + 24} cy={by + 40} r={5} fill="#16a34a" />
                      <circle cx={bx + 104} cy={by + 16} r={5} fill="#16a34a" />
                    </>
                  )}

                  {/* label */}
                  <text x={bx + 64} y={by + 58} textAnchor="middle" fontSize={12} fontWeight={600} fill="#374151">
                    {item.label}
                  </text>

                  {/* result icon */}
                  {quizSubmitted && (
                    <g>
                      {correct ? (
                        <CheckCircle2 x={bx + 106} y={by + 2} size={18} color="#16a34a" />
                      ) : wrong ? (
                        <text x={bx + 115} y={by + 16} textAnchor="middle" fontSize={16} fill="#ef4444">✗</text>
                      ) : null}
                    </g>
                  )}
                </g>
              );
            })}

            {/* quiz submit / score */}
            {!quizSubmitted ? (
              <g onClick={submitQuiz} style={{ cursor: 'pointer' }}>
                <rect x={592} y={328} width={104} height={36} rx={8} fill="#7c3aed" />
                <text x={644} y={351} textAnchor="middle" fontSize={14} fontWeight={700} fill="#fff">提交答案</text>
              </g>
            ) : (
              <text x={644} y={352} textAnchor="middle" fontSize={15} fontWeight={700} fill={quizScore === 4 ? '#16a34a' : '#ef4444'}>
                {quizScore}/4 {quizScore === 4 ? '🎉 全对！' : '加油！'}
              </text>
            )}

            {/* ── progress bar ── */}
            <g>
              <rect x={120} y={244} width={480} height={10} rx={5} fill="#e5e7eb" />
              <rect x={120} y={244} width={480 * progress} height={10} rx={5} fill="#f59e0b" />
              <circle cx={120 + 480 * progress} cy={249} r={12} fill="#fff" stroke="#f59e0b" strokeWidth={3} />
            </g>
          </svg>
        ) : (
          /* ====== MODE B SVG ====== */
          <svg viewBox="0 0 720 420" style={{ width: '100%', maxWidth: 720, background: '#eff6ff', borderRadius: 12 }}>
            <text x={360} y={32} textAnchor="middle" fontSize={20} fontWeight={700} fill="#1d4ed8">
              {brokenRuler ? '断尺画线段' : '用尺画线段'}
            </text>

            {/* ── ruler body ── */}
            <rect x={rulerLeft - 15} y={100} width={8 * pxPerCm + 30} height={60} rx={4} fill="#fbbf24" stroke="#b45309" strokeWidth={2} />
            {/* ruler ticks */}
            {Array.from({ length: 9 }, (_, i) => (
              <g key={i}>
                <line x1={rulerX(i)} y1={100} x2={rulerX(i)} y2={125} stroke="#78350f" strokeWidth={1.5} />
                <text x={rulerX(i)} y={145} textAnchor="middle" fontSize={13} fontWeight={600} fill="#78350f">
                  {i}
                </text>
              </g>
            ))}
            {/* half-cm ticks */}
            {Array.from({ length: 8 }, (_, i) => (
              <line key={`h${i}`} x1={rulerX(i + 0.5)} y1={100} x2={rulerX(i + 0.5)} y2={115} stroke="#a16207" strokeWidth={1} />
            ))}

            {/* ── drawn line segment ── */}
            {drawProgress > 0 && (
              <>
                <line
                  x1={rulerX(startCm)}
                  y1={200}
                  x2={lerp(rulerX(startCm), rulerX(endCm), drawProgress)}
                  y2={200}
                  stroke="#2563eb"
                  strokeWidth={4}
                  strokeLinecap="round"
                />
                {/* left endpoint */}
                <circle cx={rulerX(startCm)} cy={200} r={7} fill="#ef4444" stroke="#991b1b" strokeWidth={1.5} />
                <text x={rulerX(startCm)} y={185} textAnchor="middle" fontSize={13} fontWeight={700} fill="#991b1b">端点</text>

                {/* right endpoint (only when fully drawn) */}
                {drawProgress >= 1 && (
                  <>
                    <circle cx={rulerX(endCm)} cy={200} r={7} fill="#ef4444" stroke="#991b1b" strokeWidth={1.5} />
                    <text x={rulerX(endCm)} y={185} textAnchor="middle" fontSize={13} fontWeight={700} fill="#991b1b">端点</text>
                  </>
                )}

                {/* length label */}
                {drawProgress >= 1 && (
                  <g>
                    <rect x={(rulerX(startCm) + rulerX(endCm)) / 2 - 50} y={218} width={100} height={30} rx={6} fill="#dbeafe" stroke="#2563eb" strokeWidth={1.5} />
                    <text x={(rulerX(startCm) + rulerX(endCm)) / 2} y={238} textAnchor="middle" fontSize={15} fontWeight={700} fill="#1d4ed8">
                      {lengthCm} 厘米
                    </text>
                  </g>
                )}

                {/* ruler pointer animation */}
                {drawing && (
                  <polygon
                    points={`${lerp(rulerX(startCm), rulerX(endCm), drawProgress)},160 ${lerp(rulerX(startCm), rulerX(endCm), drawProgress) - 8},148 ${lerp(rulerX(startCm), rulerX(endCm), drawProgress) + 8},148`}
                    fill="#2563eb"
                  />
                )}
              </>
            )}

            {/* ── info panel ── */}
            <rect x={100} y={270} width={520} height={130} rx={12} fill="#fff" stroke="#93c5fd" strokeWidth={2} />
            <text x={360} y={298} textAnchor="middle" fontSize={16} fontWeight={700} fill="#1d4ed8">
              画线段小口诀
            </text>
            {[
              '① 对准尺子的 0 刻度（或某个整刻度）',
              `② 从起点画到 ${endCm} 厘米处，停笔！`,
              '③ 标出左右两个端点（小圆点）',
              '④ 线段是直直的，可以量出长度哦！',
            ].map((txt, i) => (
              <text key={i} x={130} y={322 + i * 24} fontSize={14} fill="#374151">
                {txt}
              </text>
            ))}

            {/* ── slider track for length ── */}
            <g>
              <rect x={160} y={410} width={400} height={8} rx={4} fill="#e5e7eb" />
              <rect x={160} y={410} width={((lengthCm - 2) / 4) * 400} height={8} rx={4} fill="#3b82f6" />
              <circle cx={160 + ((lengthCm - 2) / 4) * 400} cy={414} r={12} fill="#fff" stroke="#3b82f6" strokeWidth={3} style={{ cursor: 'pointer' }} />
            </g>
          </svg>
        )}

        {/* ── control buttons below canvas ── */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 10 }}>
          {mode === 'A' ? (
            <>
              <button
                className={playing ? styles.controlBtnActive : styles.controlBtn}
                onClick={() => setPlaying((p) => !p)}
              >
                {playing ? <><Pause size={16} /> 暂停</> : <><Play size={16} /> 播放拉直</>}
              </button>
              <button className={styles.controlBtn} onClick={resetA}>
                <RotateCcw size={16} /> 重置
              </button>
            </>
          ) : (
            <>
              <button
                className={drawing ? styles.controlBtnActive : styles.controlBtn}
                onClick={() => { if (drawProgress >= 1) setDrawProgress(0); setTimeout(() => setDrawing(true), drawProgress >= 1 ? 50 : 0); }}
              >
                <Play size={16} /> 画线段
              </button>
              <button className={styles.controlBtn} onClick={resetB}>
                <RotateCcw size={16} /> 重置
              </button>
              <button
                className={brokenRuler ? styles.controlBtnActive : styles.controlBtn}
                onClick={() => { setBrokenRuler((b) => !b); resetB(); }}
              >
                {brokenRuler ? '断尺画法 ✓' : '切换断尺画法'}
              </button>
            </>
          )}
        </div>

        {/* ── sliders (Mode B) ── */}
        {mode === 'B' && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center', marginTop: 8 }}>
            <label style={{ fontWeight: 600, color: '#1d4ed8' }}>
              线段长度：{lengthCm} cm
            </label>
            <input
              type="range"
              min={2}
              max={6}
              step={1}
              value={lengthCm}
              onChange={(e) => { setLengthCm(Number(e.target.value)); resetB(); }}
              style={{ width: 200, accentColor: '#3b82f6' }}
            />
          </div>
        )}

        {/* ── slider for Mode A (drag to straighten) ── */}
        {mode === 'A' && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center', marginTop: 8 }}>
            <label style={{ fontWeight: 600, color: '#b45309' }}>
              拉直进度：{Math.round(progress * 100)}%
            </label>
            <input
              type="range"
              min={0}
              max={100}
              step={1}
              value={progress * 100}
              onChange={(e) => { setProgress(Number(e.target.value) / 100); setPlaying(false); }}
              style={{ width: 260, accentColor: '#f59e0b' }}
            />
          </div>
        )}
      </div>
    </div>
  );
}