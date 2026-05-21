import React from 'react';
import { Router, Speaker, AirVent, Lightbulb, Fan, Wifi, Waypoints } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

interface NodeProps {
  icon: React.ReactNode;
  label: string;
  sublabel: string;
  badge?: string;
  style: React.CSSProperties;
  colorType?: 'emerald' | 'teal';
}

const Node = ({ icon, label, sublabel, badge, style, colorType = 'emerald' }: NodeProps) => {
  const colorStyles = {
    emerald: 'border-emerald-200 text-emerald-600 shadow-emerald-100',
    teal: 'border-teal-200 text-teal-600 shadow-teal-100',
  };

  return (
    <div style={style} className="absolute flex flex-col items-center transform -translate-x-1/2 -translate-y-1/2 z-20 w-32">
      {badge && (
        <div className="absolute -top-3 right-0 bg-slate-800 text-white text-[10px] font-bold px-2 py-0.5 rounded-full z-30 shadow-md">
          {badge}
        </div>
      )}
      <div 
        className={cn(
          "bg-white rounded-2xl p-4 shadow-lg border-2 mb-3 relative group",
          colorStyles[colorType]
        )}
      >
        {React.cloneElement(icon as React.ReactElement, { 
          className: "w-8 h-8" 
        })}
      </div>
      <div className="bg-white/90 backdrop-blur-sm px-2 py-1.5 rounded-lg text-center shadow-sm border border-slate-100 w-full">
        <p className="font-semibold text-sm text-slate-800 leading-tight">{label}</p>
        <p className="text-[10px] text-slate-500 font-mono mt-1 leading-tight">{sublabel}</p>
      </div>
    </div>
  );
};

const nodes = {
  fan: { x: 15, y: 30 },
  ac: { x: 15, y: 70 },
  router: { x: 40, y: 50 },
  speaker: { x: 65, y: 50 },
  light: { x: 90, y: 50 },
};

export default function TopologyDiagram() {
  return (
    <div className="relative w-full h-[500px] bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm mt-8">
      {/* Background Zones */}
      <div className="absolute top-0 bottom-0 left-0 w-[55%] bg-emerald-50/50 border-r border-emerald-200/50 flex flex-col p-6 pointer-events-none">
        <div className="flex items-center gap-2 text-emerald-700/80 font-bold mb-1">
          <Wifi size={20} />
          <span className="tracking-widest uppercase text-sm">Wi-Fi 网络区域 (IP)</span>
        </div>
        <p className="text-xs text-emerald-600/60 font-mono">高速、广覆盖层</p>
      </div>

      <div className="absolute top-0 bottom-0 right-0 w-[45%] bg-teal-50/50 flex flex-col p-6 items-end pointer-events-none text-right">
        <div className="flex items-center gap-2 text-teal-700/80 font-bold mb-1">
          <span className="tracking-widest uppercase text-sm">Thread / 蓝牙网络区域</span>
          <Waypoints size={20} />
        </div>
        <p className="text-xs text-teal-600/60 font-mono">低功耗、Mesh 节点层</p>
      </div>

      {/* Connection Lines (SVG) */}
      <svg className="absolute inset-0 w-full h-full z-10 pointer-events-none" style={{ overflow: 'visible' }}>
        <defs>
          <linearGradient id="wifi-line" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#6ee7b7" />
            <stop offset="100%" stopColor="#6ee7b7" />
          </linearGradient>
          <linearGradient id="bridge-line" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#6ee7b7" />
            <stop offset="100%" stopColor="#5eead4" />
          </linearGradient>
          <linearGradient id="thread-line" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#5eead4" />
            <stop offset="100%" stopColor="#5eead4" />
          </linearGradient>
          <filter id="glow-line">
            <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Router to Fan (Wi-Fi) */}
        <line x1={`${nodes.router.x}%`} y1={`${nodes.router.y}%`} x2={`${nodes.fan.x}%`} y2={`${nodes.fan.y}%`} stroke="url(#wifi-line)" strokeWidth="3" strokeDasharray="6 6" />
        {/* Router to AC (Wi-Fi) */}
        <line x1={`${nodes.router.x}%`} y1={`${nodes.router.y}%`} x2={`${nodes.ac.x}%`} y2={`${nodes.ac.y}%`} stroke="url(#wifi-line)" strokeWidth="3" strokeDasharray="6 6" />
        {/* Router to Speaker (Wi-Fi cross to border) */}
        <line x1={`${nodes.router.x}%`} y1={`${nodes.router.y}%`} x2={`${nodes.speaker.x}%`} y2={`${nodes.speaker.y}%`} stroke="url(#wifi-line)" strokeWidth="3" strokeDasharray="6 6" />
        {/* Speaker to Light (Thread) */}
        <line x1={`${nodes.speaker.x}%`} y1={`${nodes.speaker.y}%`} x2={`${nodes.light.x}%`} y2={`${nodes.light.y}%`} stroke="url(#thread-line)" strokeWidth="3" strokeDasharray="6 6" />

        {/* Animated Data Example 1: Fan to Light cross network */}
        <g>
          <motion.circle
            r="6"
            fill="#10b981"
            filter="url(#glow-line)"
            animate={{ 
              cx: [`${nodes.fan.x}%`, `${nodes.router.x}%`, `${nodes.speaker.x}%`, `${nodes.light.x}%`, `${nodes.light.x}%`], 
              cy: [`${nodes.fan.y}%`, `${nodes.router.y}%`, `${nodes.speaker.y}%`, `${nodes.light.y}%`, `${nodes.light.y}%`],
              opacity: [0, 1, 1, 1, 0]
            }}
            transition={{ duration: 5, ease: "linear", repeat: Infinity, times: [0, 0.25, 0.5, 0.75, 1] }}
          />
        </g>

        {/* Animated Data Example 2: Light to AC cross network */}
        <g>
          <motion.circle
            r="6"
            fill="#34d399"
            filter="url(#glow-line)"
            animate={{ 
              cx: [`${nodes.light.x}%`, `${nodes.speaker.x}%`, `${nodes.router.x}%`, `${nodes.ac.x}%`, `${nodes.ac.x}%`], 
              cy: [`${nodes.light.y}%`, `${nodes.speaker.y}%`, `${nodes.router.y}%`, `${nodes.ac.y}%`, `${nodes.ac.y}%`],
              opacity: [0, 1, 1, 1, 0]
            }}
            transition={{ duration: 5, ease: "linear", repeat: Infinity, times: [0, 0.25, 0.5, 0.75, 1], delay: 2.5 }}
          />
        </g>
      </svg>

      {/* DOM based floating texts for packets to avoid SVG text tracking issues */}
      <motion.div
        className="absolute z-30 pointer-events-none flex justify-center w-[120px] -translate-x-[60px] -translate-y-full"
        style={{ marginTop: '-12px' }}
        animate={{ 
          left: [`${nodes.fan.x}%`, `${nodes.router.x}%`, `${nodes.speaker.x}%`, `${nodes.light.x}%`, `${nodes.light.x}%`], 
          top: [`${nodes.fan.y}%`, `${nodes.router.y}%`, `${nodes.speaker.y}%`, `${nodes.light.y}%`, `${nodes.light.y}%`],
          opacity: [0, 1, 1, 1, 0]
        }}
        transition={{ duration: 5, ease: "linear", repeat: Infinity, times: [0, 0.25, 0.5, 0.75, 1] }}
      >
        <div className="bg-emerald-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-md whitespace-nowrap">
          控制指令: 关灯
        </div>
      </motion.div>

      <motion.div
        className="absolute z-30 pointer-events-none flex justify-center w-[120px] -translate-x-[60px] -translate-y-full"
        style={{ marginTop: '-12px' }}
        animate={{ 
          left: [`${nodes.light.x}%`, `${nodes.speaker.x}%`, `${nodes.router.x}%`, `${nodes.ac.x}%`, `${nodes.ac.x}%`], 
          top: [`${nodes.light.y}%`, `${nodes.speaker.y}%`, `${nodes.router.y}%`, `${nodes.ac.y}%`, `${nodes.ac.y}%`],
          opacity: [0, 1, 1, 1, 0]
        }}
        transition={{ duration: 5, ease: "linear", repeat: Infinity, times: [0, 0.25, 0.5, 0.75, 1], delay: 2.5 }}
      >
        <div className="bg-teal-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-md whitespace-nowrap">
          语音指令: 开空调
        </div>
      </motion.div>

      {/* Nodes */}
      <Node 
        icon={<Fan />} 
        label="离线语音风扇" 
        sublabel="Wi-Fi" 
        badge="Node + Controller"
        style={{ left: `${nodes.fan.x}%`, top: `${nodes.fan.y}%` }} 
        colorType="emerald"
      />
      <Node 
        icon={<AirVent />} 
        label="智能空调" 
        sublabel="Wi-Fi" 
        badge="纯 Node"
        style={{ left: `${nodes.ac.x}%`, top: `${nodes.ac.y}%` }} 
        colorType="emerald"
      />
      <Node 
        icon={<Router />} 
        label="路由器" 
        sublabel="全屋局域网中心" 
        style={{ left: `${nodes.router.x}%`, top: `${nodes.router.y}%` }} 
        colorType="emerald"
      />
      <Node 
        icon={<Speaker />} 
        label="智能音箱" 
        sublabel="Wi-Fi + Thread" 
        badge="边界路由器"
        style={{ left: `${nodes.speaker.x}%`, top: `${nodes.speaker.y}%` }} 
        colorType="teal"
      />
      <Node 
        icon={<Lightbulb />} 
        label="语音卧室灯" 
        sublabel="Thread / BLE" 
        badge="Node + Controller"
        style={{ left: `${nodes.light.x}%`, top: `${nodes.light.y}%` }} 
        colorType="teal"
      />
    </div>
  );
}
