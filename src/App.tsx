import React from 'react';
import { motion } from 'motion/react';
import { Lightbulb, Router, Smartphone, Cpu, Wifi, Radio, ArrowRight, Waypoints, Box, CheckCircle2, Mic, Fan } from 'lucide-react';
import NetworkAnimation from './components/NetworkAnimation';

import TopologyDiagram from './components/TopologyDiagram';

function Badge({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${className}`}>
      {children}
    </span>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-[#f8f9fa] text-slate-900 font-sans selection:bg-emerald-100 selection:text-emerald-900 pb-24">
      {/* Hero Section */}
      <section className="pt-24 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Badge className="bg-emerald-100 text-emerald-800 mb-6 border border-emerald-200">
            Smart Home Standard
          </Badge>
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-semibold tracking-tight text-slate-900 mb-6">
            读懂 <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-500">Matter</span> 协议
          </h1>
          <p className="text-lg sm:text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed">
            Matter 是智能家居行业的“普通话”。它打破了设备与生态之间的孤岛，让不同品牌的智能设备能够无缝协同工作。了解设备接入 Matter 的两种核心方式。
          </p>
        </motion.div>
      </section>

      {/* Scenarios Section */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-24 mt-12">
        
        {/* Scenario 1: Bridged */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-center"
        >
          <div className="order-2 lg:order-1 space-y-6 text-left">
            <div className="inline-flex items-center space-x-2 text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full text-sm font-semibold tracking-wide">
              <Waypoints size={16} />
              <span>情形一：桥接接入 (Bridged)</span>
            </div>
            <h2 className="text-3xl font-semibold tracking-tight">通过“翻译官”融入新生态</h2>
            <p className="text-slate-600 text-lg leading-relaxed">
              很多旧设备或使用 Zigbee、Z-Wave 甚至低功耗蓝牙的设备，无法直接听懂 Matter 的协议语言。
            </p>
            <p className="text-slate-600 text-lg leading-relaxed">
              为了让它们不被淘汰，我们需要一个支持 Matter 的<strong>网桥 (Bridge)</strong> 或网关。网桥一端使用老协议与设备对话，另一端用 Matter 语言与你的控制中心 (如 Apple Home 或 Google Home) 沟通。
            </p>
            <ul className="space-y-4 mt-8">
              <li className="flex items-start">
                <CheckCircle2 className="h-6 w-6 text-emerald-500 mr-3 flex-shrink-0" />
                <span className="text-slate-700">保护旧投资：无需淘汰家中已有的 Zigbee 设备。</span>
              </li>
              <li className="flex items-start">
                <CheckCircle2 className="h-6 w-6 text-emerald-500 mr-3 flex-shrink-0" />
                <span className="text-slate-700">间接控制：设备本身依然运行原来的协议，所有 Matter 交互由网关代劳。</span>
              </li>
            </ul>
          </div>

          <div className="order-1 lg:order-2 bg-white rounded-3xl p-8 sm:p-12 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 relative overflow-hidden flex flex-col items-center justify-center min-h-[400px]">
            {/* Background decoration */}
            <div className="absolute top-0 right-0 -mt-16 -mr-16 w-64 h-64 bg-emerald-50 rounded-full blur-3xl opacity-60"></div>
            
            {/* Diagram */}
            <div className="relative w-full flex flex-col items-center max-w-sm mx-auto z-10 gap-8">
              
              {/* Box 1: Non-Matter Device */}
              <div className="flex bg-slate-50 border border-slate-200 rounded-2xl w-full p-4 items-center shadow-sm">
                <div className="bg-orange-100 p-3 rounded-full mr-4 text-orange-600">
                  <Lightbulb size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-800">传统智能灯泡</h4>
                  <p className="text-xs text-slate-500 font-mono mt-0.5">Zigbee / Z-Wave</p>
                </div>
              </div>

              {/* Arrow down */}
              <div className="flex flex-col items-center">
                <div className="w-0.5 h-6 border-l-2 border-dashed border-slate-300"></div>
                <div className="bg-white text-xs font-mono text-slate-400 px-2 my-1 z-10">专用网关通信</div>
                <div className="w-0.5 h-6 border-l-2 border-dashed border-slate-300"></div>
              </div>

              {/* Box 2: Matter Bridge */}
              <div className="flex bg-emerald-50 border border-emerald-200 rounded-2xl w-full p-4 items-center shadow-sm relative shadow-emerald-100/50">
                <div className="absolute -right-2 -top-2 bg-emerald-500 text-white text-[10px] uppercase font-bold px-2 py-0.5 rounded-full shadow-sm">
                  Matter 认证
                </div>
                <div className="bg-emerald-100 p-3 rounded-full mr-4 text-emerald-600">
                  <Router size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-emerald-900">品牌网关 (Bridge)</h4>
                  <p className="text-xs text-emerald-500 font-mono mt-0.5">作为"翻译官"</p>
                </div>
              </div>

              {/* Arrow down */}
              <div className="flex flex-col items-center text-emerald-500">
                <div className="w-0.5 h-12 border-l-2 border-solid border-emerald-400"></div>
                <div className="absolute mt-5 bg-white text-xs font-mono font-semibold px-2">Matter 协议</div>
                <Waypoints size={16} className="mt-[-2px] text-emerald-500" />
              </div>

              {/* Box 3: Controller */}
              <div className="flex bg-slate-900 rounded-2xl w-full p-4 items-center shadow-lg border border-slate-800">
                <div className="bg-slate-800 p-3 rounded-full mr-4 text-white">
                  <Smartphone size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-white">全屋智能中枢</h4>
                  <p className="text-xs text-slate-400 mt-0.5">Apple Home / Google Home</p>
                </div>
              </div>

            </div>
          </div>
        </motion.div>

        {/* Divider */}
        <div className="py-8">
          <div className="h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent w-full"></div>
        </div>

        {/* Scenario 2: Native */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-center"
        >
          <div className="order-2 lg:order-2 space-y-6 text-left">
            <div className="inline-flex items-center space-x-2 text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full text-sm font-semibold tracking-wide">
              <Cpu size={16} />
              <span>情形二：原生支持 (Native)</span>
            </div>
            <h2 className="text-3xl font-semibold tracking-tight">出厂即精通“普通话”</h2>
            <p className="text-slate-600 text-lg leading-relaxed">
              新款的智能设备在硬件和芯片层面直接内置了 Matter 协议栈，它们“生来”就会说 Matter 的语言。
            </p>
            <p className="text-slate-600 text-lg leading-relaxed">
              这些设备通常利用 <strong>Wi-Fi</strong> 或 <strong>Thread</strong>（一种低功耗网状网络技术）直接接入家庭局域网。由于它们原生听懂 Matter，无需任何品牌私有网关的协助，就能直接被各大智能家居生态接管。
            </p>
            <ul className="space-y-4 mt-8">
              <li className="flex items-start">
                <CheckCircle2 className="h-6 w-6 text-emerald-500 mr-3 flex-shrink-0" />
                <span className="text-slate-700">化繁为简：摆脱了家中插满各个品牌 Hub（网关）的烦恼。</span>
              </li>
              <li className="flex items-start">
                <CheckCircle2 className="h-6 w-6 text-emerald-500 mr-3 flex-shrink-0" />
                <span className="text-slate-700">连接更稳定：直接端到端通信，响应速度更快，网络结构更扁平。</span>
              </li>
            </ul>
          </div>

          <div className="order-1 lg:order-1 bg-white rounded-3xl p-8 sm:p-12 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 relative overflow-hidden flex flex-col items-center justify-center min-h-[400px]">
            {/* Background decoration */}
            <div className="absolute bottom-0 left-0 -mb-16 -ml-16 w-64 h-64 bg-emerald-50 rounded-full blur-3xl opacity-60"></div>
            
            {/* Diagram */}
            <div className="relative w-full flex flex-col items-center max-w-sm mx-auto z-10 gap-12 my-auto">
              
              {/* Box 1: Native Device */}
              <div className="flex bg-emerald-50 border-2 border-emerald-400 rounded-2xl w-full p-5 items-center shadow-md shadow-emerald-100/50 relative">
                <div className="absolute -right-3 -top-3 bg-emerald-500 text-white p-1.5 rounded-full shadow-md z-10 hidden sm:block">
                  <CheckCircle2 size={16} />
                </div>
                <div className="bg-white p-3 rounded-xl mr-5 text-emerald-600 shadow-sm border border-emerald-100">
                  <Lightbulb size={28} />
                </div>
                <div>
                  <h4 className="font-semibold text-emerald-950 text-lg">Matter 原生灯泡</h4>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-emerald-600 font-mono bg-white px-1.5 py-0.5 rounded border border-emerald-100">Thread</span>
                    <span className="text-xs text-emerald-600 font-mono bg-white px-1.5 py-0.5 rounded border border-emerald-100">Wi-Fi</span>
                  </div>
                </div>
              </div>

              {/* Arrow down (direct) */}
              <div className="flex flex-col items-center -my-2 text-emerald-500 relative">
                <div className="w-1 h-20 bg-gradient-to-b from-emerald-400 to-slate-800 rounded-full"></div>
                <div className="absolute top-1/2 -translate-y-1/2 bg-white text-xs font-mono font-semibold px-3 py-1 rounded-full border border-slate-100 text-slate-700 shadow-sm flex items-center gap-1.5">
                  <Radio size={14} className="text-emerald-500" />
                  Matter 协议直连
                </div>
              </div>

              {/* Box 2: Controller */}
              <div className="flex bg-slate-900 rounded-2xl w-full p-5 items-center shadow-xl border border-slate-800">
                <div className="bg-slate-800 p-3 rounded-xl mr-5 text-white">
                  <Smartphone size={28} />
                </div>
                <div>
                  <h4 className="font-semibold text-white text-lg">全屋智能中枢</h4>
                  <p className="text-sm text-slate-400 mt-0.5">Apple Home / Google Home</p>
                </div>
              </div>

            </div>
          </div>
        </motion.div>

      </section>

      {/* Divider */}
      <div className="py-12 max-w-7xl mx-auto px-4">
        <div className="h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent w-full"></div>
      </div>

      {/* Network Animation Section */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-6">
          <Badge className="bg-emerald-100 text-emerald-800 border border-emerald-200">
            Local Connectivity & Control
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">万物互联：一句话控制全屋设备</h2>
          <p className="text-slate-600 text-lg leading-relaxed text-left">
            “如果我的设备连上了网，并且带有语音功能，是不是就能控制网络里所有的 Matter 设备？指令是怎么传输的？”
            <strong className="block mt-4 text-slate-800">答案是：完全可以！</strong>
            Matter 协议最大的亮点之一就是 <strong>本地通信 (Local Control)</strong>。只要在同一个局域网内，你的智能音箱就可以不经过云端，直接向空调、灯泡发送控制指令。多品牌设备自由交互，断网也能正常控制！
          </p>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="w-full"
        >
          <NetworkAnimation />
        </motion.div>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mt-16">
        <div className="text-left w-full max-w-4xl mx-auto space-y-4">
          <h3 className="text-xl font-semibold text-slate-800">指令传递走向剖析：</h3>
          <ul className="space-y-6">
            <li className="flex items-start">
              <div className="bg-emerald-100 text-emerald-700 p-1.5 rounded mr-3 mt-0.5 shadow-sm"><Mic size={18} /></div>
              <div>
                <strong className="text-slate-800 text-lg">1. 传统场景：音箱作为主控</strong>
                <p className="text-slate-600 mt-1 leading-relaxed">对着智能音箱喊“打开空调”，音箱将指令通过路由器在家庭局域网内直接派发给空调，完全不需要绕道外部云端服务器。响应极速，断网可用。</p>
              </div>
            </li>
            <li className="flex items-start">
              <div className="bg-teal-100 text-teal-700 p-1.5 rounded mr-3 mt-0.5 shadow-sm"><Lightbulb size={18} /></div>
              <div>
                <strong className="text-slate-800 text-lg">2. 跨界控制：卧室灯化身遥控器</strong>
                <p className="text-slate-600 mt-1 leading-relaxed">如果你的卧室灯自带语音模块且具备 Matter 面板功能，你可以直接对着灯说“帮我打开空调”。卧室灯会发送局域网指令经过路由器，毫无压力地跨界操控空调！不再需要四处寻找特定的音箱。</p>
              </div>
            </li>
            <li className="flex items-start">
              <div className="bg-emerald-100 text-emerald-700 p-1.5 rounded mr-3 mt-0.5 shadow-sm"><Fan size={18} /></div>
              <div>
                <strong className="text-slate-800 text-lg">3. 群发控制：离线风扇掌控全家</strong>
                <p className="text-slate-600 mt-1 leading-relaxed">即便没有传统的智能音箱，只要这台风扇内置了控制功能，一句“睡眠模式”就能让它在局域网内同时向所有设备（包括音箱、空调、卧室灯）发出群控指令，大家集体响应。</p>
              </div>
            </li>
            <li className="flex items-start">
              <div className="bg-emerald-100 text-emerald-700 p-1.5 rounded mr-3 mt-0.5 shadow-sm"><Waypoints size={18} /></div>
              <div>
                <strong className="text-slate-800 text-lg">核心奥秘：平等的 Multi-Admin 机制</strong>
                <p className="text-slate-600 mt-1 leading-relaxed">在 Matter 的世界里，不再有唯一特定的“大脑中心”。任何接入网络的设备，只要它内生支持控制协议协议（Controller Role），它就能平权地指挥网络中的其他设备。这就是局域网点对点通信（P2P）给全屋智能带来的彻底解放。</p>
              </div>
            </li>
          </ul>
        </div>
      </section>

      {/* Deep Dive Topology Section */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mt-24 mb-16 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <Badge className="bg-emerald-100 text-emerald-800 border border-emerald-200">
            Network Topology
          </Badge>
          <h2 className="text-3xl font-semibold tracking-tight">深入解惑：这四款设备，在网络里到底是怎么连接的？</h2>
          <p className="text-slate-600 text-lg">
            “原生节点”、“控制器”是什么意思？如果风扇连着 Wi-Fi，卧室灯连着蓝牙，它们还能互相通信吗？
          </p>
        </div>

        {/* Roles Cards */}
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
            <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mb-4">
              <Box size={20} />
            </div>
            <h3 className="text-lg font-semibold mb-2">Matter 节点 (Node) = 执行者</h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              它是被控制的实体。比如图中的“智能空调”，它拥有独立的 IP 地址，连在局域网里，它的主要任务就是汇报自己当前的状态（几度、开还是关），并等待接收别人的命令。
            </p>
          </div>
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
            <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mb-4">
              <Cpu size={20} />
            </div>
            <h3 className="text-lg font-semibold mb-2">Matter 控制器 (Controller) = 大脑</h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              它是网络中的指挥官。它内部维护着当前家庭中有哪些设备的列表，并拥有主动向节点发送指令的权限。像“语音风扇”和“语音灯”之所以能跨界指挥别人，就是因为它们不仅仅是节点，还是一台<strong>内置了控制器的设备</strong>。
            </p>
          </div>
        </div>

        <TopologyDiagram />

        {/* Topology Explain List */}
        <div className="text-left w-full max-w-4xl mx-auto space-y-4 bg-slate-50 p-6 md:p-8 rounded-3xl border border-slate-200">
          <h3 className="text-lg font-semibold text-slate-800 mb-6 flex items-center gap-2">
            <Radio size={20} className="text-emerald-500" />
            梳理你的疑问：指令到底是怎么精确送达的？
          </h3>
          <ul className="space-y-6">
            <li>
              <strong className="text-slate-800 text-base">1. Wi-Fi 设备间的通信：你的理解完全正确！</strong>
              <p className="text-slate-600 mt-1 leading-relaxed text-sm">
                无论是离线语音风扇、智能音箱还是空调，只要它们都连着 Wi-Fi，底层就在同一个 IP 网络。风扇向空调发指令，实质上就是风扇将数据包（带上目标空调的局域网 IP 地址）发给家庭路由器，路由器就是那个“快递分拣中心”，查到 IP 后直接将包精准投递给空调。
              </p>
            </li>
            <li>
              <strong className="text-slate-800 text-base">2. 低功耗设备的真相：Thread 网络与边界路由器</strong>
              <p className="text-slate-600 mt-1 leading-relaxed text-sm">
                你说的那个不需要连 Wi-Fi 的“卧室灯”，其实使用的是一种专为智能家居发明的低功耗网络协议叫做 <strong>Thread</strong>。它和 Wi-Fi 是两张不同的网。
                <br /><br />
                <strong>完美的跨网路径是这样的：</strong><br />
                卧室灯发送 Thread 指令包 ➜ 传给<strong>智能音箱</strong>（音箱内部有两块网卡，既连着 Wi-Fi 也连着 Thread，它是两张网之间的桥梁，叫做“边界路由器”） ➜ 音箱无缝将指令转换为 Wi-Fi 形式，丢给<strong>家庭路由器</strong> ➜ 路由器查 IP，投递给<strong>空调</strong>。整个过程极快，都在本地局域网闭环！
              </p>
            </li>
          </ul>
        </div>
      </section>

      {/* Summary Footer */}
      <section className="px-4 mt-32 mb-12">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto bg-gradient-to-r from-emerald-600 to-teal-500 text-white rounded-3xl p-8 sm:p-12 text-center shadow-2xl relative overflow-hidden"
        >
          {/* Subtle grid background pattern */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:24px_24px]"></div>
          
          <div className="relative z-10">
            <h3 className="text-2xl sm:text-3xl font-semibold mb-4">迈向无缝的智能生活</h3>
            <p className="text-emerald-100 text-lg max-w-2xl mx-auto leading-relaxed">
              不论是让你过去的投资在未来发光发热的<strong>桥接接入</strong>，还是化繁为简、生来强大的<strong>原生支持</strong>，Matter 都在致力于一件事：让智能家居回归“简单好用”的本质。
            </p>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
