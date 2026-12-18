'use client';
import React, { useState, useEffect } from 'react';
import { Sparkles, Play, RotateCcw, CheckCircle2 } from 'lucide-react';
import styles from '@/styles/animations.module.css';

interface PresetData {
  total: number;
  perUnit: number;
}

const PRESETS: PresetData[] = [
  { total: 22, perUnit: 4 },
  { total: 17, perUnit: 3 },
  { total: 25, perUnit: 6 },
  { total: 19, perUnit: 5 },
];

const BOAT_COLORS = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7', '#DDA0DD'];
const BREAD_COLORS = ['#F4A460', '#DEB887', '#D2B48C', '#E8C17A', '#CD853F', '#DAA520'];

function drawBoat(cx: number, cy: number, color: string, isDashed: boolean) {
  const dashAttr = isDashed ? ' strokeDasharray="6,3"' : '';
  return (
    <g>
      <path
        d={`M${cx - 28} ${cy + 4} Q${cx - 30} ${cy + 18} ${cx - 18} ${cy + 22} L${cx + 18} ${cy + 22} Q${cx + 30} ${cy + 18} ${cx + 28} ${cy + 4} Z`}
        fill={color}
        stroke="#654321"
        strokeWidth="1.5"
        strokeDasharray={isDashed ? '6,3' : undefined}
        opacity={isDashed ? 0.7 : 1}
      />
      <line x1={cx} y1={cy + 4} x2={cx} y2={cy - 18} stroke="#654321" strokeWidth="2" strokeDasharray={isDashed ? '4,2' : undefined} opacity={isDashed ? 0.7 : 1} />
      <path d={`M${cx} ${cy - 18} L${cx + 16} ${cy - 6} L${cx} ${cy - 2} Z`} fill="#FFF" stroke="#999" strokeWidth="0.8" opacity={isDashed ? 0.7 : 1} />
    </g>
  );
}

function drawKid(cx: number, cy: number, color: string) {
  return (
    <g>
      <circle cx={cx} cy={cy - 8} r="6" fill="#FFDAB9" stroke="#DEB887" strokeWidth="1" />
      <circle cx={cx - 2} cy={cy - 9} r="1" fill="#333" />
      <circle cx={cx + 2} cy={cy - 9} r="1" fill="#333" />
      <path d={`M${cx - 2} ${cy - 6} Q${cx} ${cy - 4} ${cx + 2} ${cy - 6}`} fill="none" stroke="#E74C3C" strokeWidth="0.8" />
      <rect x={cx - 5} y={cy - 1} width="10" height="12" rx="3" fill={color} />
      <line x1={cx - 5} y1={cy + 4} x2={cx - 9} y2={cy + 8} stroke="#FFDAB9" strokeWidth="2" strokeLinecap="round" />
      <line x1={cx + 5} y1={cy + 4} x2={cx + 9} y2={cy + 8} stroke="#FFDAB9" strokeWidth="2" strokeLinecap="round" />
      <line x1={cx - 3} y1={cy + 11} x2={cx - 3} y2={cy + 17} stroke="#4169E1" strokeWidth="2.5" strokeLinecap="round" />
      <line x1={cx + 3} y1={cy + 11} x2={cx + 3} y2={cy + 17} stroke="#4169E1" strokeWidth="2.5" strokeLinecap="round" />
    </g>
  );
}

function drawBread(cx: number, cy: number, color: string) {
  return (
    <g>
      <ellipse cx={cx} cy={cy + 4} rx="18" ry="10" fill={color} stroke="#8B6914" strokeWidth="1.2" />
      <path d={`M${cx - 16} ${cy - 2} Q${cx - 14} ${cy - 14} ${cx} ${cy - 15} Q${cx + 14} ${cy - 14} ${cx + 16} ${cy - 2}`} fill={color} stroke="#8B6914" strokeWidth="1.2" />
      <line x1={cx - 6} y1={cy - 10} x2={cx - 4} y2={cy - 3} stroke="#C49A2A" strokeWidth="1" opacity="0.6" />
      <line x1={cx + 2} y1={cy - 11} x2={cx + 4} y2={cy - 4} stroke="#C49A2A" strokeWidth="1" opacity="0.6" />
    </g>
  );
}

function drawCoin(cx: number, cy: number) {
  return (
    <g>
      <circle cx={cx} cy={cy} r="10" fill="#FFD700" stroke="#DAA520" strokeWidth="1.5" />
      <text x={cx} y={cy + 4} textAnchor="middle" fontSize="9" fontWeight="bold" fill="#8B6914">元</text>
    </g>
  );
}

export default function RemainderAppLab() {
  const [presetIndex, setPresetIndex] = useState(0);
  const [scene, setScene] = useState<'A' | 'B'>('A');
  const [animPhase, setAnimPhase] = useState(0);

  const preset = PRESETS[presetIndex];
  const { total, perUnit } = preset;
  const quotient = Math.floor(total / perUnit);
  const remainder = total % perUnit;

  useEffect(() => {
    setAnimPhase(0);
  }, [presetIndex, scene]);

  useEffect(() => {
    if (animPhase === 0) return;
    if (animPhase >= 3) return;
    const timer = setTimeout(() => setAnimPhase((p) => p + 1), 800);
    return () => clearTimeout(timer);
  }, [animPhase]);

  const handlePlayAnimation = () => {
    setAnimPhase(1);
  };

  const handleReset = () => {
    setAnimPhase(0);
  };

  const renderSceneA = () => {
    const boatWidth = 72;
    const startX = 50;
    const waterY = 200;
    const shoreY = 340;
    const kidsPerBoat = perUnit;
    const fullBoats = quotient;
    const needExtra = remainder > 0;

    return (
      <g>
        <rect x="15" y="15" width="690" height="390" rx="12" fill="#E8F4FD" stroke="#87CEEB" strokeWidth="2" />
        <text x="360" y="42" textAnchor="middle" fontSize="18" fontWeight="bold" fill="#2C3E50">
          {'🚣 租船问题（进一法：商 + 1）'}
        </text>
        <text x="360" y="68" textAnchor="middle" fontSize="14" fill="#555">
          {`${total} 个小朋友去划船，每条船坐 ${perUnit} 人，至少租几条船？`}
        </text>

        <rect x="15" y="300" width="690" height="105" rx="0" fill="#F5DEB3" />
        <path d="M15 300 Q180 285 360 300 Q540 315 705 300 L705 305 Q540 320 360 305 Q180 290 15 305 Z" fill="#DEB887" />

        <rect x="15" y="85" width="690" height="220" rx="0" fill="#87CEEB" opacity="0.3" />
        <path d={`M15 95 Q100 85 200 95 Q300 105 400 95 Q500 85 600 95 Q680 105 705 95`} fill="none" stroke="#4FC3F7" strokeWidth="2" opacity="0.5" />
        <path d={`M15 110 Q120 120 250 110 Q380 100 500 110 Q620 120 705 110`} fill="none" stroke="#4FC3F7" strokeWidth="1.5" opacity="0.3" />

        {Array.from({ length: fullBoats }).map((_, i) => {
          const bx = startX + i * boatWidth;
          const by = waterY;
          return (
            <g key={`boat-${i}`}>
              {drawBoat(bx + 30, by, BOAT_COLORS[i % BOAT_COLORS.length], false)}
              {Array.from({ length: Math.min(kidsPerBoat, 4) }).map((_, j) => (
                <g key={`kid-${i}-${j}`}>
                  <circle cx={bx + 16 + j * 10} cy={by - 2} r="4" fill="#FFDAB9" stroke="#DEB887" strokeWidth="0.5" />
                  <rect x={bx + 13 + j * 10} y={by + 3} width="6" height="7" rx="2" fill={['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4'][j % 4]} />
                </g>
              ))}
              <text x={bx + 30} y={by + 38} textAnchor="middle" fontSize="10" fill="#2C3E50" fontWeight="bold">
                {`${perUnit}人`}
              </text>
            </g>
          );
        })}

        {needExtra && (
          <g>
            <rect x={startX + fullBoats * boatWidth - 10} y={shoreY - 50} width={remainder * 28 + 20} height="70" rx="8" fill="#FFF3CD" stroke="#FFC107" strokeWidth="1.5" />
            <text x={startX + fullBoats * boatWidth + remainder * 14 - 10} y={shoreY - 35} textAnchor="middle" fontSize="11" fill="#856404" fontWeight="bold">
              {'岸上剩下'}
            </text>
            {Array.from({ length: remainder }).map((_, i) => (
              <g key={`shore-kid-${i}`}>
                <circle cx={startX + fullBoats * boatWidth + 5 + i * 28} cy={shoreY - 10} r="6" fill="#FFDAB9" stroke="#DEB887" strokeWidth="1" />
                <circle cx={startX + fullBoats * boatWidth + 3 + i * 28} cy={shoreY - 11} r="1.2" fill="#333" />
                <circle cx={startX + fullBoats * boatWidth + 7 + i * 28} cy={shoreY - 11} r="1.2" fill="#333" />
                <path d={`M${startX + fullBoats * boatWidth + 3 + i * 28} ${shoreY - 8} Q${startX + fullBoats * boatWidth + 5 + i * 28} ${shoreY - 6} ${startX + fullBoats * boatWidth + 7 + i * 28} ${shoreY - 8}`} fill="none" stroke="#E74C3C" strokeWidth="0.8" />
                <rect x={startX + fullBoats * boatWidth + i * 28} y={shoreY - 3} width="10" height="10" rx="3" fill={['#FF6B6B', '#4ECDC4'][i % 2]} />
              </g>
            ))}

            {animPhase >= 2 && (
              <g>
                {drawBoat(startX + fullBoats * boatWidth + remainder * 14 - 10 + 30, waterY + 60, '#FF9800', true)}
                <text x={startX + fullBoats * boatWidth + remainder * 14 + 20} y={waterY + 105} textAnchor="middle" fontSize="11" fill="#E65100" fontWeight="bold">
                  {'第' + (fullBoats + 1) + '条船'}
                </text>
                {animPhase >= 3 && Array.from({ length: remainder }).map((_, i) => (
                  <g key={`extra-kid-${i}`}>
                    <circle cx={startX + fullBoats * boatWidth + remainder * 14 + 10 + i * 20} cy={waterY + 58} r="4" fill="#FFDAB9" stroke="#DEB887" strokeWidth="0.5" />
                    <rect x={startX + fullBoats * boatWidth + remainder * 14 + 7 + i * 20} y={waterY + 63} width="6" height="7" rx="2" fill={['#FF6B6B', '#4ECDC4'][i % 2]} />
                  </g>
                ))}
              </g>
            )}

            {animPhase < 2 && (
              <text x={startX + fullBoats * boatWidth + remainder * 14 - 10} y={shoreY + 35} textAnchor="middle" fontSize="12" fill="#E74C3C" fontWeight="bold">
                {'这些人也要坐船！'}
              </text>
            )}
          </g>
        )}

        {animPhase >= 3 && (
          <g>
            <rect x="150" y="360" width="420" height="40" rx="8" fill="#D4EDDA" stroke="#28A745" strokeWidth="2" />
            <text x="360" y="385" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#155724">
              {`${quotient} + 1 = ${quotient + 1} 条船（进一法！）`}
            </text>
          </g>
        )}

        {animPhase === 0 && (
          <g>
            <rect x="200" y="365" width="320" height="30" rx="6" fill="#FFF" stroke="#87CEEB" strokeWidth="1.5" />
            <text x="360" y="385" textAnchor="middle" fontSize="13" fill="#2C3E50">
              {`${total} ÷ ${perUnit} = ${quotient} 余 ${remainder}`}
            </text>
          </g>
        )}
      </g>
    );
  };

  const renderSceneB = () => {
    const itemWidth = 60;
    const startX = 50;
    const rowY = 180;
    const fullItems = quotient;
    const hasRemainder = remainder > 0;

    return (
      <g>
        <rect x="15" y="15" width="690" height="390" rx="12" fill="#FFF8E1" stroke="#FFC107" strokeWidth="2" />
        <text x="360" y="42" textAnchor="middle" fontSize="18" fontWeight="bold" fill="#2C3E50">
          {'🍞 买面包问题（去尾法：舍去余数）'}
        </text>
        <text x="360" y="68" textAnchor="middle" fontSize="14" fill="#555">
          {`带 ${total} 元买面包，每个 ${perUnit} 元，最多能买几个？`}
        </text>

        <rect x="30" y="90" width="660" height="200" rx="10" fill="#FFFDE7" stroke="#FFE082" strokeWidth="1.5" />
        <text x="360" y="112" textAnchor="middle" fontSize="13" fill="#F57F17" fontWeight="bold">
          {'面包店货架'}
        </text>

        {Array.from({ length: Math.min(fullItems, 8) }).map((_, i) => {
          const ix = startX + i * itemWidth;
          return (
            <g key={`bread-${i}`}>
              {drawBread(ix + 25, rowY, BREAD_COLORS[i % BREAD_COLORS.length])}
              <rect x={ix + 10} y={rowY + 20} width="30" height="18" rx="4" fill="#FFF" stroke="#999" strokeWidth="1" />
              <text x={ix + 25} y={rowY + 33} textAnchor="middle" fontSize="11" fontWeight="bold" fill="#E74C3C">
                {`${perUnit}元`}
              </text>
            </g>
          );
        })}

        {fullItems > 8 && (
          <text x={startX + 8 * itemWidth + 20} y={rowY + 10} fontSize="14" fill="#666">
            {'...'}
          </text>
        )}

        {hasRemainder && (
          <g>
            <rect x="500" y="130" width="170" height="120" rx="8" fill="#FFEBEE" stroke="#EF9A9A" strokeWidth="1.5" />
            <text x="585" y="152" textAnchor="middle" fontSize="12" fill="#C62828" fontWeight="bold">
              {'剩下的钱'}
            </text>

            {Array.from({ length: Math.min(remainder, 5) }).map((_, i) => (
              <g key={`coin-${i}`}>
                <circle cx={540 + i * 28} cy={185} r="12" fill="#FFD700" stroke="#DAA520" strokeWidth="1.5" />
                <text x={540 + i * 28} y={189} textAnchor="middle" fontSize="10" fontWeight="bold" fill="#8B6914">
                  {'元'}
                </text>
              </g>
            ))}

            {animPhase >= 2 && (
              <g>
                <line x1="530" y1="210" x2="640" y2="230" stroke="#E74C3C" strokeWidth="3" />
                <line x1="640" y1="210" x2="530" y2="230" stroke="#E74C3C" strokeWidth="3" />
                <text x="585" y="248" textAnchor="middle" fontSize="12" fill="#C62828" fontWeight="bold">
                  {`${remainder}元 < ${perUnit}元，买不到！`}
                </text>
              </g>
            )}

            {animPhase < 2 && (
              <text x="585" y="230" textAnchor="middle" fontSize="11" fill="#E65100">
                {`${remainder}元不够买一个`}
              </text>
            )}
          </g>
        )}

        {!hasRemainder && (
          <g>
            <rect x="480" y="140" width="200" height="60" rx="8" fill="#E8F5E9" stroke="#4CAF50" strokeWidth="1.5" />
            <text x="580" y="165" textAnchor="middle" fontSize="13" fill="#2E7D32" fontWeight="bold">
              {'刚好花完，没有剩余！'}
            </text>
            <text x="580" y="185" textAnchor="middle" fontSize="12" fill="#388E3C">
              {`${total} ÷ ${perUnit} = ${quotient}`}
            </text>
          </g>
        )}

        <rect x="30" y="300" width="660" height="45" rx="8" fill="#FFF" stroke="#FFE082" strokeWidth="1.5" />
        <text x="360" y="328" textAnchor="middle" fontSize="15" fill="#2C3E50">
          {`${total} ÷ ${perUnit} = ${quotient} 余 ${remainder}`}
        </text>

        {animPhase >= 3 && (
          <g>
            <rect x="150" y="360" width="420" height="40" rx="8" fill="#D4EDDA" stroke="#28A745" strokeWidth="2" />
            <text x="360" y="385" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#155724">
              {`最多买 ${quotient} 个（去尾法：余下的钱不够，舍去！）`}
            </text>
          </g>
        )}

        {animPhase === 0 && (
          <g>
            <rect x="180" y="365" width="360" height="30" rx="6" fill="#FFFDE7" stroke="#FFC107" strokeWidth="1.5" />
            <text x="360" y="385" textAnchor="middle" fontSize="12" fill="#F57F17">
              {'想一想：剩下的钱够再买一个吗？'}
            </text>
          </g>
        )}
      </g>
    );
  };

  return (
    <div className={styles.labContainer}>
      <div className={styles.labToolbar}>
        <span style={{ fontSize: '16px', fontWeight: 'bold', color: '#2C3E50' }}>
          {'有余数除法的应用'}
        </span>
        <Sparkles size={18} color="#FFD700" />
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '12px', justifyContent: 'center' }}>
        {PRESETS.map((p, i) => (
          <button
            key={i}
            className={presetIndex === i ? styles.controlBtnActive : styles.controlBtn}
            onClick={() => setPresetIndex(i)}
            style={{ fontSize: '13px', padding: '6px 14px' }}
          >
            {`${p.total} ÷ ${p.perUnit}`}
          </button>
        ))}
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '12px', justifyContent: 'center' }}>
        <button
          className={scene === 'A' ? styles.controlBtnActive : styles.controlBtn}
          onClick={() => setScene('A')}
          style={{
            fontSize: '14px',
            padding: '8px 20px',
            background: scene === 'A' ? '#E3F2FD' : undefined,
            borderColor: scene === 'A' ? '#1976D2' : undefined,
          }}
        >
          {'🚣 场景A：租船（进一法）'}
        </button>
        <button
          className={scene === 'B' ? styles.controlBtnActive : styles.controlBtn}
          onClick={() => setScene('B')}
          style={{
            fontSize: '14px',
            padding: '8px 20px',
            background: scene === 'B' ? '#FFF8E1' : undefined,
            borderColor: scene === 'B' ? '#F57F17' : undefined,
          }}
        >
          {'🍞 场景B：买面包（去尾法）'}
        </button>
      </div>

      <div className={styles.canvasWrapper}>
        <svg viewBox="0 0 720 420" width="100%" style={{ maxHeight: '420px', display: 'block' }}>
          {scene === 'A' ? renderSceneA() : renderSceneB()}
        </svg>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '10px', justifyContent: 'center' }}>
        <button
          className={styles.controlBtn}
          onClick={handlePlayAnimation}
          disabled={animPhase >= 3}
          style={{ fontSize: '14px', padding: '8px 18px', opacity: animPhase >= 3 ? 0.5 : 1 }}
        >
          <Play size={16} style={{ marginRight: '4px', verticalAlign: 'middle' }} />
          {'播放动画'}
        </button>
        <button
          className={styles.controlBtn}
          onClick={handleReset}
          style={{ fontSize: '14px', padding: '8px 18px' }}
        >
          <RotateCcw size={16} style={{ marginRight: '4px', verticalAlign: 'middle' }} />
          {'重置'}
        </button>
      </div>

      <div style={{
        marginTop: '16px',
        padding: '12px 16px',
        background: '#F3E5F5',
        borderRadius: '8px',
        border: '1px solid #CE93D8',
        fontSize: '13px',
        color: '#4A148C',
        lineHeight: '1.6',
      }}>
        <div style={{ fontWeight: 'bold', marginBottom: '4px' }}>
          {'💡 知识点总结'}
        </div>
        <div>
          {scene === 'A'
            ? '进一法：租船、租车等问题中，余下的人/物也需要安排，所以商要加1！'
            : '去尾法：花钱购物等问题中，余下的钱不够买一个，直接舍去余数！'}
        </div>
      </div>

      {animPhase >= 3 && (
        <div style={{
          marginTop: '10px',
          padding: '10px 16px',
          background: '#E8F5E9',
          borderRadius: '8px',
          border: '1px solid #81C784',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
        }}>
          <CheckCircle2 size={20} color="#2E7D32" />
          <span style={{ fontSize: '14px', color: '#1B5E20', fontWeight: 'bold' }}>
            {scene === 'A'
              ? `${total} ÷ ${perUnit} = ${quotient} 余 ${remainder}，至少需要 ${quotient + 1} ${'条船'}！`
              : `${total} ÷ ${perUnit} = ${quotient} 余 ${remainder}，最多能买 ${quotient} ${'个面包'}！`}
          </span>
        </div>
      )}
    </div>
  );
}