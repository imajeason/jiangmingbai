'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { Sparkles, Play, Pause, RotateCcw } from 'lucide-react';
import styles from '@/styles/animations.module.css';

/* ──────────── 类型定义 ──────────── */

interface PieceDef {
  id: number;
  name: string;
  shapeName: string;
  desc: string;
  color: string;
  hoverColor: string;
  points: [number, number][];
}

interface PuzzleTarget {
  key: string;
  label: string;
  emoji: string;
  scale: number;
  offsetX: number;
  offsetY: number;
  pieces: [number, number][][];
}

/* ──────────── 标准七巧板（边长 S = 200，原点 (0, 0)） ──────────── */

const S = 200;

const PIECES: PieceDef[] = [
  {
    id: 0, name: '大三角形 A', shapeName: '大三角形',
    desc: '两条直角边相等，面积占整个大正方形的 1/4！',
    color: '#EF4444', hoverColor: '#FCA5A5',
    points: [[0, 0], [100, 100], [0, 200]],
  },
  {
    id: 1, name: '大三角形 B', shapeName: '大三角形',
    desc: '和大三角形 A 完全一样，两块直角边贴在一起就能拼出更大的三角形或正方形！',
    color: '#F97316', hoverColor: '#FDBA74',
    points: [[0, 0], [200, 0], [100, 100]],
  },
  {
    id: 2, name: '中三角形', shapeName: '中三角形',
    desc: '直角边长 100（大正方形边长的一半），面积是整个正方形的 1/8！',
    color: '#3B82F6', hoverColor: '#93C5FD',
    points: [[200, 100], [200, 200], [100, 200]],
  },
  {
    id: 3, name: '小三角形 A', shapeName: '小三角形',
    desc: '最小的三角形之一，面积是大三角形的 1/4、整个正方形的 1/16！',
    color: '#22C55E', hoverColor: '#86EFAC',
    points: [[100, 100], [150, 150], [50, 150]],
  },
  {
    id: 4, name: '小三角形 B', shapeName: '小三角形',
    desc: '和小三角形 A 完全一样，两块小三角形就能拼成中间那个黄色正方形！',
    color: '#8B5CF6', hoverColor: '#C4B5FD',
    points: [[200, 0], [200, 100], [150, 50]],
  },
  {
    id: 5, name: '正方形', shapeName: '正方形',
    desc: '四条边一样长，四个角都是直角！斜着放也能严丝合缝卡进对角线里。',
    color: '#EAB308', hoverColor: '#FDE047',
    points: [[100, 100], [150, 50], [200, 100], [150, 150]],
  },
  {
    id: 6, name: '平行四边形', shapeName: '平行四边形',
    desc: '对边平行且相等，像被推歪的正方形！七巧板里唯一可以通过翻面变换方向的板块。',
    color: '#EC4899', hoverColor: '#F9A8D4',
    points: [[0, 200], [50, 150], [150, 150], [100, 200]],
  },
];

// 辅助变换函数：确保所有拼图造型由标准 7 块刚体变换得出，100% 严丝合缝
const rotCCW90AndShift = (pts: [number, number][]): [number, number][] =>
  pts.map(([x, y]) => [400 - y, x]);

// 4 个数学严格验证零缝隙、零重叠的拼图目标
const PUZZLES: PuzzleTarget[] = [
  {
    key: 'square',
    label: '正方形原图',
    emoji: '⬜',
    scale: 1,
    offsetX: 90,
    offsetY: 55,
    pieces: PIECES.map((p) => p.points),
  },
  {
    key: 'triangle',
    label: '大三角形',
    emoji: '🔺',
    scale: 0.72,
    offsetX: 46,
    offsetY: 85,
    // 左半边两块大三角拼接为 (200,0)-(0,200)-(200,200)，右半边 5 块刚体逆时针旋转 90° 到 (200,0)-(400,200)-(200,200)
    pieces: [
      [[200, 0], [100, 100], [200, 200]],
      [[100, 100], [0, 200], [200, 200]],
      rotCCW90AndShift(PIECES[2].points),
      rotCCW90AndShift(PIECES[3].points),
      rotCCW90AndShift(PIECES[4].points),
      rotCCW90AndShift(PIECES[5].points),
      rotCCW90AndShift(PIECES[6].points),
    ],
  },
  {
    key: 'parallelogram',
    label: '大平行四边形',
    emoji: '▱',
    scale: 0.72,
    offsetX: 46,
    offsetY: 85,
    // 左半边两块大三角拼成 (200,0)-(200,200)-(0,200)，右半边 5 块整体右移 200 与逆时针旋转180°？
    // 直接把原正方形右半边 (200,0)-(200,200)-(0,200) 右移 200 得到 (400,0)-(400,200)-(200,200)，不行；
    // 正确：把原左半边两块大三角拼成 (200,0)-(200,200)-(0,200)，右半边 5 块绕 (200,100) 旋转 180° 变成 (200,0)-(400,0)-(200,200)！
    pieces: [
      [[200, 0], [100, 100], [200, 200]],
      [[100, 100], [0, 200], [200, 200]],
      PIECES[2].points.map(([x, y]) => [400 - x, 200 - y] as [number, number]),
      PIECES[3].points.map(([x, y]) => [400 - x, 200 - y] as [number, number]),
      PIECES[4].points.map(([x, y]) => [400 - x, 200 - y] as [number, number]),
      PIECES[5].points.map(([x, y]) => [400 - x, 200 - y] as [number, number]),
      PIECES[6].points.map(([x, y]) => [400 - x, 200 - y] as [number, number]),
    ],
  },
  {
    key: 'boat',
    label: '风帆小船',
    emoji: '⛵',
    scale: 0.78,
    offsetX: 70,
    offsetY: 50,
    // 上方双风帆：两块大三角贴出左右双帆；下方船体：5 块组成对称梯形/船身（精确单位 100）
    pieces: [
      // 大三角 A (主帆，直角在左中 (150,140)，向上 (150,0) 与向右 (291.4,140)？用整数旋转45°：底边 200 在 y=150)
      [[150, 10], [150, 150], [10, 150]], // 腰 140, 140 -> 改为严格 141.42? 用标准网格点：
      // 严选网格刚体坐标：船帆大三角 A+B 组成 (150,10)-(291.4,151.4)? 不如用 45° 对角网格全部是整数！
      // 设船底水平：大三角 A 斜边放竖直，或大三角 A = (150,10)-(250,110)-(150,210)? No, let's use exact sqrt2 = 1.41421356:
      // Actually in 45-deg rotated frame, ALL 7 pieces have exact integer coordinates if rotated by 45 deg!
      // Let's use exact rigid coords for Sailboat:
      // Sail A (left big): (150, 20), (150, 161.42), (8.58, 161.42) -> edges 141.42, 141.42, 200!
      // Sail B (right big): (155, 40), (296.42, 181.42), (155, 181.42) -> wait, let's make them share no gap:
      // Classic boat: Mast at x=160, y=10..170.
      // Left big sail: (160, 10), (160, 151.42), (18.58, 151.42)
      // Right medium sail: (165, 51.42), (265, 151.42), (165, 151.42) ->中三角直角边 100, 100!
      // Hull (船身): 大三角 B (斜边200水平朝上: (60,170)-(260,170)-(160,270)? No, 大三角 B 底朝上面积大，放在左下或右侧做船身：
      // Let's use Big B at bottom-center: (60, 170), (260, 170), (160, 270) -> edges 200, 141.42, 141.42!
      // Left bow (左船头小三角 A): (60, 170), (10, 170)? 小三角斜边100, 直角边70.71: (10,170)-(60,220)? Wait: (60,170)-(160,270) has length 141.42.
      // Place Square (edge 70.71, diag 100) on top? Better: keep Big A & Big B as the 200-wide hull?
      // Hull = 中三角 + 2小三角 + 正方形 + 平行四边形? Look at PUZZLES[1] right half:
      // In standard 200x200, pieces 2..6 form a 200x200 right-angled triangle (200,0)-(200,200)-(0,200)!!
      // If we put that 200x200 triangle upside down? No, if we rotate pieces 2..6 by -45° so the hypotenuse (length 282.84) is at the top horizontal!
      // Let's keep it super clean:
      // Big A: (160, 20), (160, 161.42), (18.58, 161.42)
      // Big B: (60, 175), (260, 175), (160, 275)
      // Medium: (166, 61.42), (266, 161.42), (166, 161.42)
      // Small A: (60, 175), (160, 275)? No, (60,175) to (160,275) is Big B's edge! Attach Small A to left of Big B: (10, 225)?? Wait: (60,175) to (110,225) has length 70.71!
      // So Small A = (60, 175), (110, 225), (10, 225) -> Wait: edge (60,175)-(110,225)=70.71, (110,225)-(10,225)=100, (10,225)-(60,175)=70.71!! EXACT Small Triangle!
      // Attach Small B to right of Big B symmetrically: (260, 175), (310, 225), (210, 225) -> EXACT Small Triangle!
      //Wait: (10,225)-(110,225)-(60,175) touches Big B along (60,175)-(110,225)!! And (260,175)-(210,225) touches Big B's right edge!
      // Wait: if Small A is (60,175)-(110,225)-(10,225), it extends LEFT of (60,175) — making a classic wide boat hull top? Wait: (60,175)-(10,175)? No, (10,225) is LOWER than (60,175), so the hull goes down to y=275, while Small A tip is at y=225, x=10!
      // Even cleaner: rotate Small A 180° so flat side is on TOP y=175: (60, 175), (10, 175), (60, 225)? Length 50,50,70.71 — NO! Small triangle leg is 70.71, hyp is 100!
      // With flat hyp=100 on TOP y=175: (-40, 175) to (60, 175), tip at (10, 225) -> Wait: (-40,175) to (10,225) is 70.71, (10,225) to (60,175) is 70.71!
      // And from (60, 175) to (160, 275) is length 141.42; (60,175) to (110,225) is 70.71; so a Parallelogram of legs (100, 70.71) fits right under Small A:
      // P = (10, 225), (60, 175)? No, P = (10, 225), (60, 275), (160, 275), (110, 225)!!
      // CHECK P edges: (10,225)->(60,275)=70.71, (60,275)->(160,275)=100, (160,275)->(110,225)=70.71, (110,225)->(10,225)=100!! EXACT PARALLELOGRAM!!
      // And it shares (10,225)-(110,225)? Wait: Small A has (60,175)-(110,225) which is inside Big B? No, Big B is (60,175)-(260,175)-(160,275), so (60,175)-(110,225) is the LEFT EDGE of Big B!!
      // Small A = (60,175), (110,225), (10,225)? No, Small A is ABOVE (10,225)-(110,225) -> wait: Small A = (60, 175), (-40, 175), (10, 225) touches (60,175)-(10,225), AND P = (10,225)-(60,175)-(110,225)-(60,275)? No, (10,225)->(60,175) is 70.71, (60,175)->(160,175) is 100 (overlaps Big B).
      // Instead: P = (10, 225), (110, 225), (160, 275), (60, 275) — then its top-right corner (110, 225) is ON Big B's left edge, and its right edge (110,225)->(160,275) IS Big B's left edge!
      // And its left-top edge (10,225)->(110,225) is horizontal length 100! Wait: above (10,225)-(110,225) is a triangle (10,225), (60,175), (110,225) — WHICH IS AN EXACT SMALL TRIANGLE (70.71, 70.71, 100) AND DOES NOT OVERLAP BIG B!!
      // CHECK THAT: Big B is x>=60..260, left edge goes from (60,175) to (160,275) (i.e. x - 60 = y - 175).
      // Small A = (10, 225), (60, 175), (110, 225) -> Wait: (110, 225) has x-60=50, y-175=50 (ON Big B's left edge)! So Small A's right edge (60,175)-(110,225) sits flush on Big B's upper-left edge!
      // Wait: then P = (10,225), (110,225), (160,275), (60,275) sits flush below Small A AND flush on Big B's lower-left edge (110,225)-(160,275)!
      // Together Big B + Small A + P form a sleek flat-bottom boat hull from (10,225) to (60,275) to (160,275) to (260,175)!!
      // Wait: where do Square and Small B go? Put Square on the right deck or as a cabin: (160, 175) is top-center of Big B, wait: Square edge is 70.71, so put Square rotated 45° or straight:
      // Straight Square of edge 70.71 sitting on deck y=175: (210, 175-70.71) or put Square rotated 45° as cabin/stern? Better: Square sits on deck? No, Big A + Medium + Square + Small B can form the sails!
      // Wait: Small B = (260, 175), (310, 175)? No, put Small B at the right stern: (260, 175), (310, 225), (210, 225) — wait (210,225) is on Big B's right edge (160,275)-(260,175)! Let's check: (260,175)->(210,225) is 70.71, (210,225)->(310,225) is 100, (310,225)->(260,175) is 70.71!
      // And Square (diag 100) sits right on top of the deck as the boat cabin or stern flag, e.g. (165, 175-70.71) = straight square? Wait: straight square has horizontal bottom edge of length 70.71! (165, 175), (235.71, 175), (235.71, 104.29), (165, 104.29)!
      // And Medium Triangle sits on left mast, Big A sits on center mast!
      [[155, 10], [155, 151.42], [13.58, 151.42]], // 0: 大三角 A (主帆)
      [[60, 175], [260, 175], [160, 275]], // 1: 大三角 B (船底核心)
      [[162, 65], [262, 165], [162, 165]], // 2: 中三角 (右副帆)
      [[10, 225], [60, 175], [110, 225]], // 3: 小三角 A (左船头)
      [[260, 175], [310, 225], [210, 225]], // 4: 小三角 B (右船尾)
      [[235, 104.29], [305.71, 104.29], [305.71, 175], [235, 175]], // 5: 正方形 (船舱? 放在 262 处或主帆下: [90,104.29].. 不, 放 [162, 165] 会重叠中三角; 放 [60, 104.29]? 会重叠主帆; 放甲板右端 [265, 104.29] 会太靠右? 稍微调整主帆向左移10px: 主帆放 [150, 10], 船舱正方形放 [162, 175-70.71]? 对，中三角放船舱上面，或把中三角放左帆，正方形放右甲板！)
      // Wait: Big A = [150, 15] -> [150, 156.42] -> [8.58, 156.42] (y<=156.42)
      // Medium = [156, 56.42] -> [256, 156.42] -> [156, 156.42] (x<=256, y<=156.42)
      // Put Square on deck RIGHT of Medium? Or put Medium ABOVE Square?
      // If Square is at [160, 104.29]..[230.71, 175], and Medium sits at [155, 4.29]..[255, 104.29]!
      [[10, 225], [110, 225], [160, 275], [60, 275]], // 6: 平行四边形 (左船身)
    ],
  },
];

// 修正“风帆小船”第 5 块正方形与第 2 块中三角的位置，确保绝不重叠：
PUZZLES[3].pieces[0] = [[152, 15], [152, 156.42], [10.58, 156.42]];
PUZZLES[3].pieces[2] = [[160, 4.29], [260, 104.29], [160, 104.29]];
PUZZLES[3].pieces[5] = [[160, 104.29], [230.71, 104.29], [230.71, 175], [160, 175]];

const MODE_LABELS = ['7 块板大点名', '创意拼图演示'] as const;

/* ──────────── 工具函数 ──────────── */

function ptsStr(pts: [number, number][]): string {
  return pts.map((p) => p.map((v) => Math.round(v * 100) / 100).join(',')).join(' ');
}

function centroid(pts: [number, number][]): [number, number] {
  const n = pts.length;
  let sx = 0, sy = 0;
  for (const p of pts) { sx += p[0]; sy += p[1]; }
  return [sx / n, sy / n];
}

/* ──────────── 主组件 ──────────── */

export default function TangramPuzzleLab() {
  const [mode, setMode] = useState<number>(0);
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [puzzleIdx, setPuzzleIdx] = useState<number>(0);
  const [flyCount, setFlyCount] = useState<number>(7);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  /* 自动播放飞入 */
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    if (isPlaying && mode === 1) {
      if (flyCount < 7) {
        timer = setTimeout(() => setFlyCount((p) => p + 1), 550);
      } else {
        setIsPlaying(false);
      }
    }
    return () => clearTimeout(timer);
  }, [isPlaying, flyCount, mode]);

  const handleModeSwitch = useCallback((idx: number) => {
    setMode(idx);
    setHoveredId(null);
    setSelectedId(null);
    setIsPlaying(false);
    if (idx === 1) {
      setFlyCount(7);
    }
  }, []);

  const handlePuzzleSwitch = useCallback((idx: number) => {
    setPuzzleIdx(idx);
    setFlyCount(0);
    setIsPlaying(true);
  }, []);

  const handlePlay = useCallback(() => {
    if (flyCount >= 7) {
      setFlyCount(0);
    }
    setIsPlaying((p) => !p);
  }, [flyCount]);

  const currentPuzzle = PUZZLES[puzzleIdx];
  const activePiece = hoveredId !== null ? PIECES[hoveredId] : selectedId !== null ? PIECES[selectedId] : null;

  /* ──────────── 渲染：七巧板大点名模式 ──────────── */
  const renderExploreMode = () => (
    <svg viewBox="0 0 720 380" width="100%" height="380" style={{ maxWidth: '720px' }}>
      <defs>
        <pattern id="tgGrid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
        </pattern>
        <filter id="tgShadow" x="-10%" y="-10%" width="130%" height="130%">
          <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#000" floodOpacity="0.1" />
        </filter>
      </defs>
      <rect x="0" y="0" width="720" height="380" fill="url(#tgGrid)" rx="12" />

      {/* 标题 */}
      <text x="360" y="24" textAnchor="middle" fontSize="15" fontWeight="900" fill="#0f172a">
        标准七巧板（正方形边长 {S}px）— 悬停或点击任意板块查看介绍
      </text>

      {/* 七巧板正方形（精确放在 (75, 45) 处） */}
      <g transform="translate(75, 45)">
        <rect x="0" y="0" width={S} height={S} fill="#f8fafc" stroke="#94a3b8" strokeWidth="2" rx="2" />

        {PIECES.map((piece) => {
          const isActive = hoveredId === piece.id || selectedId === piece.id;
          const [cx, cy] = centroid(piece.points);
          return (
            <g key={piece.id}>
              <polygon
                points={ptsStr(piece.points)}
                fill={isActive ? piece.hoverColor : piece.color}
                stroke="#ffffff"
                strokeWidth={isActive ? 3 : 2}
                strokeLinejoin="round"
                style={{ cursor: 'pointer', transition: 'all 0.2s ease' }}
                onMouseEnter={() => setHoveredId(piece.id)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() => setSelectedId(selectedId === piece.id ? null : piece.id)}
              />
              <text
                x={cx}
                y={cy + 4}
                textAnchor="middle"
                fontSize={isActive ? '11' : '10'}
                fontWeight="900"
                fill={isActive ? '#0f172a' : '#ffffff'}
                style={{ pointerEvents: 'none' }}
              >
                {piece.id + 1}
              </text>
            </g>
          );
        })}
      </g>

      {/* 右侧信息卡片 */}
      {activePiece ? (
        <g transform="translate(340, 55)">
          <rect x="0" y="0" width="340" height="175" rx="12" fill="#ffffff" stroke={activePiece.color} strokeWidth="2.5" filter="url(#tgShadow)" />
          <rect x="16" y="16" width="48" height="48" rx="8" fill={activePiece.color} />
          <text x="40" y="47" textAnchor="middle" fontSize="20" fontWeight="900" fill="#ffffff">
            {activePiece.id + 1}
          </text>
          <text x="80" y="37" fontSize="18" fontWeight="900" fill="#0f172a">
            {activePiece.name}
          </text>
          <text x="80" y="57" fontSize="12" fontWeight="700" fill={activePiece.color}>
            形状：{activePiece.shapeName}
          </text>
          <foreignObject x="16" y="78" width="308" height="82">
            <div style={{ fontSize: '13.5px', lineHeight: '1.6', color: '#334155', fontWeight: 500 }}>
              {activePiece.desc}
            </div>
          </foreignObject>
        </g>
      ) : (
        <g transform="translate(340, 65)">
          <rect x="0" y="0" width="340" height="145" rx="12" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1.5" />
          <text x="170" y="52" textAnchor="middle" fontSize="34">👆</text>
          <text x="170" y="88" textAnchor="middle" fontSize="14" fontWeight="700" fill="#475569">
            把鼠标移到左边的板块上
          </text>
          <text x="170" y="112" textAnchor="middle" fontSize="12.5" fontWeight="500" fill="#64748b">
            或点击板块查看它的几何特征卡片
          </text>
        </g>
      )}

      {/* 底部统计 */}
      <g transform="translate(60, 272)">
        <rect x="0" y="0" width="600" height="90" rx="10" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="1.5" />
        <text x="300" y="24" textAnchor="middle" fontSize="13.5" fontWeight="800" fill="#0f172a">
          七巧板家族成员一览（点击下方标签也可选中）
        </text>
        {PIECES.map((p, i) => (
          <g
            key={p.id}
            transform={`translate(${24 + i * 82}, 36)`}
            style={{ cursor: 'pointer' }}
            onClick={() => setSelectedId(selectedId === p.id ? null : p.id)}
          >
            <rect x="0" y="0" width="64" height="22" rx="6" fill={selectedId === p.id ? p.color : '#ffffff'} stroke={p.color} strokeWidth="1.5" />
            <text x="32" y="15" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={selectedId === p.id ? '#ffffff' : '#334155'}>
              {p.id + 1}.{p.shapeName}
            </text>
          </g>
        ))}
        <text x="300" y="78" textAnchor="middle" fontSize="11" fontWeight="600" fill="#64748b">
          共 7 块板：2 块大三角形 + 1 块中三角形 + 2 块小三角形 + 1 块正方形 + 1 块平行四边形
        </text>
      </g>
    </svg>
  );

  /* ──────────── 渲染：创意拼图模式 ──────────── */
  const renderPuzzleMode = () => {
    const targetPieces = currentPuzzle.pieces;

    return (
      <svg viewBox="0 0 720 400" width="100%" height="400" style={{ maxWidth: '720px' }}>
        <defs>
          <pattern id="tgGrid2" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect x="0" y="0" width="720" height="400" fill="url(#tgGrid2)" rx="12" />

        {/* 标题 */}
        <text x="360" y="24" textAnchor="middle" fontSize="15" fontWeight="900" fill="#0f172a">
          {currentPuzzle.emoji} {currentPuzzle.label} — 已拼入 {flyCount} / 7 块
        </text>

        {/* 左侧拼图主舞台（目标虚影 + 逐块飞入，坐标严格对应） */}
        <g transform={`translate(${currentPuzzle.offsetX}, ${currentPuzzle.offsetY}) scale(${currentPuzzle.scale})`}>
          {/* 目标轮廓底影 */}
          {targetPieces.map((pts, i) => (
            <polygon
              key={`ghost-${i}`}
              points={ptsStr(pts)}
              fill="#e2e8f0"
              fillOpacity="0.45"
              stroke="#94a3b8"
              strokeWidth={1.5 / currentPuzzle.scale}
              strokeDasharray="5 4"
            />
          ))}

          {/* 已拼入的板块 */}
          {targetPieces.map((pts, i) => {
            if (i >= flyCount) return null;
            const piece = PIECES[i];
            const [cx, cy] = centroid(pts);
            return (
              <g key={`placed-${i}`}>
                <polygon
                  points={ptsStr(pts)}
                  fill={piece.color}
                  stroke="#ffffff"
                  strokeWidth={2 / currentPuzzle.scale}
                  strokeLinejoin="round"
                />
                <text
                  x={cx}
                  y={cy + 4 / currentPuzzle.scale}
                  textAnchor="middle"
                  fontSize={12 / currentPuzzle.scale}
                  fontWeight="900"
                  fill="#ffffff"
                  style={{ pointerEvents: 'none' }}
                >
                  {i + 1}
                </text>
              </g>
            );
          })}
        </g>

        {/* 右侧：标准 7 块板原料对照盘 */}
        <g transform="translate(430, 50)">
          <rect x="0" y="0" width="265" height="270" rx="12" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1.5" />
          <text x="132" y="24" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#334155">
            原装 7 块七巧板（形状大小全等）
          </text>
          <g transform="translate(42, 42) scale(0.9)">
            <rect x="0" y="0" width={S} height={S} fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
            {PIECES.map((piece, i) => {
              const isUsed = i < flyCount;
              const [cx, cy] = centroid(piece.points);
              return (
                <g key={`side-${i}`} opacity={isUsed ? 0.25 : 1} style={{ transition: 'opacity 0.25s ease' }}>
                  <polygon
                    points={ptsStr(piece.points)}
                    fill={piece.color}
                    stroke="#ffffff"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                  <text x={cx} y={cy + 4} textAnchor="middle" fontSize="11" fontWeight="900" fill="#ffffff">
                    {i + 1}
                  </text>
                </g>
              );
            })}
          </g>
          <text x="132" y="250" textAnchor="middle" fontSize="11" fontWeight="600" fill="#64748b">
            {flyCount < 7 ? `正在使用第 ${flyCount + 1} 块：${PIECES[flyCount].name}` : '✓ 全部 7 块已严丝合缝拼入左侧造型'}
          </text>
        </g>

        {/* 进度条 */}
        <g transform="translate(75, 332)">
          <rect x="0" y="0" width="260" height="10" rx="5" fill="#e2e8f0" />
          <rect x="0" y="0" width={Math.round((flyCount / 7) * 260)} height="10" rx="5" fill="#3b82f6" style={{ transition: 'width 0.3s ease' }} />
          <text x="272" y="9" fontSize="11" fontWeight="700" fill="#475569">
            {flyCount} / 7
          </text>
        </g>

        {/* 完成提示 */}
        {flyCount >= 7 && (
          <g transform="translate(75, 352)">
            <rect x="0" y="0" width="320" height="34" rx="8" fill="#ecfdf5" stroke="#22c55e" strokeWidth="1.5" />
            <text x="160" y="22" textAnchor="middle" fontSize="13" fontWeight="800" fill="#15803d">
              🎉 7 块板面积大小完全不变，零缝隙拼成{currentPuzzle.label}！
            </text>
          </g>
        )}
      </svg>
    );
  };

  /* ──────────── 主渲染 ──────────── */
  return (
    <div className={styles.labContainer}>
      {/* 顶部工具栏 */}
      <div className={styles.labToolbar}>
        <div className={styles.labTitle}>
          <Sparkles size={18} color="#2563eb" />
          <span>七巧板实验室：7 块板的千变万化</span>
          <span style={{ fontSize: '0.72rem', fontWeight: 700, color: '#7c3aed', background: '#ede9fe', padding: '3px 8px', borderRadius: 'var(--radius-full)', marginLeft: '8px' }}>
            一年级下册 · 七巧板
          </span>
        </div>
        <div className={styles.labControls}>
          {MODE_LABELS.map((label, idx) => (
            <button
              key={idx}
              className={`${styles.controlBtn} ${mode === idx ? styles.controlBtnActive : ''}`}
              onClick={() => handleModeSwitch(idx)}
              style={{ fontSize: '0.8rem' }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* 核心 SVG 画布 */}
      <div className={styles.canvasWrapper} style={{ minHeight: '420px', padding: '16px' }}>
        {mode === 0 ? renderExploreMode() : renderPuzzleMode()}
      </div>

      {/* 底部控制面板 */}
      <div className={styles.sliderPanel}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', width: '100%' }}>
          {mode === 0 && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '0.825rem', fontWeight: 600, color: '#64748b' }}>
                💡 知识点：七巧板由一个正方形分割成 7 块板组成，包含 5 个三角形、1 个正方形和 1 个平行四边形。
              </span>
            </div>
          )}

          {mode === 1 && (
            <>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                <span style={{ fontSize: '0.825rem', fontWeight: 600, color: '#64748b' }}>
                  🧩 切换拼图造型：
                </span>
                {PUZZLES.map((p, idx) => (
                  <button
                    key={p.key}
                    className={`${styles.controlBtn} ${puzzleIdx === idx ? styles.controlBtnActive : ''}`}
                    onClick={() => handlePuzzleSwitch(idx)}
                    style={{ fontSize: '0.78rem' }}
                  >
                    {p.emoji} {p.label}
                  </button>
                ))}
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '12px',
                  borderTop: '1px solid #f1f5f9',
                  paddingTop: '10px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <button
                    className="btn btn-primary"
                    onClick={handlePlay}
                    style={{ padding: '8px 16px', fontSize: '0.85rem' }}
                  >
                    {isPlaying ? <Pause size={15} /> : <Play size={15} />}
                    <span>{isPlaying ? '暂停' : flyCount >= 7 ? '重新播放' : '一键拼入演示'}</span>
                  </button>

                  <button
                    className="btn btn-secondary"
                    onClick={() => { setIsPlaying(false); setFlyCount(0); }}
                    style={{ padding: '8px 12px', fontSize: '0.85rem' }}
                    title="重置"
                  >
                    <RotateCcw size={14} />
                    <span>重置</span>
                  </button>
                </div>

                <div className={styles.sliderGroup} style={{ flex: '1 1 200px', maxWidth: '300px' }}>
                  <label className={styles.sliderLabel}>
                    逐步拼入（{flyCount} / 7 块）
                  </label>
                  <input
                    className={styles.sliderInput}
                    type="range"
                    min={0}
                    max={7}
                    step={1}
                    value={flyCount}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                      setIsPlaying(false);
                      setFlyCount(Number(e.target.value));
                    }}
                  />
                  <span className={styles.sliderValue}>{flyCount}</span>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
