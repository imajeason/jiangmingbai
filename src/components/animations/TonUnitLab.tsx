'use client';
import React, { useState } from 'react';
import { Sparkles, RotateCcw, CheckCircle2 } from 'lucide-react';
import styles from '@/styles/animations.module.css';

interface CargoItem {
  name: string;
  weight: number;
  icon: string;
  addBtns: { label: string; count: number }[];
}

const CARGOES: CargoItem[] = [
  { name: '小学生', weight: 25, icon: '🧒', addBtns: [{ label: '+1名(25kg)', count: 1 }, { label: '+10名(250kg)', count: 10 }] },
  { name: '大米', weight: 50, icon: '🌾', addBtns: [{ label: '+1袋(50kg)', count: 1 }, { label: '+4袋(200kg)', count: 4 }] },
  { name: '奶牛', weight: 500, icon: '🐄', addBtns: [{ label: '+1头(500kg)', count: 1 }] },
  { name: '小轿车', weight: 1000, icon: '🚗', addBtns: [{ label: '+1辆(1000kg)', count: 1 }] },
];

export default function TonUnitLab() {
  const [cargo, setCargo] = useState<CargoItem | null>(CARGOES[0]);
  const [count, setCount] = useState(40);
  const total = cargo ? cargo.weight * count : 0;
  const isFull = total === 1000;
  const isOver = total > 1000;
  const pct = Math.min(total / 1000, 1) * 100;

  const add = (c: CargoItem, n: number) => {
    if (cargo?.name === c.name) setCount(p => p + n);
    else { setCargo(c); setCount(n); }
  };
  const fillOneTon = () => {
    const target = cargo ?? CARGOES[0];
    setCargo(target);
    setCount(Math.floor(1000 / target.weight));
  };
  const clear = () => { setCargo(null); setCount(0); };

  const barColor = isOver ? '#ef4444' : isFull ? '#22c55e' : '#3b82f6';
  const displayIcons = cargo && count > 0
    ? Array.from({ length: Math.min(count, 12) }, () => cargo.icon).join(' ') + (count > 12 ? ' …' : '')
    : '';

  return (
    <div className={styles.labContainer}>
      <div className={styles.labToolbar}>
        <Sparkles size={20} color="#f59e0b" />
        <span style={{ fontWeight: 700, fontSize: 16 }}>🚛 吨的认识 — 1吨 = 1000千克</span>
      </div>

      <div className={styles.canvasWrapper}>
        <svg viewBox="0 0 720 420" width="100%" style={{ background: '#f8fafc', borderRadius: 12 }}>
          {/* 标题 */}
          <text x="360" y="30" textAnchor="middle" fontSize="15" fontWeight="bold" fill="#334155">
            大卡车装货挑战 — 装满 1 吨 (1000 kg)！
          </text>

          {/* 桥梁 */}
          <rect x="60" y="38" width="600" height="6" rx="3" fill={isOver ? '#fca5a5' : '#94a3b8'} />
          <rect x="100" y="44" width="12" height="20" fill="#cbd5e1" />
          <rect x="608" y="44" width="12" height="20" fill="#cbd5e1" />

          {/* 卡车车头 */}
          <rect x="90" y="130" width="100" height="90" rx="10" fill="#3b82f6" />
          <rect x="100" y="145" width="50" height="35" rx="5" fill="#bfdbfe" />
          <circle cx="105" cy="155" r="6" fill="#fbbf24" />
          <rect x="90" y="220" width="100" height="18" rx="3" fill="#1e40af" />
          {/* 车厢 */}
          <rect x="195" y="95" width="370" height="145" rx="6" fill="#dbeafe" stroke="#3b82f6" strokeWidth="3" />
          <text x="380" y="118" textAnchor="middle" fontSize="13" fontWeight="bold" fill="#1e40af">
            载重上限：1 吨 (1000 kg)
          </text>

          {/* 进度条背景 */}
          <rect x="215" y="130" width="330" height="28" rx="6" fill="#e2e8f0" />
          {/* 进度条填充 */}
          {pct > 0 && (
            <rect x="215" y="130" width={330 * pct / 100} height="28" rx="6" fill={barColor}
              style={{ transition: 'width 0.4s ease' }} />
          )}
          {/* 进度文字 */}
          <text x="380" y="150" textAnchor="middle" fontSize="13" fontWeight="bold" fill={pct > 50 ? '#fff' : '#334155'}>
            {total} kg / 1000 kg
          </text>

          {/* 货物图标区 */}
          <text x="380" y="182" textAnchor="middle" fontSize="18">
            {displayIcons || '（车厢空空如也，快装货吧！）'}
          </text>
          {cargo && count > 0 && (
            <text x="380" y="205" textAnchor="middle" fontSize="12" fill="#475569">
              {cargo.name} × {count}，每件 {cargo.weight} kg
            </text>
          )}

          {/* 车轮 */}
          <circle cx="130" cy="260" r="22" fill="#334155" />
          <circle cx="130" cy="260" r="10" fill="#94a3b8" />
          <circle cx="260" cy="260" r="22" fill="#334155" />
          <circle cx="260" cy="260" r="10" fill="#94a3b8" />
          <circle cx="500" cy="260" r="22" fill="#334155" />
          <circle cx="500" cy="260" r="10" fill="#94a3b8" />

          {/* 状态徽章 */}
          {isFull && (
            <g>
              <rect x="180" y="290" width="360" height="36" rx="18" fill="#dcfce7" stroke="#22c55e" strokeWidth="2" />
              <text x="360" y="314" textAnchor="middle" fontSize="15" fontWeight="bold" fill="#16a34a">
                🎉 正好装满 1 吨 (1000kg)！太棒了！
              </text>
            </g>
          )}
          {isOver && (
            <g>
              <rect x="180" y="290" width="360" height="36" rx="18" fill="#fee2e2" stroke="#ef4444" strokeWidth="2" />
              <text x="360" y="314" textAnchor="middle" fontSize="15" fontWeight="bold" fill="#dc2626">
                ⚠️ 超载啦！桥梁限重 1 吨！当前 {total} kg
              </text>
            </g>
          )}

          {/* 单位进率桥 */}
          <rect x="80" y="345" width="560" height="55" rx="10" fill="#fefce8" stroke="#eab308" strokeWidth="1.5" />
          <text x="360" y="367" textAnchor="middle" fontSize="13" fontWeight="bold" fill="#854d0e">
            重量单位进率桥（相邻单位之间 × 1000）
          </text>
          <rect x="110" y="376" width="90" height="22" rx="6" fill="#fde68a" />
          <text x="155" y="392" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#713f12">克 (g)</text>
          <text x="240" y="392" textAnchor="middle" fontSize="11" fill="#92400e">—×1000→</text>
          <rect x="290" y="376" width="110" height="22" rx="6" fill="#fde68a" />
          <text x="345" y="392" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#713f12">千克 (kg)</text>
          <text x="445" y="392" textAnchor="middle" fontSize="11" fill="#92400e">—×1000→</text>
          <rect x="500" y="376" width="80" height="22" rx="6" fill="#fde68a" />
          <text x="540" y="392" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#713f12">吨 (t)</text>
        </svg>
      </div>

      {/* 控制按钮 */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, padding: '10px 0' }}>
        {CARGOES.map(c =>
          c.addBtns.map(btn => (
            <button key={c.name + btn.label} className={styles.controlBtn}
              onClick={() => add(c, btn.count)} disabled={isOver}>
              {c.icon} {btn.label}
            </button>
          ))
        )}
        <button className={`${styles.controlBtn} ${styles.controlBtnActive}`} onClick={fillOneTon}>
          <CheckCircle2 size={14} /> 一键凑满1吨
        </button>
        <button className={styles.controlBtn} onClick={clear}>
          <RotateCcw size={14} /> 清空车厢
        </button>
      </div>
    </div>
  );
}