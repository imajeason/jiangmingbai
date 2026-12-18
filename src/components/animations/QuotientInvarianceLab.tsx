'use client';

import React, { useState, useEffect } from 'react';
import { Sparkles, Play, Pause, RotateCcw, ChevronRight, CheckCircle2, HelpCircle } from 'lucide-react';
import styles from '@/styles/animations.module.css';

type Mode = 'divisibility' | 'remainder';

interface MultiplierOption {
  label: string;
  factor: number;
}

const MULTIPLIER_OPTIONS: MultiplierOption[] = [
  { label: '×2', factor: 2 },
  { label: '×3', factor: 3 },
  { label: '×10', factor: 10 },
];

const REMAINDER_STEPS = ['观察原式', '划零简算', '发现陷阱', '纠正余数'];

export default function QuotientInvarianceLab() {
  const [mode, setMode] = useState<Mode>('divisibility');
  const [selectedFactor, setSelectedFactor] = useState<number>(1);
  const [remainderStep, setRemainderStep] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  // Mode 1: divisibility exploration
  const baseApples = 12;
  const basePlates = 4;
  const baseQuotient = 3;
  const newApples = baseApples * selectedFactor;
  const newPlates = basePlates * selectedFactor;

  // Mode 2: remainder trap
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isPlaying && mode === 'remainder') {
      if (remainderStep < 3) {
        timer = setTimeout(() => {
          setRemainderStep((prev) => prev + 1);
        }, 2000);
      } else {
        setIsPlaying(false);
      }
    }
    return () => clearTimeout(timer);
  }, [isPlaying, remainderStep, mode]);

  const handleNextRemainderStep = (): void => {
    setIsPlaying(false);
    setRemainderStep((prev) => (prev < 3 ? prev + 1 : 0));
  };

  const handleResetRemainder = (): void => {
    setIsPlaying(false);
    setRemainderStep(0);
  };

  const switchMode = (m: Mode): void => {
    setMode(m);
    setIsPlaying(false);
    setSelectedFactor(1);
    setRemainderStep(0);
  };

  // Render apple distribution for mode 1
  const renderAppleDistribution = (): React.ReactElement => {
    const maxPlatesToShow = Math.min(newPlates, 20);
    const plateWidth = Math.max(30, Math.min(60, 680 / maxPlatesToShow));
    const applesPerPlate = baseQuotient;

    return (
      <svg viewBox="0 0 720 340" width="100%" height="340" style={{ maxWidth: '720px' }}>
        <defs>
          <radialGradient id="qiAppleGrad" cx="35%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#fca5a5" />
            <stop offset="50%" stopColor="#ef4444" />
            <stop offset="100%" stopColor="#b91c1c" />
          </radialGradient>
        </defs>

        {/* Title */}
        <text x="360" y="28" textAnchor="middle" fontSize="22" fontWeight="900" fill="#0f172a" fontFamily="var(--font-mono)">
          {`${newApples} ÷ ${newPlates} = ${baseQuotient}`}
        </text>
        <text x="360" y="52" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1e40af">
          {selectedFactor > 1
            ? `${baseApples} ÷ ${basePlates} = ${baseQuotient}，同时 ×${selectedFactor}：苹果和盘子都翻倍，商不变！`
            : `基准算式：${baseApples} 颗苹果平均分给 ${basePlates} 个盘子，每盘 ${baseQuotient} 颗`}
        </text>

        {/* Plates */}
        <g transform="translate(20, 70)">
          {Array.from({ length: maxPlatesToShow }).map((_, plateIdx) => {
            const px = plateIdx * (plateWidth + 4);
            return (
              <g key={plateIdx}>
                {/* Plate base */}
                <ellipse
                  cx={px + plateWidth / 2}
                  cy={100}
                  rx={plateWidth / 2 - 2}
                  ry={12}
                  fill="#e2e8f0"
                  stroke="#94a3b8"
                  strokeWidth="1.5"
                />
                {/* Plate rim */}
                <ellipse
                  cx={px + plateWidth / 2}
                  cy={96}
                  rx={plateWidth / 2 - 2}
                  ry={10}
                  fill="#f8fafc"
                  stroke="#cbd5e1"
                  strokeWidth="1"
                />
                {/* Apples on plate */}
                {Array.from({ length: applesPerPlate }).map((_, appleIdx) => {
                  const ax = px + plateWidth / 2 - ((applesPerPlate - 1) * 10) / 2 + appleIdx * 10;
                  const ay = 80 - appleIdx * 2;
                  return (
                    <circle
                      key={appleIdx}
                      cx={ax}
                      cy={ay}
                      r="7"
                      fill="url(#qiAppleGrad)"
                    />
                  );
                })}
                {/* Plate number */}
                <text
                  x={px + plateWidth / 2}
                  y={125}
                  textAnchor="middle"
                  fontSize="9"
                  fontWeight="700"
                  fill="#64748b"
                >
                  {plateIdx + 1}
                </text>
              </g>
            );
          })}
        </g>

        {/* If more than 20 plates, show indicator */}
        {newPlates > 20 && (
          <text x="360" y="220" textAnchor="middle" fontSize="14" fontWeight="800" fill="#64748b">
            ...共 {newPlates} 个盘子，每盘都是 {baseQuotient} 颗苹果！
          </text>
        )}

        {/* Conclusion box */}
        <g transform="translate(120, 250)">
          <rect x="0" y="0" width="480" height="70" rx="10" fill="#ecfdf5" stroke="#22c55e" strokeWidth="2.5" />
          <text x="240" y="28" textAnchor="middle" fontSize="16" fontWeight="900" fill="#15803d" fontFamily="var(--font-mono)">
            {selectedFactor > 1
              ? `商不变规律：(${baseApples}×${selectedFactor}) ÷ (${basePlates}×${selectedFactor}) = ${baseQuotient}`
              : `${baseApples} ÷ ${basePlates} = ${baseQuotient}`}
          </text>
          <text x="240" y="52" textAnchor="middle" fontSize="13" fontWeight="700" fill="#166534">
            {selectedFactor > 1
              ? '被除数和除数同时乘以相同的数，商不变！'
              : '试试上面的按钮，看看同时扩大后商会变吗？'}
          </text>
        </g>

        {/* Star reward */}
        {selectedFactor > 1 && (
          <g transform="translate(650, 290)">
            <path
              d="M 0 -14 L 4 -4 L 15 -4 L 6 3 L 9 13 L 0 7 L -9 13 L -6 3 L -15 -4 L -4 -4 Z"
              fill="#f59e0b"
              stroke="#b45309"
              strokeWidth="1.5"
            />
          </g>
        )}
      </svg>
    );
  };

  // Render remainder trap for mode 2
  const renderRemainderTrap = (): React.ReactElement => {
    return (
      <svg viewBox="0 0 720 420" width="100%" height="420" style={{ maxWidth: '720px' }}>
        <defs>
          <radialGradient id="qiBoxBlue" cx="35%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#93c5fd" />
            <stop offset="50%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#1d4ed8" />
          </radialGradient>
          <radialGradient id="qiBoxOrange" cx="35%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#fde68a" />
            <stop offset="50%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#b45309" />
          </radialGradient>
        </defs>

        {/* Title */}
        <text x="360" y="28" textAnchor="middle" fontSize="24" fontWeight="900" fill="#0f172a" fontFamily="var(--font-mono)">
          840 ÷ 50 = ?
        </text>

        {/* Step 0: Original problem */}
        {remainderStep === 0 && (
          <g transform="translate(60, 50)">
            <rect x="0" y="0" width="600" height="340" rx="12" fill="#f8fafc" stroke="#3b82f6" strokeWidth="2" />
            <text x="300" y="35" textAnchor="middle" fontSize="16" fontWeight="800" fill="#1e40af">
              把 840 颗糖，每 50 颗装一盒，能装几盒？剩几颗？
            </text>

            {/* Show 840 as groups of 10 */}
            <g transform="translate(30, 60)">
              {Array.from({ length: 8 }).map((_, boxIdx) => {
                const bx = (boxIdx % 4) * 145;
                const by = Math.floor(boxIdx / 4) * 90;
                return (
                  <g key={boxIdx}>
                    <rect x={bx} y={by} width="120" height="70" rx="6" fill="#dbeafe" stroke="#3b82f6" strokeWidth="2" />
                    <text x={bx + 60} y={by + 30} textAnchor="middle" fontSize="11" fontWeight="700" fill="#1e40af">
                      {boxIdx === 0 ? '百位' : boxIdx === 1 ? '百位' : boxIdx < 4 ? `${boxIdx}00` : ''}
                    </text>
                    <text x={bx + 60} y={by + 52} textAnchor="middle" fontSize="18" fontWeight="900" fill="#1d4ed8" fontFamily="var(--font-mono)">
                      {boxIdx === 0 ? '8' : boxIdx === 1 ? '4' : boxIdx === 2 ? '0' : ''}
                    </text>
                  </g>
                );
              })}
            </g>

            <text x="300" y="270" textAnchor="middle" fontSize="14" fontWeight="700" fill="#64748b">
              840 = 8 个百 + 4 个十 + 0 个一
            </text>
            <text x="300" y="300" textAnchor="middle" fontSize="13" fontWeight="600" fill="#94a3b8">
              点击下方「下一步」看看划零简算的技巧！
            </text>
          </g>
        )}

        {/* Step 1: Cross out zeros */}
        {remainderStep === 1 && (
          <g transform="translate(60, 50)">
            <rect x="0" y="0" width="600" height="340" rx="12" fill="#fffbeb" stroke="#f59e0b" strokeWidth="2.5" />
            <text x="300" y="35" textAnchor="middle" fontSize="16" fontWeight="800" fill="#b45309">
              划零简算：末尾各划掉一个 0 → 变成 84 ÷ 5
            </text>

            {/* Show the crossing out animation */}
            <g transform="translate(100, 60)">
              <text x="200" y="30" textAnchor="middle" fontSize="36" fontWeight="900" fill="#0f172a" fontFamily="var(--font-mono)">
                840 ÷ 50
              </text>
              {/* Strikethrough on the zeros */}
              <line x1="295" y1="10" x2="310" y2="40" stroke="#ef4444" strokeWidth="4" strokeLinecap="round" />
              <line x1="370" y1="10" x2="385" y2="40" stroke="#ef4444" strokeWidth="4" strokeLinecap="round" />
            </g>

            {/* Arrow down */}
            <path d="M 300 120 L 300 150" stroke="#f59e0b" strokeWidth="3" markerEnd="url(#qiArrowDown)" fill="none" />
            <defs>
              <marker id="qiArrowDown" markerWidth="8" markerHeight="8" refX="4" refY="6" orient="auto">
                <path d="M 0 0 L 4 8 L 8 0 Z" fill="#f59e0b" />
              </marker>
            </defs>

            {/* Simplified version */}
            <g transform="translate(100, 160)">
              <text x="200" y="30" textAnchor="middle" fontSize="32" fontWeight="900" fill="#15803d" fontFamily="var(--font-mono)">
                84 ÷ 5 = 16 ...... 4
              </text>
            </g>

            {/* Explanation */}
            <rect x="50" y="220" width="500" height="90" rx="8" fill="#fef3c7" stroke="#f59e0b" strokeWidth="1.5" />
            <text x="300" y="248" textAnchor="middle" fontSize="13" fontWeight="800" fill="#92400e">
              划掉的 0 = 把「10 颗装一盒」变成了「1 颗装一盒」
            </text>
            <text x="300" y="272" textAnchor="middle" fontSize="13" fontWeight="700" fill="#92400e">
              商（盒数）不变 = 16 盒，但余数的单位变了！
            </text>
            <text x="300" y="296" textAnchor="middle" fontSize="14" fontWeight="900" fill="#dc2626">
              余数 4 是「4 盒」还是「4 颗」？？？ → 下一步揭晓！
            </text>
          </g>
        )}

        {/* Step 2: Discover the trap */}
        {remainderStep === 2 && (
          <g transform="translate(60, 50)">
            <rect x="0" y="0" width="600" height="340" rx="12" fill="#fef2f2" stroke="#ef4444" strokeWidth="2.5" />
            <text x="300" y="35" textAnchor="middle" fontSize="16" fontWeight="800" fill="#dc2626">
              ⚠️ 余数陷阱！划掉的 0 让余数单位变了！
            </text>

            {/* Visual: original remainder */}
            <g transform="translate(40, 55)">
              <text x="130" y="20" textAnchor="middle" fontSize="13" fontWeight="800" fill="#64748b">
                原式：840 ÷ 50
              </text>
              {/* Show 16 boxes of 50 */}
              {Array.from({ length: 4 }).map((_, i) => (
                <g key={i}>
                  <rect x={20 + i * 55} y={30} width="45" height="50" rx="4" fill="#dbeafe" stroke="#3b82f6" strokeWidth="1.5" />
                  <text x={42 + i * 55} y={60} textAnchor="middle" fontSize="9" fontWeight="700" fill="#1d4ed8">
                    50颗
                  </text>
                </g>
              ))}
              {/* Remaining */}
              <rect x="240" y="30" width="45" height="50" rx="4" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2" />
              <text x="262" y="55" textAnchor="middle" fontSize="8" fontWeight="700" fill="#b45309">
                剩40颗
              </text>
              <text x="130" y="100" textAnchor="middle" fontSize="12" fontWeight="800" fill="#15803d" fontFamily="var(--font-mono)">
                = 16 ...... 40 ✓
              </text>
            </g>

            {/* Visual: simplified remainder (wrong) */}
            <g transform="translate(340, 55)">
              <text x="130" y="20" textAnchor="middle" fontSize="13" fontWeight="800" fill="#64748b">
                简算：84 ÷ 5
              </text>
              {/* Show 4 boxes of 5 */}
              {Array.from({ length: 4 }).map((_, i) => (
                <g key={i}>
                  <rect x={20 + i * 55} y={30} width="45" height="50" rx="4" fill="#dbeafe" stroke="#3b82f6" strokeWidth="1.5" />
                  <text x={42 + i * 55} y={60} textAnchor="middle" fontSize="9" fontWeight="700" fill="#1d4ed8">
                    5颗
                  </text>
                </g>
              ))}
              {/* Remaining */}
              <rect x="240" y="30" width="45" height="50" rx="4" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2" />
              <text x="262" y="60" textAnchor="middle" fontSize="10" fontWeight="800" fill="#b45309">
                剩4
              </text>
              <text x="130" y="100" textAnchor="middle" fontSize="12" fontWeight="800" fill="#dc2626" fontFamily="var(--font-mono)">
                = 16 ...... 4 ✗ (余数缩小了10倍!)
              </text>
            </g>

            {/* Key insight */}
            <rect x="50" y="190" width="500" height="120" rx="8" fill="#ffffff" stroke="#ef4444" strokeWidth="2" />
            <text x="300" y="218" textAnchor="middle" fontSize="14" fontWeight="900" fill="#dc2626">
              关键发现：
            </text>
            <text x="300" y="245" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1e293b">
              划掉末尾的 0 = 被除数和除数同时 ÷10
            </text>
            <text x="300" y="270" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1e293b">
              商不变（16盒），但余数也缩小了 10 倍！
            </text>
            <text x="300" y="295" textAnchor="middle" fontSize="14" fontWeight="900" fill="#15803d">
              所以真正的余数 = 4 × 10 = 40 颗！
            </text>
          </g>
        )}

        {/* Step 3: Correct answer */}
        {remainderStep === 3 && (
          <g transform="translate(60, 50)">
            <rect x="0" y="0" width="600" height="340" rx="12" fill="#ecfdf5" stroke="#22c55e" strokeWidth="2.5" />
            <text x="300" y="35" textAnchor="middle" fontSize="16" fontWeight="800" fill="#15803d">
              ✅ 正确答案与口诀总结
            </text>

            {/* Wrong vs Right comparison */}
            <g transform="translate(40, 55)">
              {/* Wrong answer */}
              <rect x="0" y="0" width="250" height="80" rx="8" fill="#fef2f2" stroke="#ef4444" strokeWidth="2" />
              <text x="125" y="25" textAnchor="middle" fontSize="13" fontWeight="700" fill="#64748b">
                错解（直接用简算余数）：
              </text>
              <text x="125" y="55" textAnchor="middle" fontSize="20" fontWeight="900" fill="#dc2626" fontFamily="var(--font-mono)">
                840 ÷ 50 = 16 ...... 4 ❌
              </text>
            </g>

            <g transform="translate(320, 55)">
              {/* Correct answer */}
              <rect x="0" y="0" width="250" height="80" rx="8" fill="#ecfdf5" stroke="#22c55e" strokeWidth="2.5" />
              <text x="125" y="25" textAnchor="middle" fontSize="13" fontWeight="700" fill="#64748b">
                正解（余数 ×10）：
              </text>
              <text x="125" y="55" textAnchor="middle" fontSize="20" fontWeight="900" fill="#15803d" fontFamily="var(--font-mono)">
                840 ÷ 50 = 16 ...... 40 ✅
              </text>
            </g>

            {/* Formula summary */}
            <rect x="40" y="160" width="520" height="140" rx="10" fill="#ffffff" stroke="#22c55e" strokeWidth="2" />
            <text x="300" y="190" textAnchor="middle" fontSize="15" fontWeight="900" fill="#0f172a">
              📝 划零简算口诀：
            </text>
            <text x="300" y="220" textAnchor="middle" fontSize="14" fontWeight="700" fill="#1e40af">
              ① 末尾同时划掉相同个数的 0（= 同除 10）
            </text>
            <text x="300" y="248" textAnchor="middle" fontSize="14" fontWeight="700" fill="#1e40af">
              ② 算出商和余数后，商不变
            </text>
            <text x="300" y="276" textAnchor="middle" fontSize="14" fontWeight="900" fill="#dc2626">
              ③ 余数要「补回」划掉的 0（×10）才是真正余数！
            </text>

            {/* Star */}
            <g transform="translate(530, 300)">
              <path
                d="M 0 -14 L 4 -4 L 15 -4 L 6 3 L 9 13 L 0 7 L -9 13 L -6 3 L -15 -4 L -4 -4 Z"
                fill="#f59e0b"
                stroke="#b45309"
                strokeWidth="1.5"
              />
            </g>
          </g>
        )}
      </svg>
    );
  };

  return (
    <div className={styles.labContainer}>
      {/* Top toolbar */}
      <div className={styles.labToolbar}>
        <div className={styles.labTitle}>
          <Sparkles size={18} color="#2563eb" />
          <span>商不变规律实验室：同时扩大缩小与余数陷阱</span>
          <span className="badge badge-blue">四年级上册 · 商不变的规律</span>
        </div>
        <div className={styles.labControls}>
          <button
            className={`${styles.controlBtn} ${mode === 'divisibility' ? styles.controlBtnActive : ''}`}
            onClick={() => switchMode('divisibility')}
            style={{ fontSize: '0.8rem', padding: '6px 14px' }}
          >
            整除探索（商不变）
          </button>
          <button
            className={`${styles.controlBtn} ${mode === 'remainder' ? styles.controlBtnActive : ''}`}
            onClick={() => switchMode('remainder')}
            style={{ fontSize: '0.8rem', padding: '6px 14px' }}
          >
            划 0 简算余数陷阱！
          </button>
        </div>
      </div>

      {/* Core SVG canvas */}
      <div className={styles.canvasWrapper} style={{ minHeight: mode === 'remainder' ? '480px' : '400px', padding: '16px' }}>
        {mode === 'divisibility' ? renderAppleDistribution() : renderRemainderTrap()}
      </div>

      {/* Bottom controls */}
      <div className={styles.sliderPanel}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', width: '100%' }}>
          {mode === 'divisibility' ? (
            /* Mode 1 controls: multiplier buttons */
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '0.825rem', fontWeight: 600, color: '#64748b' }}>
                <HelpCircle size={13} style={{ verticalAlign: '-2px', marginRight: '4px' }} />
                选择同时扩大倍数：
              </span>
              <button
                className={`${styles.controlBtn} ${selectedFactor === 1 ? styles.controlBtnActive : ''}`}
                onClick={() => setSelectedFactor(1)}
                style={{ fontSize: '0.82rem', padding: '8px 16px' }}
              >
                基准 (×1)
              </button>
              {MULTIPLIER_OPTIONS.map((opt, idx) => (
                <button
                  key={idx}
                  className={`${styles.controlBtn} ${selectedFactor === opt.factor ? styles.controlBtnActive : ''}`}
                  onClick={() => setSelectedFactor(opt.factor)}
                  style={{ fontSize: '0.82rem', padding: '8px 16px' }}
                >
                  {opt.label}
                </button>
              ))}
              <span
                style={{
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  color: '#15803d',
                  background: '#ecfdf5',
                  padding: '4px 10px',
                  borderRadius: 'var(--radius-full)',
                  marginLeft: '8px',
                }}
              >
                <CheckCircle2 size={12} style={{ verticalAlign: '-2px', marginRight: '3px' }} />
                商永远是 {baseQuotient}！
              </span>
            </div>
          ) : (
            /* Mode 2 controls: step navigation */
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '12px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <button
                  className="btn btn-primary"
                  onClick={() => {
                    if (remainderStep >= 3) setRemainderStep(0);
                    setIsPlaying(!isPlaying);
                  }}
                  style={{ padding: '8px 16px', fontSize: '0.85rem' }}
                >
                  {isPlaying ? <Pause size={15} /> : <Play size={15} />}
                  <span>{isPlaying ? '暂停' : remainderStep === 0 ? '一键自动演示' : '继续演示'}</span>
                </button>

                <button
                  className="btn btn-secondary"
                  onClick={handleNextRemainderStep}
                  style={{ padding: '8px 16px', fontSize: '0.85rem' }}
                >
                  <span>下一步 ({remainderStep + 1} / 4)</span>
                  <ChevronRight size={14} />
                </button>

                <button
                  className="btn btn-secondary"
                  onClick={handleResetRemainder}
                  style={{ padding: '8px 12px', fontSize: '0.85rem' }}
                  title="重新开始"
                >
                  <RotateCcw size={14} />
                  <span>重置</span>
                </button>
              </div>

              {/* Step progress pills */}
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                {REMAINDER_STEPS.map((title, idx) => (
                  <span
                    key={idx}
                    style={{
                      fontSize: '0.72rem',
                      padding: '3px 8px',
                      borderRadius: 'var(--radius-full)',
                      background: remainderStep === idx ? 'var(--color-primary)' : '#f1f5f9',
                      color: remainderStep === idx ? '#ffffff' : '#64748b',
                      fontWeight: 600,
                    }}
                  >
                    {idx + 1}. {title}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Key insight banner */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              borderTop: '1px solid #f1f5f9',
              paddingTop: '10px',
            }}
          >
            <span
              style={{
                fontSize: '0.78rem',
                fontWeight: 700,
                color: '#b45309',
                background: '#fef3c7',
                padding: '4px 10px',
                borderRadius: 'var(--radius-full)',
              }}
            >
              {mode === 'divisibility'
                ? '核心规律：被除数和除数同时乘或除以相同的数（0除外），商不变！'
                : '注意陷阱：划零简算时，余数要补回划掉的 0！'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}