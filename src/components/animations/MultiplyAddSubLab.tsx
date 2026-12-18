'use client';
import React, { useState, useEffect } from 'react';
import { Sparkles, Play, Pause, RotateCcw, ChevronRight, CheckCircle2 } from 'lucide-react';
import styles from '@/styles/animations.module.css';

/* ──────────── 类型与常量 ──────────── */
interface Preset { name: string; emoji: string; n: number; m: number; r: number; }

const PRESETS: Preset[] = [
  { name: '桃子', emoji: '🍑', n: 3, m: 4, r: 2 },
  { name: '星星', emoji: '⭐', n: 4, m: 5, r: 3 },
  { name: '糖果', emoji: '🍬', n: 2, m: 6, r: 4 },
];

const CY = 36;
const CH = 164;

/* ──────────── 主组件 ──────────── */
export default function MultiplyAddSubLab() {
  const [n, setN] = useState(3);
  const [m, setM] = useState(4);
  const [r, setR] = useState(2);
  const [emoji, setEmoji] = useState('🍑');
  const [presetName, setPresetName] = useState('桃子');
  const [view, setView] = useState<'add' | 'sub'>('add');
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);

  /* 自动播放 */
  useEffect(() => {
    if (!playing) return;
    const mx = view === 'add' ? 2 : 3;
    if (step >= mx) { setPlaying(false); return; }
    const t = setTimeout(() => setStep(s => s + 1), 1600);
    return () => clearTimeout(t);
  }, [playing, step, view]);

  /* 切换视角时重置 */
  useEffect(() => { setStep(0); setPlaying(false); }, [view]);

  const applyPreset = (p: Preset) => {
    setN(p.n); setM(p.m); setR(p.r); setEmoji(p.emoji); setPresetName(p.name);
    setStep(0); setPlaying(false);
  };

  const onN = (v: number) => { setN(v); setStep(0); setPlaying(false); };
  const onM = (v: number) => { setM(v); if (r >= v) setR(v - 1); setStep(0); setPlaying(false); };
  const onR = (v: number) => { setR(v); setStep(0); setPlaying(false); };

  const maxStep = view === 'add' ? 2 : 3;
  const result = n * m + r;
  const deficit = m - r;

  /* ──────────── SVG 渲染 ──────────── */
  const renderSVG = () => {
    const groups: React.ReactNode[] = [];
    const totalGroups = n + 1;
    const boxGap = 12;
    const boxW = Math.min(148, (680 - (totalGroups - 1) * boxGap) / totalGroups);
    const startX = (720 - (totalGroups * boxW + (totalGroups - 1) * boxGap)) / 2;
    const cols = m <= 4 ? 2 : 3;
    const rows = Math.ceil(m / cols);

    for (let g = 0; g <= n; g++) {
      const isLast = g === n;
      const cnt = isLast ? r : m;
      const gx = startX + g * (boxW + boxGap);
      const showGhost = view === 'sub' && step >= 1 && isLast;
      const cellW = Math.min(34, (boxW - 16) / cols);
      const cellH = Math.min(38, 110 / Math.max(1, rows));
      const gridOriginX = gx + (boxW - (cols - 1) * cellW) / 2;
      const gridOriginY = CY + 36 + (100 - (rows - 1) * cellH) / 2;

      /* 组内物品 */
      for (let i = 0; i < cnt; i++) {
        const ix = gridOriginX + (i % cols) * cellW;
        const iy = gridOriginY + Math.floor(i / cols) * cellH;
        groups.push(
          <text key={`i${g}-${i}`} x={ix} y={iy} fontSize="24" textAnchor="middle" dominantBaseline="central">
            {emoji}
          </text>
        );
      }

      /* 乘减视角：幽灵物品（借来补齐） */
      if (showGhost) {
        for (let i = r; i < m; i++) {
          const ix = gridOriginX + (i % cols) * cellW;
          const iy = gridOriginY + Math.floor(i / cols) * cellH;
          groups.push(
            <g key={`gh${g}-${i}`} opacity={step >= 2 ? 0.35 : 0.6}>
              <text x={ix} y={iy} fontSize="24" textAnchor="middle" dominantBaseline="central">{emoji}</text>
              {step >= 2 && (
                <>
                  <line x1={ix - 10} y1={iy - 10} x2={ix + 10} y2={iy + 10} stroke="#ef4444" strokeWidth="2.5" />
                  <line x1={ix + 10} y1={iy - 10} x2={ix - 10} y2={iy + 10} stroke="#ef4444" strokeWidth="2.5" />
                </>
              )}
            </g>
          );
        }
      }

      /* 组标签 */
      groups.push(
        <text key={`lb${g}`} x={gx + boxW / 2} y={CY + CH - 10} fontSize="13" fontWeight="700" textAnchor="middle" fill="#64748b">
          {isLast ? `第${g + 1}组(${cnt})` : `第${g + 1}组(${m})`}
        </text>
      );

      /* ── 乘加视角框 ── */
      if (view === 'add') {
        if (!isLast && step >= 1) {
          groups.push(
            <rect key={`ba${g}`} x={gx} y={CY} width={boxW} height={CH} rx="8" fill="rgba(59,130,246,0.07)" stroke="#3b82f6" strokeWidth="2.5" strokeDasharray="8 4" />
          );
        }
        if (isLast && step >= 2) {
          groups.push(
            <rect key={`oa${g}`} x={gx} y={CY} width={boxW} height={CH} rx="8" fill="rgba(249,115,22,0.07)" stroke="#f97316" strokeWidth="2.5" strokeDasharray="8 4" />
          );
        }
      }

      /* ── 乘减视角框 ── */
      if (view === 'sub') {
        if (step >= 1) {
          const color = isLast ? '#a855f7' : '#3b82f6';
          groups.push(
            <rect key={`bs${g}`} x={gx} y={CY} width={boxW} height={CH} rx="8" fill={isLast ? 'rgba(168,85,247,0.07)' : 'rgba(59,130,246,0.07)'} stroke={color} strokeWidth="2.5" strokeDasharray="8 4" />
          );
        }
      }
    }

    /* ── 公式区域 ── */
    const formula = renderFormula();

    return (
      <svg viewBox="0 0 720 420" style={{ width: '100%', height: 'auto', display: 'block' }}>
        {/* 背景 */}
        <rect width="720" height="420" fill="#f8fafc" rx="12" />

        {/* 标题栏 */}
        <rect x="0" y="0" width="720" height="26" fill={view === 'add' ? '#3b82f6' : '#a855f7'} rx="12" />
        <rect x="0" y="14" width="720" height="12" fill={view === 'add' ? '#3b82f6' : '#a855f7'} />
        <text x="360" y="18" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="bold">
          {view === 'add' ? `思路一：乘加 — ${n}组×${m}个 + ${r}个` : `思路二：乘减 — 补齐${n + 1}组×${m}个 − ${deficit}个`}
        </text>

        {/* 物品与框 */}
        {groups}

        {/* 公式 */}
        {formula}
      </svg>
    );
  };

  const renderFormula = () => {
    const els: React.ReactNode[] = [];
    const bx = 20, by = 215, bw = 680, bh = 195;

    /* 公式背景 */
    els.push(
      <rect key="fbg" x={bx} y={by} width={bw} height={bh} rx="10" fill="#fff" stroke="#e2e8f0" strokeWidth="1.5" />
    );

    if (view === 'add') {
      /* ─ 乘加公式 ─ */
      els.push(
        <text key="ft" x={bx + bw / 2} y={by + 24} textAnchor="middle" fontSize="15" fontWeight="bold" fill="#334155">
          📝 乘加计算过程
        </text>
      );

      /* 第一步 */
      if (step >= 1) {
        els.push(
          <g key="s1">
            <rect x={bx + 20} y={by + 36} width={bw - 40} height={40} rx="6" fill="#eff6ff" />
            <text x={bx + 36} y={by + 62} fontSize="15" fill="#1e40af">
              第一步：先算前 {n} 组（每组 {m} 个）→
            </text>
            <text x={bx + bw - 180} y={by + 62} fontSize="17" fontWeight="bold" fill="#1d4ed8">
              {n} × {m} = {n * m}
            </text>
          </g>
        );
      }

      /* 第二步 */
      if (step >= 2) {
        els.push(
          <g key="s2">
            <rect x={bx + 20} y={by + 84} width={bw - 40} height={40} rx="6" fill="#fff7ed" />
            <text x={bx + 36} y={by + 110} fontSize="15" fill="#9a3412">
              第二步：再加上第 {n + 1} 组的 {r} 个 →
            </text>
            <text x={bx + bw - 180} y={by + 110} fontSize="17" fontWeight="bold" fill="#c2410c">
              {n * m} + {r} = {result}
            </text>
          </g>
        );
      }

      /* 综合算式 */
      if (step >= 2) {
        els.push(
          <g key="s3">
            <rect x={bx + 60} y={by + 134} width={bw - 120} height={48} rx="8" fill="#dbeafe" stroke="#3b82f6" strokeWidth="2" />
            <text x={bx + bw / 2} y={by + 155} textAnchor="middle" fontSize="14" fill="#1e40af">
              综合算式（乘加）：
            </text>
            <text x={bx + bw / 2} y={by + 174} textAnchor="middle" fontSize="20" fontWeight="bold" fill="#1d4ed8">
              {n} × {m} + {r} = {result}（个{presetName}）
            </text>
          </g>
        );
      }
    } else {
      /* ─ 乘减公式 ─ */
      els.push(
        <text key="ft" x={bx + bw / 2} y={by + 24} textAnchor="middle" fontSize="15" fontWeight="bold" fill="#334155">
          📝 乘减计算过程
        </text>
      );

      /* 第一步：补齐 */
      if (step >= 1) {
        els.push(
          <g key="s1">
            <rect x={bx + 20} y={by + 36} width={bw - 40} height={40} rx="6" fill="#faf5ff" />
            <text x={bx + 36} y={by + 55} fontSize="14" fill="#6b21a8">
              第一步：假设最后一组也有 {m} 个，需要借来 {deficit} 个补齐。
            </text>
            <text x={bx + 36} y={by + 70} fontSize="14" fill="#6b21a8">
              一共 {n + 1} 组，每组 {m} 个：
            </text>
            <text x={bx + bw - 195} y={by + 62} fontSize="17" fontWeight="bold" fill="#7c3aed">
              ({n + 1}) × {m} = {(n + 1) * m}
            </text>
          </g>
        );
      }

      /* 第二步：划掉借来的 */
      if (step >= 2) {
        els.push(
          <g key="s2">
            <rect x={bx + 20} y={by + 84} width={bw - 40} height={40} rx="6" fill="#fef2f2" />
            <text x={bx + 36} y={by + 110} fontSize="15" fill="#991b1b">
              第二步：划掉借来的 {deficit} 个（最后一组多出的）→
            </text>
            <text x={bx + bw - 200} y={by + 110} fontSize="17" fontWeight="bold" fill="#dc2626">
              {(n + 1) * m} − {deficit} = {result}
            </text>
          </g>
        );
      }

      /* 综合算式 */
      if (step >= 2) {
        els.push(
          <g key="s3">
            <rect x={bx + 60} y={by + 134} width={bw - 120} height={48} rx="8" fill="#f3e8ff" stroke="#a855f7" strokeWidth="2" />
            <text x={bx + bw / 2} y={by + 155} textAnchor="middle" fontSize="14" fill="#6b21a8">
              综合算式（乘减）：
            </text>
            <text x={bx + bw / 2} y={by + 174} textAnchor="middle" fontSize="20" fontWeight="bold" fill="#7c3aed">
              ({n + 1}) × {m} − {deficit} = {result}（个{presetName}）
            </text>
          </g>
        );
      }

      /* 验证 */
      if (step >= 3) {
        els.push(
          <g key="s4">
            <rect x={bx + 100} y={by + 186} width={bw - 200} height={0} rx="0" fill="none" />
          </g>
        );
      }
    }

    /* ── 验证提示（两种方法都完成后） ── */
    if (view === 'add' && step >= 2) {
      els.push(
        <g key="verify">
          <rect x={bx + 140} y={by + bh - 6} width={bw - 280} height={0} rx="0" fill="none" />
        </g>
      );
    }

    return els;
  };

  /* ──────────── 验证对比面板（乘减 step≥3 时显示） ──────────── */
  const renderVerifyPanel = () => {
    if (view !== 'sub' || step < 3) return null;
    return (
      <div style={{
        marginTop: 8, padding: '10px 16px', borderRadius: 10,
        background: '#ecfdf5', border: '2px solid #10b981',
        display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap'
      }}>
        <CheckCircle2 size={22} color="#10b981" />
        <span style={{ fontWeight: 700, color: '#065f46', fontSize: 15 }}>
          ✅ 验证成功！两种方法结果完全相等！
        </span>
        <span style={{ color: '#047857', fontSize: 14 }}>
          {'乘加：'}{n}{'×'}{m}{'+'}{r}{'='}{result}{'  |  '}
          {'乘减：('}{n + 1}{')×'}{m}{'−'}{deficit}{'='}{result}
        </span>
      </div>
    );
  };

  /* ──────────── 渲染 ──────────── */
  return (
    <div className={styles.labContainer}>
      {/* ═══ 工具栏 ═══ */}
      <div className={styles.labToolbar}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
          <Sparkles size={20} color="#f59e0b" />
          <span style={{ fontWeight: 800, fontSize: 17, color: '#1e293b' }}>乘加 · 乘减 互动实验室</span>
        </div>

        {/* 预设 */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 6 }}>
          {PRESETS.map((p, i) => (
            <button
              key={i}
              className={n === p.n && m === p.m && r === p.r ? `${styles.controlBtn} ${styles.controlBtnActive}` : styles.controlBtn}
              onClick={() => applyPreset(p)}
            >
              {p.emoji} {p.name}场景
            </button>
          ))}
        </div>

        {/* 自定义滑块 */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 6, alignItems: 'center' }}>
          <label style={{ fontSize: 13, color: '#475569', display: 'flex', alignItems: 'center', gap: 4 }}>
            完整组数：
            <input type="range" min={2} max={4} value={n} onChange={e => onN(+e.target.value)} style={{ width: 80 }} />
            <b>{n}</b>
          </label>
          <label style={{ fontSize: 13, color: '#475569', display: 'flex', alignItems: 'center', gap: 4 }}>
            每组个数：
            <input type="range" min={3} max={5} value={m} onChange={e => onM(+e.target.value)} style={{ width: 80 }} />
            <b>{m}</b>
          </label>
          <label style={{ fontSize: 13, color: '#475569', display: 'flex', alignItems: 'center', gap: 4 }}>
            最后一组：
            <input type="range" min={1} max={m - 1} value={r} onChange={e => onR(+e.target.value)} style={{ width: 80 }} />
            <b>{r}</b>
          </label>
        </div>

        {/* 视角切换 */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 6 }}>
          <button
            className={view === 'add' ? `${styles.controlBtn} ${styles.controlBtnActive}` : styles.controlBtn}
            onClick={() => setView('add')}
            style={view === 'add' ? { background: '#3b82f6', color: '#fff', borderColor: '#3b82f6' } : {}}
          >
            💡 思路一：乘加
          </button>
          <button
            className={view === 'sub' ? `${styles.controlBtn} ${styles.controlBtnActive}` : styles.controlBtn}
            onClick={() => setView('sub')}
            style={view === 'sub' ? { background: '#a855f7', color: '#fff', borderColor: '#a855f7' } : {}}
          >
            💡 思路二：乘减
          </button>
        </div>
      </div>

      {/* ═══ 画布 ═══ */}
      <div className={styles.canvasWrapper}>
        {renderSVG()}

        {/* 控制按钮 — 紧贴 SVG 下方 */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 8 }}>
          <button
            className={playing ? `${styles.controlBtn} ${styles.controlBtnActive}` : styles.controlBtn}
            onClick={() => { if (step >= maxStep) setStep(0); setPlaying(p => !p); }}
          >
            {playing ? <Pause size={16} /> : <Play size={16} />}
            {' '}{playing ? '暂停' : '播放动画'}
          </button>
          <button className={styles.controlBtn} onClick={() => setStep(s => Math.min(s + 1, maxStep))} disabled={step >= maxStep}>
            <ChevronRight size={16} /> 下一步
          </button>
          <button className={styles.controlBtn} onClick={() => { setStep(0); setPlaying(false); }}>
            <RotateCcw size={16} /> 重置
          </button>
        </div>

        {/* 步骤指示器 */}
        <div style={{ display: 'flex', gap: 6, marginTop: 8, alignItems: 'center' }}>
          {Array.from({ length: maxStep + 1 }, (_, i) => (
            <div key={i} style={{
              width: 28, height: 28, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 13, fontWeight: 700,
              background: i <= step ? (view === 'add' ? '#3b82f6' : '#a855f7') : '#e2e8f0',
              color: i <= step ? '#fff' : '#94a3b8',
            }}>
              {i}
            </div>
          ))}
          <span style={{ fontSize: 13, color: '#64748b', marginLeft: 4 }}>
            {step === 0 && '点击「播放动画」或「下一步」开始'}
            {step === 1 && view === 'add' && '👆 蓝色框 = 先算乘法部分'}
            {step === 1 && view === 'sub' && '👆 紫色虚影 = 借来补齐的部分'}
            {step === 2 && view === 'add' && '👆 橙色框 = 再加上剩余部分'}
            {step === 2 && view === 'sub' && '👆 红色叉号 = 划掉借来的部分'}
            {step >= 3 && '✅ 全部完成！'}
          </span>
        </div>

        {/* 验证面板 */}
        {renderVerifyPanel()}

        {/* 知识提示 */}
        <div style={{
          marginTop: 10, padding: '10px 14px', borderRadius: 8,
          background: '#fefce8', border: '1px solid #fde047', fontSize: 13, color: '#854d0e', lineHeight: 1.6
        }}>
          <b>📚 知识点：</b>
          {'乘加：先算几组相同数量的乘法，再加上剩余的数量。'}
          {'乘减：先把最后一组补齐凑成完整的，用乘法算出总数，再减去多算的部分。'}
          {'两种方法结果一定相等哦！'}
        </div>
      </div>
    </div>
  );
}