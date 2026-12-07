'use client';

import React from 'react';

export type StickExpression = 'happy' | 'curious' | 'proud' | 'shocked' | 'dizzy' | 'eureka';
export type StickFacing = 'right' | 'left' | 'front' | 'back';

export interface StickPose {
  /** 身体前倾角（度） */
  torsoLean: number;
  /** 头部微歪角（度） */
  headTilt: number;
  /** 上下弹跳/蹲坐位移（px，负值向上跳，正值坐下） */
  hipOffsetY: number;
  /** 左大臂角度（0=垂直向下，负值往前/上抬，正值往后/外展开） */
  leftUpperArm: number;
  leftForeArm: number;
  /** 右大臂角度 */
  rightUpperArm: number;
  rightForeArm: number;
  /** 左大腿角度（0=垂直向下） */
  leftThigh: number;
  leftCalf: number;
  /** 右大腿角度 */
  rightThigh: number;
  rightCalf: number;
}

export type StickActionPreset =
  | 'idle'
  | 'walk'
  | 'shade-eyes'
  | 'cross-arms'
  | 'salute'
  | 'point-left-proud'
  | 'dizzy-sit'
  | 'jump-yay'
  | 'magic-wand';

/** 工具函数：线性插值 */
export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

export function easeInOut(t: number): number {
  const x = clamp01(t);
  return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
}

/** 对两个姿态执行平滑骨骼插值 */
export function interpolatePose(a: StickPose, b: StickPose, t: number): StickPose {
  const k = easeInOut(t);
  return {
    torsoLean: lerp(a.torsoLean, b.torsoLean, k),
    headTilt: lerp(a.headTilt, b.headTilt, k),
    hipOffsetY: lerp(a.hipOffsetY, b.hipOffsetY, k),
    leftUpperArm: lerp(a.leftUpperArm, b.leftUpperArm, k),
    leftForeArm: lerp(a.leftForeArm, b.leftForeArm, k),
    rightUpperArm: lerp(a.rightUpperArm, b.rightUpperArm, k),
    rightForeArm: lerp(a.rightForeArm, b.rightForeArm, k),
    leftThigh: lerp(a.leftThigh, b.leftThigh, k),
    leftCalf: lerp(a.leftCalf, b.leftCalf, k),
    rightThigh: lerp(a.rightThigh, b.rightThigh, k),
    rightCalf: lerp(a.rightCalf, b.rightCalf, k),
  };
}

/** 根据动作预设 + 当前时间（秒）生成丝滑关键帧姿态 */
export function getPresetPose(preset: StickActionPreset, time: number): StickPose {
  switch (preset) {
    case 'walk': {
      const w = time * 6.5;
      const swing = Math.sin(w);
      const bounce = Math.abs(Math.cos(w)) * -3.5;
      return {
        torsoLean: 6,
        headTilt: Math.sin(w * 2) * 2.5,
        hipOffsetY: bounce,
        leftUpperArm: -swing * 36,
        leftForeArm: -22 - Math.max(0, swing) * 18,
        rightUpperArm: swing * 36,
        rightForeArm: -22 - Math.max(0, -swing) * 18,
        leftThigh: swing * 32,
        leftCalf: Math.max(0, -swing) * 26 + 6,
        rightThigh: -swing * 32,
        rightCalf: Math.max(0, swing) * 26 + 6,
      };
    }

    case 'shade-eyes':
      // 右手搭在额头眺望远方
      return {
        torsoLean: 5,
        headTilt: -8,
        hipOffsetY: Math.sin(time * 2) * 1.2,
        leftUpperArm: 18,
        leftForeArm: 12,
        rightUpperArm: -128,
        rightForeArm: -102,
        leftThigh: -8,
        leftCalf: 8,
        rightThigh: 10,
        rightCalf: 0,
      };

    case 'cross-arms':
      // 张开双臂展示东/西/北/南十字方位
      return {
        torsoLean: 0,
        headTilt: Math.sin(time * 2.2) * 3,
        hipOffsetY: Math.sin(time * 3) * 1.5,
        leftUpperArm: 84,
        leftForeArm: 6,
        rightUpperArm: -84,
        rightForeArm: -6,
        leftThigh: 12,
        leftCalf: -4,
        rightThigh: -12,
        rightCalf: 4,
      };

    case 'salute':
      // 体育课立正敬礼
      return {
        torsoLean: -2,
        headTilt: 0,
        hipOffsetY: 0,
        leftUpperArm: 10,
        leftForeArm: 4,
        rightUpperArm: -122,
        rightForeArm: -115,
        leftThigh: 5,
        leftCalf: 0,
        rightThigh: -5,
        rightCalf: 0,
      };

    case 'point-left-proud':
      // 面向前方，自信伸出左手指向屏幕右侧（实际是东边！）
      return {
        torsoLean: -3,
        headTilt: -6,
        hipOffsetY: Math.sin(time * 4) * 1.5,
        leftUpperArm: 88,
        leftForeArm: 5,
        rightUpperArm: -28,
        rightForeArm: -55, // 右手拿着小纸条
        leftThigh: 10,
        leftCalf: 0,
        rightThigh: -10,
        rightCalf: 0,
      };

    case 'dizzy-sit': {
      // 晕头转向摔屁股墩坐在地上摆手
      const wobble = Math.sin(time * 7) * 6;
      return {
        torsoLean: -10 + wobble * 0.5,
        headTilt: wobble,
        hipOffsetY: 28,
        leftUpperArm: 48 + Math.sin(time * 6) * 18,
        leftForeArm: 40,
        rightUpperArm: -48 - Math.sin(time * 6) * 18,
        rightForeArm: -40,
        leftThigh: 68,
        leftCalf: -36,
        rightThigh: -68,
        rightCalf: 36,
      };
    }

    case 'jump-yay': {
      const hop = Math.abs(Math.sin(time * 5.2)) * -18;
      return {
        torsoLean: 0,
        headTilt: Math.sin(time * 5.2) * 5,
        hipOffsetY: hop,
        leftUpperArm: 138 + Math.sin(time * 8) * 12,
        leftForeArm: 12,
        rightUpperArm: -138 - Math.sin(time * 8) * 12,
        rightForeArm: -12,
        leftThigh: 18,
        leftCalf: -15,
        rightThigh: -18,
        rightCalf: 15,
      };
    }

    case 'magic-wand': {
      const wave = Math.sin(time * 5) * 18;
      return {
        torsoLean: 4,
        headTilt: -4,
        hipOffsetY: Math.sin(time * 3) * 2,
        leftUpperArm: 32,
        leftForeArm: 18,
        rightUpperArm: -105 + wave,
        rightForeArm: -25 + wave * 0.6,
        leftThigh: 10,
        leftCalf: 0,
        rightThigh: -10,
        rightCalf: 0,
      };
    }

    case 'idle':
    default:
      return {
        torsoLean: 0,
        headTilt: Math.sin(time * 1.8) * 2,
        hipOffsetY: Math.sin(time * 2.5) * 1.2,
        leftUpperArm: 16 + Math.sin(time * 2) * 3,
        leftForeArm: 10,
        rightUpperArm: -16 - Math.sin(time * 2) * 3,
        rightForeArm: -10,
        leftThigh: 8,
        leftCalf: 0,
        rightThigh: -8,
        rightCalf: 0,
      };
  }
}

export interface StickFigureActorProps {
  x: number;
  y: number;
  scale?: number;
  facing?: StickFacing;
  pose: StickPose;
  expression?: StickExpression;
  time?: number;
  /** 绘本道具 */
  showBackpack?: boolean;
  showPaperNote?: boolean;
  showBulb?: boolean;
  showQuestionMarks?: boolean;
  showMagicWand?: boolean;
  /** 左右手环标签 */
  leftWristTag?: string;
  rightWristTag?: string;
  /** 头顶气泡文字 */
  bubbleText?: string;
  bubbleTone?: 'normal' | 'warn' | 'eureka';
}

export default function StickFigureActor({
  x,
  y,
  scale = 1,
  facing = 'right',
  pose,
  expression = 'happy',
  time = 0,
  showBackpack = true,
  showPaperNote = false,
  showBulb = false,
  showQuestionMarks = false,
  showMagicWand = false,
  leftWristTag,
  rightWristTag,
  bubbleText,
  bubbleTone = 'normal',
}: StickFigureActorProps) {
  const ink = '#1e293b';
  const limbWidth = 5;
  const flipX = facing === 'left' ? -1 : 1;
  const isSide = facing === 'left' || facing === 'right';
  const isBack = facing === 'back';

  // 角色核心关节坐标（锚点 (0,0) 为脚底中心）
  const hipX = 0;
  const hipY = -44 + pose.hipOffsetY;
  const torsoLen = 33;
  const upperArmLen = 17;
  const foreArmLen = 15;
  const thighLen = 22;
  const calfLen = 22;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale * flipX}, ${scale})`}>
      {/* 地面柔和绘本阴影 */}
      <ellipse
        cx="0"
        cy="2"
        rx={pose.hipOffsetY < -5 ? 16 : 23}
        ry="6"
        fill="#475569"
        fillOpacity="0.18"
      />

      {/* ===================== 腿部与圆头小鞋子 ===================== */}
      {/* 左腿 */}
      <g transform={`translate(${hipX + (isSide ? -2 : -7)}, ${hipY}) rotate(${pose.leftThigh})`}>
        <line x1="0" y1="0" x2="0" y2={thighLen} stroke={ink} strokeWidth={limbWidth} strokeLinecap="round" />
        <g transform={`translate(0, ${thighLen}) rotate(${pose.leftCalf})`}>
          <line x1="0" y1="0" x2="0" y2={calfLen} stroke={ink} strokeWidth={limbWidth} strokeLinecap="round" />
          {/* 绘本风彩色运动鞋 */}
          <ellipse
            cx={isSide ? 4 : -2}
            cy={calfLen}
            rx="7"
            ry="4.2"
            fill="#2563eb"
            stroke={ink}
            strokeWidth="2"
          />
        </g>
      </g>

      {/* 右腿 */}
      <g transform={`translate(${hipX + (isSide ? 2 : 7)}, ${hipY}) rotate(${pose.rightThigh})`}>
        <line x1="0" y1="0" x2="0" y2={thighLen} stroke={ink} strokeWidth={limbWidth} strokeLinecap="round" />
        <g transform={`translate(0, ${thighLen}) rotate(${pose.rightCalf})`}>
          <line x1="0" y1="0" x2="0" y2={calfLen} stroke={ink} strokeWidth={limbWidth} strokeLinecap="round" />
          <ellipse
            cx={isSide ? 4 : 2}
            cy={calfLen}
            rx="7"
            ry="4.2"
            fill="#ef4444"
            stroke={ink}
            strokeWidth="2"
          />
        </g>
      </g>

      {/* ===================== 上半身与头部关节组 ===================== */}
      <g transform={`translate(${hipX}, ${hipY}) rotate(${pose.torsoLean})`}>
        {/* 侧身小书包（在躯干后方） */}
        {showBackpack && (isSide || isBack) && (
          <g transform={isBack ? 'translate(-12, -31)' : 'translate(-17, -30)'}>
            <rect
              x="0"
              y="0"
              width={isBack ? 24 : 15}
              height="24"
              rx="6"
              fill="#fb923c"
              stroke={ink}
              strokeWidth="2.4"
            />
            <rect x="2" y="10" width={isBack ? 20 : 11} height="9" rx="3" fill="#fed7aa" stroke={ink} strokeWidth="1.5" />
          </g>
        )}

        {/* 左手臂（带蓝色“左手”手环） */}
        <g transform={`translate(${isSide ? -2 : -7}, ${-torsoLen + 4}) rotate(${pose.leftUpperArm})`}>
          <line x1="0" y1="0" x2="0" y2={upperArmLen} stroke={ink} strokeWidth={limbWidth - 0.5} strokeLinecap="round" />
          <g transform={`translate(0, ${upperArmLen}) rotate(${pose.leftForeArm})`}>
            <line x1="0" y1="0" x2="0" y2={foreArmLen} stroke={ink} strokeWidth={limbWidth - 0.5} strokeLinecap="round" />
            {/* 蓝色手环 */}
            <circle cx="0" cy={foreArmLen - 3} r="4" fill="#3b82f6" stroke="#ffffff" strokeWidth="1.2" />
            {/* 圆润小手 */}
            <circle cx="0" cy={foreArmLen + 2} r="4.2" fill="#fde68a" stroke={ink} strokeWidth="1.8" />
            {/* 左手标签（反向矫正文字不镜像） */}
            {leftWristTag && (
              <g transform={`translate(0, ${foreArmLen + 14}) scale(${flipX}, 1)`}>
                <rect x="-24" y="-9" width="48" height="18" rx="6" fill="#2563eb" stroke="#ffffff" strokeWidth="1.4" />
                <text x="0" y="3.5" textAnchor="middle" fontSize="10" fontWeight="800" fill="#ffffff">
                  {leftWristTag}
                </text>
              </g>
            )}
          </g>
        </g>

        {/* 绘本风圆润火柴人躯干（加一点卡通圆弧感与红领巾） */}
        <line x1="0" y1="0" x2="0" y2={-torsoLen} stroke={ink} strokeWidth={limbWidth + 1} strokeLinecap="round" />
        {/* 红色小领巾（小学生绘本标志！） */}
        <polygon points="-6,-32 6,-32 0,-21" fill="#ef4444" stroke={ink} strokeWidth="1.8" strokeLinejoin="round" />
        <polygon points="0,-24 -4,-13 2,-16" fill="#dc2626" stroke={ink} strokeWidth="1.5" strokeLinejoin="round" />

        {/* 右手臂（带红色“右手”手环） */}
        <g transform={`translate(${isSide ? 2 : 7}, ${-torsoLen + 4}) rotate(${pose.rightUpperArm})`}>
          <line x1="0" y1="0" x2="0" y2={upperArmLen} stroke={ink} strokeWidth={limbWidth - 0.5} strokeLinecap="round" />
          <g transform={`translate(0, ${upperArmLen}) rotate(${pose.rightForeArm})`}>
            <line x1="0" y1="0" x2="0" y2={foreArmLen} stroke={ink} strokeWidth={limbWidth - 0.5} strokeLinecap="round" />
            {/* 红色手环 */}
            <circle cx="0" cy={foreArmLen - 3} r="4" fill="#ef4444" stroke="#ffffff" strokeWidth="1.2" />
            <circle cx="0" cy={foreArmLen + 2} r="4.2" fill="#fde68a" stroke={ink} strokeWidth="1.8" />

            {/* 道具：小口诀纸条 */}
            {showPaperNote && (
              <g transform={`translate(8, ${foreArmLen + 2}) rotate(20) scale(${flipX}, 1)`}>
                <rect x="-14" y="-10" width="28" height="20" rx="3" fill="#fffbeb" stroke="#d97706" strokeWidth="1.6" />
                <line x1="-9" y1="-4" x2="9" y2="-4" stroke="#94a3b8" strokeWidth="1.4" />
                <line x1="-9" y1="2" x2="7" y2="2" stroke="#f43f5e" strokeWidth="1.4" />
              </g>
            )}

            {/* 道具：魔法星星棒 */}
            {showMagicWand && (
              <g transform={`translate(2, ${foreArmLen + 2}) rotate(-30)`}>
                <line x1="0" y1="0" x2="0" y2="26" stroke="#7c3aed" strokeWidth="3" strokeLinecap="round" />
                <polygon
                  points="0,33 -3,27 -9,26 -4,22 -6,16 0,19 6,16 4,22 9,26 3,27"
                  fill="#fbbf24"
                  stroke="#d97706"
                  strokeWidth="1.2"
                />
              </g>
            )}

            {rightWristTag && (
              <g transform={`translate(0, ${foreArmLen + 14}) scale(${flipX}, 1)`}>
                <rect x="-24" y="-9" width="48" height="18" rx="6" fill="#dc2626" stroke="#ffffff" strokeWidth="1.4" />
                <text x="0" y="3.5" textAnchor="middle" fontSize="10" fontWeight="800" fill="#ffffff">
                  {rightWristTag}
                </text>
              </g>
            )}
          </g>
        </g>

        {/* ===================== 头部（大眼绘本火柴人 + 小黄帽） ===================== */}
        <g transform={`translate(0, ${-torsoLen - 19}) rotate(${pose.headTilt})`}>
          {/* 圆头白底 */}
          <circle cx="0" cy="0" r="17.5" fill="#fffdf7" stroke={ink} strokeWidth="2.8" />

          {/* 若不是背面，绘制可爱五官表情 */}
          {!isBack ? (
            <g transform={`translate(${isSide ? 4 : 0}, 1)`}>
              {/* 腮红 */}
              <ellipse cx="-8" cy="4.5" rx="3.4" ry="2" fill="#fda4af" fillOpacity="0.8" />
              <ellipse cx="8" cy="4.5" rx="3.4" ry="2" fill="#fda4af" fillOpacity="0.8" />

              {/* 眼睛 */}
              {expression === 'dizzy' ? (
                <>
                  <text x="-5.5" y="1" textAnchor="middle" fontSize="9.5" fontWeight="900" fill={ink}>@</text>
                  <text x="5.5" y="1" textAnchor="middle" fontSize="9.5" fontWeight="900" fill={ink}>@</text>
                </>
              ) : expression === 'proud' ? (
                <>
                  <path d="M -8 -1 Q -5 -4.5 -2 -1" fill="none" stroke={ink} strokeWidth="2.2" strokeLinecap="round" />
                  <path d="M 2 -1 Q 5 -4.5 8 -1" fill="none" stroke={ink} strokeWidth="2.2" strokeLinecap="round" />
                </>
              ) : expression === 'shocked' ? (
                <>
                  <circle cx="-5.2" cy="-2" r="3" fill="#ffffff" stroke={ink} strokeWidth="1.8" />
                  <circle cx="-5.2" cy="-2" r="1" fill={ink} />
                  <circle cx="5.2" cy="-2" r="3" fill="#ffffff" stroke={ink} strokeWidth="1.8" />
                  <circle cx="5.2" cy="-2" r="1" fill={ink} />
                </>
              ) : (
                <>
                  <circle cx="-5.2" cy="-2" r="2.2" fill={ink} />
                  <circle cx="5.2" cy="-2" r="2.2" fill={ink} />
                  {/* 闪亮眼神高光 */}
                  <circle cx="-4.5" cy="-2.8" r="0.8" fill="#ffffff" />
                  <circle cx="5.9" cy="-2.8" r="0.8" fill="#ffffff" />
                </>
              )}

              {/* 嘴巴 */}
              {expression === 'shocked' || expression === 'dizzy' ? (
                <ellipse cx="0" cy="6.5" rx="3.2" ry="3.8" fill="#fb7185" stroke={ink} strokeWidth="1.6" />
              ) : expression === 'curious' ? (
                <circle cx="1" cy="6" r="2.2" fill="none" stroke={ink} strokeWidth="1.8" />
              ) : (
                <path d="M -4.5 5 Q 0 9.5 4.5 5" fill="none" stroke={ink} strokeWidth="2" strokeLinecap="round" />
              )}
            </g>
          ) : (
            /* 背面小后脑勺头发 */
            <path d="M -14 -4 Q 0 10 14 -4" fill="#334155" opacity="0.25" />
          )}

          {/* 绘本标志性小学生“小黄帽” */}
          <path
            d="M -16.5 -7 C -16 -22 16 -22 16.5 -7 Z"
            fill="#fbbf24"
            stroke={ink}
            strokeWidth="2.4"
          />
          <circle cx="0" cy="-19" r="3" fill="#f59e0b" stroke={ink} strokeWidth="1.8" />
          {/* 帽檐 */}
          {!isBack && (
            <path
              d={isSide ? 'M -2 -7 L 23 -6 Q 21 -2 4 -4 Z' : 'M -17 -7 Q 0 -3 17 -7 Q 0 -10 -17 -7 Z'}
              fill="#f59e0b"
              stroke={ink}
              strokeWidth="2"
            />
          )}

          {/* 头顶问号特效 */}
          {showQuestionMarks && (
            <g transform={`translate(0, -32) scale(${flipX}, 1)`}>
              <text
                x="-16"
                y={Math.sin(time * 5) * 3}
                fontSize="16"
                fontWeight="900"
                fill="#ef4444"
                stroke="#ffffff"
                strokeWidth="0.6"
              >
                ?
              </text>
              <text
                x="0"
                y={-6 + Math.cos(time * 5) * 3}
                fontSize="19"
                fontWeight="900"
                fill="#f59e0b"
                stroke="#ffffff"
                strokeWidth="0.6"
              >
                ?
              </text>
              <text
                x="15"
                y={Math.sin(time * 5 + 1) * 3}
                fontSize="15"
                fontWeight="900"
                fill="#8b5cf6"
                stroke="#ffffff"
                strokeWidth="0.6"
              >
                ?
              </text>
            </g>
          )}

          {/* 头顶灵感小灯泡 */}
          {showBulb && (
            <g transform={`translate(0, -38) scale(${flipX}, 1)`}>
              <circle cx="0" cy="0" r="14" fill="#fef08a" fillOpacity="0.65" />
              <path
                d="M -6 -2 A 6.5 6.5 0 1 1 6 -2 C 6 2 3.5 3.5 3.5 6 L -3.5 6 C -3.5 3.5 -6 2 -6 -2 Z"
                fill="#fde047"
                stroke="#ca8a04"
                strokeWidth="2"
              />
              <rect x="-3" y="6.5" width="6" height="3" rx="1" fill="#94a3b8" />
              {/* 光芒射线 */}
              {[0, 45, 90, 135, 180, -45, -90].map((deg, idx) => (
                <line
                  key={idx}
                  x1="0"
                  y1="-11"
                  x2="0"
                  y2="-15"
                  stroke="#f59e0b"
                  strokeWidth="2"
                  strokeLinecap="round"
                  transform={`rotate(${deg})`}
                />
              ))}
            </g>
          )}

          {/* 头顶卡通对白气泡（自动抵消水平翻转保持文字正向可读） */}
          {bubbleText && (
            <g transform={`translate(0, ${showBulb || showQuestionMarks ? -64 : -44}) scale(${flipX}, 1)`}>
              <rect
                x={-Math.max(46, bubbleText.length * 6.5 + 16)}
                y="-15"
                width={Math.max(92, bubbleText.length * 13 + 32)}
                height="28"
                rx="14"
                fill={bubbleTone === 'warn' ? '#fef2f2' : bubbleTone === 'eureka' ? '#fefce8' : '#ffffff'}
                stroke={bubbleTone === 'warn' ? '#ef4444' : bubbleTone === 'eureka' ? '#eab308' : '#3b82f6'}
                strokeWidth="2"
              />
              <text
                x="0"
                y="3"
                textAnchor="middle"
                fontSize="11.5"
                fontWeight="800"
                fill={bubbleTone === 'warn' ? '#b91c1c' : bubbleTone === 'eureka' ? '#a16207' : '#1e3a8a'}
              >
                {bubbleText}
              </text>
            </g>
          )}
        </g>
      </g>
    </g>
  );
}
