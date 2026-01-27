"use client"
import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
    Rocket,
    Users,
    Trophy,
    Settings,
    MessageSquare,
    ChevronRight,
    Wallet,
    Bell,
    Info,
    Gamepad2,
    LayoutGrid,
    History,
    Star,
    Gift,
    Coins,
    Send,
    MoreHorizontal
} from 'lucide-react';

// --- Constants ---
const GAME_STATES = {
    WAITING: 'WAITING',
    FLYING: 'FLYING',
    CRASHED: 'CRASHED'
};

const TICK_RATE = 50; // ms
const INITIAL_WAIT_TIME = 5000; // 5 seconds between rounds
const GROWTH_RATE = 0.0006; // Adjusts how fast the multiplier climbs

// --- Mock Data Generators ---
const generatePlayer = (id) => {
    const names = ['StillD3ad', 'Maje...', 'JoBit...', 'Hamster', 'Jjayson', 'winner', 'CryptorX', 'Blanecards', 'Kleijo20', 'Denny', 'Qoto', 'Rest94'];
    return {
        id,
        name: names[id % names.length],
        amount: (Math.random() * 500 + 10).toFixed(2),
        cashOut: null,
        status: 'betting',
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${id}`
    };
};

const CHAT_MESSAGES = [
    "Puck-shot without looking back on authority is discouraged!",
    "Investment, contrary to Drucker's view, is blatantly cynical 😂",
    "The media channel accelerates the typical product.",
    "But according to analysts, CTR is quite likely 😎",
    "LETS GOOO x100 today please!",
    "Just missed the x12, damn",
    "UP-X is on fire tonight 🔥"
];

const App = () => {
    // --- Game State ---
    const [gameState, setGameState] = useState(GAME_STATES.WAITING);
    const [multiplier, setMultiplier] = useState(1.00);
    const [countdown, setCountdown] = useState(INITIAL_WAIT_TIME);
    const [history, setHistory] = useState([1.38, 4.50, 12.01, 1.38, 4.50, 12.01, 1.38]);
    const [activeBets, setActiveBets] = useState([]);
    const [chatMessages, setChatMessages] = useState([
        { id: 1, user: 'StillD3ad', text: CHAT_MESSAGES[0], time: '10:55' },
        { id: 2, user: 'wanderalone', text: CHAT_MESSAGES[1], time: '12:36' },
    ]);
    const [userBalance, setUserBalance] = useState(5336.97);
    const [betAmount, setBetAmount] = useState(50);
    const [autoStop, setAutoStop] = useState(2.00);

    // --- Refs for logic ---
    const gameLoopRef = useRef(null);
    const crashPointRef = useRef(0);
    const startTimeRef = useRef(0);

    // --- Logic: Game Loop ---
    const startNewRound = () => {
        // Generate a random crash point based on common crash game math: 99 / (1 - random)
        const random = Math.random();
        const point = Math.max(1, (0.99 / (1 - random))).toFixed(2);
        crashPointRef.current = parseFloat(point);

        setGameState(GAME_STATES.FLYING);
        setMultiplier(1.00);
        startTimeRef.current = Date.now();

        // Reset player bets for the new round
        setActiveBets(Array.from({ length: 12 }, (_, i) => generatePlayer(i)));
    };

    useEffect(() => {
        if (gameState === GAME_STATES.WAITING) {
            const timer = setInterval(() => {
                setCountdown(prev => {
                    if (prev <= TICK_RATE) {
                        clearInterval(timer);
                        startNewRound();
                        return INITIAL_WAIT_TIME;
                    }
                    return prev - TICK_RATE;
                });
            }, TICK_RATE);
            return () => clearInterval(timer);
        }

        if (gameState === GAME_STATES.FLYING) {
            gameLoopRef.current = setInterval(() => {
                const elapsed = Date.now() - startTimeRef.current;
                // Exponential growth formula: 1.00 * e^(rate * time)
                const currentMult = Math.pow(Math.E, GROWTH_RATE * (elapsed / 10));

                if (currentMult >= crashPointRef.current) {
                    setGameState(GAME_STATES.CRASHED);
                    setHistory(prev => [crashPointRef.current, ...prev].slice(0, 10));
                    clearInterval(gameLoopRef.current);
                    setTimeout(() => setGameState(GAME_STATES.WAITING), 3000);
                } else {
                    setMultiplier(currentMult);

                    // Randomly make "other players" cash out
                    setActiveBets(prev => prev.map(p => {
                        if (!p.cashOut && Math.random() < 0.02 && currentMult > 1.2) {
                            return { ...p, cashOut: currentMult.toFixed(2), status: 'win' };
                        }
                        return p;
                    }));
                }
            }, TICK_RATE);
            return () => clearInterval(gameLoopRef.current);
        }
    }, [gameState]);

    // Simulate Chat
    useEffect(() => {
        const chatInterval = setInterval(() => {
            const randomMsg = CHAT_MESSAGES[Math.floor(Math.random() * CHAT_MESSAGES.length)];
            const user = `User_${Math.floor(Math.random() * 1000)}`;
            setChatMessages(prev => [...prev.slice(-15), {
                id: Date.now(),
                user,
                text: randomMsg,
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            }]);
        }, 8000);
        return () => clearInterval(chatInterval);
    }, []);

    // --- Calculations for Animation ---
    const rocketProgress = useMemo(() => {
        // Maps multiplier to a progress 0-1 for the curve path
        // Let's assume x10 is "end of visible curve"
        return Math.min(1, (multiplier - 1) / 9);
    }, [multiplier]);

    return (
        <div className="flex h-screen w-full bg-[#0b0e18] text-white font-sans overflow-hidden select-none">

            {/* --- Sidebar Navigation --- */}
            <aside className="w-20 bg-[#151926] border-r border-white/5 flex flex-col items-center py-6 gap-8 z-20">
                <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/20 cursor-pointer hover:scale-105 transition-transform">
                    <Rocket size={24} className="rotate-45" fill="white" />
                </div>
                <nav className="flex flex-col gap-6 text-gray-400">
                    <NavIcon icon={<LayoutGrid size={22} />} active />
                    <NavIcon icon={<Gamepad2 size={22} />} />
                    <NavIcon icon={<Trophy size={22} />} />
                    <NavIcon icon={<History size={22} />} />
                    <NavIcon icon={<Users size={22} />} />
                    <NavIcon icon={<Gift size={22} />} />
                    <NavIcon icon={<Star size={22} />} />
                </nav>
                <div className="mt-auto flex flex-col gap-6 text-gray-400">
                    <NavIcon icon={<Settings size={22} />} />
                    <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-purple-500 to-blue-500 border border-white/20" />
                </div>
            </aside>

            {/* --- Main Game Area --- */}
            <main className="flex-1 flex flex-col min-w-0 bg-[#0d111d] relative">

                {/* Header */}
                <header className="h-16 flex items-center justify-between px-6 bg-[#0d111d]/50 backdrop-blur-md border-b border-white/5 z-10">
                    <div className="flex items-center gap-8">
                        <h1 className="text-2xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">UP-X</h1>
                        <div className="flex items-center gap-6 text-xs font-bold text-gray-400 uppercase tracking-widest">
                            <span className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" /> 3 965 online</span>
                            <span className="hidden md:block">4.5M players</span>
                            <span className="hidden lg:block">1.2B games</span>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="bg-[#1a1f2e] px-4 py-2 rounded-xl flex items-center gap-3 border border-white/5">
                            <Coins size={16} className="text-yellow-500" />
                            <span className="font-bold text-lg">€ {userBalance.toLocaleString()}</span>
                            <button className="bg-yellow-500 text-black px-3 py-1 rounded-lg text-xs font-black hover:bg-yellow-400 transition-colors">REFILL</button>
                        </div>
                        <button className="p-2 hover:bg-white/5 rounded-lg transition-colors"><Bell size={20} className="text-gray-400" /></button>
                        <button className="p-2 hover:bg-white/5 rounded-lg transition-colors"><Info size={20} className="text-gray-400" /></button>
                    </div>
                </header>

                {/* Content Wrapper */}
                <div className="flex-1 flex min-h-0 overflow-hidden p-4 gap-4">

                    {/* Active Bets Column */}
                    <section className="w-80 flex flex-col gap-3 overflow-hidden">
                        <div className="flex items-center justify-between px-2 mb-2">
                            <div className="flex items-center gap-2">
                                <Users size={16} className="text-blue-400" />
                                <span className="font-bold text-sm">Bets</span>
                                <span className="bg-blue-500/10 text-blue-400 px-2 py-0.5 rounded-md text-[10px] font-bold">327</span>
                            </div>
                            <div className="text-xs text-gray-400 font-bold uppercase tracking-wider">€ 50 000 Bank</div>
                        </div>

                        <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar space-y-1.5">
                            {activeBets.map((bet) => (
                                <div key={bet.id} className={`flex items-center gap-3 p-2 rounded-xl border transition-all duration-300 ${bet.status === 'win'
                                        ? 'bg-blue-500/10 border-blue-500/30'
                                        : 'bg-[#151926] border-white/5'
                                    }`}>
                                    <img src={bet.avatar} className="w-8 h-8 rounded-full bg-[#1a1f2e]" alt="" />
                                    <div className="flex-1 min-w-0">
                                        <p className="text-xs font-bold truncate">{bet.name}</p>
                                        <p className="text-[10px] text-gray-400">€ {bet.amount}</p>
                                    </div>
                                    {bet.cashOut ? (
                                        <div className="flex items-center gap-2">
                                            <span className="text-[10px] font-black bg-blue-500 text-white px-2 py-1 rounded-md">
                                                {bet.cashOut}x
                                            </span>
                                            <span className="text-[11px] font-bold text-blue-400">
                                                € {(bet.amount * bet.cashOut).toFixed(2)}
                                            </span>
                                        </div>
                                    ) : (
                                        <div className="w-12 h-1 bg-white/5 rounded-full overflow-hidden">
                                            <div className="h-full bg-blue-500/50 animate-pulse w-full" />
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Game Canvas & Controls */}
                    <section className="flex-1 flex flex-col gap-4 min-w-0">

                        {/* History Bar */}
                        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
                            {history.map((h, i) => (
                                <div key={i} className={`px-3 py-1.5 rounded-lg text-xs font-bold shrink-0 transition-all ${h > 10 ? 'bg-yellow-500/10 text-yellow-500 border border-yellow-500/20' :
                                        h > 2 ? 'bg-purple-500/10 text-purple-500 border border-purple-500/20' :
                                            'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                                    }`}>
                                    {h.toFixed(2)}x
                                </div>
                            ))}
                            <button className="ml-auto p-1.5 hover:bg-white/5 rounded-lg shrink-0"><History size={16} className="text-gray-500" /></button>
                        </div>

                        {/* Main Stage */}
                        <div className="flex-1 bg-[#111624] rounded-3xl relative overflow-hidden group border border-white/5">

                            {/* Background Elements */}
                            <div className="absolute inset-0 pointer-events-none">
                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/5 rounded-full blur-[100px]" />
                                <div className="absolute bottom-10 left-10 w-24 h-24 bg-purple-500/10 rounded-full blur-2xl" />
                                <div className="absolute top-10 right-20 w-16 h-16 bg-blue-400/10 rounded-full blur-xl animate-pulse" />
                                {/* Grid */}
                                <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.02) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
                            </div>

                            {/* Multiplier / Status Overlay */}
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center z-10">
                                {gameState === GAME_STATES.FLYING && (
                                    <div className="flex flex-col items-center animate-in fade-in zoom-in duration-500">
                                        <h2 className="text-8xl font-black tracking-tight text-white drop-shadow-[0_0_30px_rgba(59,130,246,0.5)]">
                                            x{multiplier.toFixed(2)}
                                        </h2>
                                    </div>
                                )}
                                {gameState === GAME_STATES.WAITING && (
                                    <div className="flex flex-col items-center animate-in fade-in duration-300">
                                        <p className="text-gray-400 text-sm font-bold uppercase tracking-widest mb-2">Next round in</p>
                                        <div className="w-64 h-2 bg-white/5 rounded-full overflow-hidden mb-4">
                                            <div className="h-full bg-blue-500 transition-all duration-75" style={{ width: `${(countdown / INITIAL_WAIT_TIME) * 100}%` }} />
                                        </div>
                                        <h2 className="text-6xl font-black">{(countdown / 1000).toFixed(1)}s</h2>
                                    </div>
                                )}
                                {gameState === GAME_STATES.CRASHED && (
                                    <div className="flex flex-col items-center animate-in zoom-in bounce-in duration-300">
                                        <h2 className="text-8xl font-black text-red-500 drop-shadow-[0_0_40px_rgba(239,68,68,0.4)] uppercase">Crashed</h2>
                                        <p className="text-2xl font-bold mt-2">at {crashPointRef.current.toFixed(2)}x</p>
                                    </div>
                                )}
                            </div>

                            {/* Rocket Path SVG */}
                            <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 1000 600" preserveAspectRatio="none">
                                <defs>
                                    <linearGradient id="curveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                        <stop offset="0%" stopColor="transparent" />
                                        <stop offset="100%" stopColor="#3b82f6" />
                                    </linearGradient>
                                </defs>
                                {gameState === GAME_STATES.FLYING && (
                                    <path
                                        d={`M 100 500 Q 200 500, ${100 + rocketProgress * 800} ${500 - (Math.pow(rocketProgress, 1.5) * 400)}`}
                                        fill="none"
                                        stroke="url(#curveGradient)"
                                        strokeWidth="4"
                                        strokeLinecap="round"
                                        className="transition-all duration-75"
                                    />
                                )}
                            </svg>

                            {/* The Rocket */}
                            {gameState === GAME_STATES.FLYING && (
                                <div
                                    className="absolute transition-all duration-75 transform -translate-x-1/2 -translate-y-1/2"
                                    style={{
                                        left: `${10 + rocketProgress * 80}%`,
                                        top: `${83 - (Math.pow(rocketProgress, 1.5) * 66)}%`,
                                        rotate: `${-rocketProgress * 45}deg`
                                    }}
                                >
                                    <div className="relative group">
                                        {/* Engine Glow */}
                                        <div className="absolute -left-12 top-1/2 -translate-y-1/2 w-16 h-8 bg-orange-500/40 blur-xl rounded-full animate-pulse" />
                                        <div className="absolute -left-8 top-1/2 -translate-y-1/2 w-8 h-4 bg-yellow-400 rounded-full blur-md" />
                                        {/* Rocket SVG */}
                                        <div className="w-20 h-20 flex items-center justify-center text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.4)]">
                                            <Rocket size={48} className="rotate-45" fill="white" />
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Floating User Badges (Decorative) */}
                            {gameState === GAME_STATES.FLYING && (
                                <>
                                    <div className="absolute bottom-[40%] right-[30%] bg-blue-500/20 backdrop-blur-md border border-blue-500/30 px-3 py-1 rounded-full text-[10px] font-bold animate-pulse">
                                        MAJESTIC_777 <span className="text-blue-400 ml-1">€137.38</span>
                                    </div>
                                    <div className="absolute top-[30%] left-[20%] bg-purple-500/20 backdrop-blur-md border border-purple-500/30 px-3 py-1 rounded-full text-[10px] font-bold animate-bounce">
                                        bassabar <span className="text-purple-400 ml-1">€62.00</span>
                                    </div>
                                </>
                            )}

                            {/* Scale Indicators */}
                            <div className="absolute right-4 top-1/2 -translate-y-1/2 h-4/5 flex flex-col justify-between text-[10px] font-black text-white/20">
                                <span>2.70x</span>
                                <span>2.00x</span>
                                <span>1.50x</span>
                                <span>1.20x</span>
                                <span>1.00x</span>
                            </div>
                        </div>

                        {/* Betting Panels */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <BetPanel
                                title="AUTOSTOP"
                                value={betAmount}
                                setValue={setBetAmount}
                                stop={autoStop}
                                setStop={setAutoStop}
                                color="blue"
                            />
                            <BetPanel
                                title="AUTOSTOP"
                                value={betAmount}
                                setValue={setBetAmount}
                                stop={autoStop}
                                setStop={setAutoStop}
                                color="blue"
                                active
                            />
                        </div>
                    </section>

                    {/* Chat Panel */}
                    <section className="w-80 hidden xl:flex flex-col bg-[#151926] rounded-3xl border border-white/5 overflow-hidden">
                        <div className="p-4 border-b border-white/5 flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <MessageSquare size={18} className="text-blue-400" />
                                <span className="font-bold">Chat</span>
                            </div>
                            <div className="text-[10px] font-bold text-gray-500 uppercase tracking-widest cursor-pointer hover:text-white transition-colors">Rules</div>
                        </div>

                        {/* Promo Banner */}
                        <div className="m-3 p-3 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl flex items-center gap-3 relative overflow-hidden group cursor-pointer">
                            <div className="absolute top-0 right-0 w-20 h-20 bg-white/10 rounded-full -mr-10 -mt-10 group-hover:scale-110 transition-transform" />
                            <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center shrink-0">
                                <Gift size={20} />
                            </div>
                            <div>
                                <p className="text-[11px] font-black leading-tight">Get €50</p>
                                <p className="text-[10px] opacity-80">On the balance sheet now!</p>
                            </div>
                            <ChevronRight size={16} className="ml-auto opacity-50" />
                        </div>

                        <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
                            {chatMessages.map((msg) => (
                                <div key={msg.id} className="animate-in slide-in-from-bottom-2 duration-300">
                                    <div className="flex items-center gap-2 mb-1">
                                        <div className="w-6 h-6 rounded-full bg-blue-500/20 border border-blue-500/30 flex items-center justify-center">
                                            <Users size={12} className="text-blue-400" />
                                        </div>
                                        <span className="text-[11px] font-bold text-blue-400">{msg.user}</span>
                                        <span className="text-[10px] text-gray-500 ml-auto">{msg.time}</span>
                                    </div>
                                    <div className="bg-[#0d111d] p-3 rounded-2xl rounded-tl-none border border-white/5 text-xs text-gray-300 leading-relaxed">
                                        {msg.text}
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="p-4 border-t border-white/5">
                            <div className="bg-[#0d111d] rounded-2xl flex items-center p-1 border border-white/5 group focus-within:border-blue-500/50 transition-colors">
                                <input
                                    type="text"
                                    placeholder="Your message"
                                    className="bg-transparent border-none focus:ring-0 text-xs flex-1 px-3 py-2 outline-none placeholder:text-gray-600"
                                />
                                <button className="p-2 text-gray-500 hover:text-blue-400 transition-colors">
                                    <Send size={18} />
                                </button>
                            </div>
                        </div>
                    </section>
                </div>

                {/* Footer Navigation */}
                <footer className="h-20 bg-[#0d111d] border-t border-white/5 flex items-center justify-between px-8 relative">
                    <div className="flex items-center gap-8 text-[11px] font-bold text-gray-500">
                        <span className="cursor-pointer hover:text-white transition-colors">Terms of Service</span>
                        <span className="cursor-pointer hover:text-white transition-colors">Privacy Policy</span>
                        <span className="cursor-pointer hover:text-white transition-colors hidden sm:block">KYC Policy</span>
                        <span className="cursor-pointer hover:text-white transition-colors hidden sm:block">Fairness</span>
                    </div>

                    <div className="flex items-center gap-6">
                        <div className="flex items-center gap-4 opacity-30">
                            <div className="w-6 h-6 bg-white/50 rounded-full" />
                            <div className="w-10 h-4 bg-white/50 rounded-sm" />
                            <div className="w-8 h-4 bg-white/50 rounded-sm" />
                        </div>
                        <button className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center hover:bg-blue-500 transition-colors group">
                            <ChevronRight size={24} className="-rotate-90 group-hover:-translate-y-1 transition-transform" />
                        </button>
                    </div>

                    <div className="absolute left-1/2 -translate-x-1/2 hidden md:flex items-center gap-3">
                        <span className="text-[10px] font-black text-gray-600">UP-X © 2022</span>
                    </div>
                </footer>
            </main>

            <style dangerouslySetInnerHTML={{
                __html: `
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.05); border-radius: 10px; }
        .no-scrollbar::-webkit-scrollbar { display: none; }
        @keyframes bounce-in {
          0% { transform: scale(0.3); opacity: 0; }
          50% { transform: scale(1.05); opacity: 1; }
          70% { transform: scale(0.9); }
          100% { transform: scale(1); }
        }
        .bounce-in { animation: bounce-in 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275); }
      `}} />
        </div>
    );
};

const NavIcon = ({ icon, active = false }) => (
    <div className={`p-2.5 rounded-xl cursor-pointer transition-all duration-300 relative group ${active ? 'bg-blue-600/10 text-blue-400' : 'hover:bg-white/5 hover:text-white'}`}>
        {icon}
        {active && <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-blue-500 rounded-r-full -ml-2.5" />}
        {!active && <div className="absolute left-12 bg-gray-800 text-[10px] text-white px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-50 pointer-events-none">Navigation Item</div>}
    </div>
);

const BetPanel = ({ title, value, setValue, stop, setStop, color, active }) => (
    <div className={`p-4 rounded-3xl border transition-all ${active ? 'bg-blue-500/5 border-blue-500/20 ring-1 ring-blue-500/10' : 'bg-[#151926] border-white/5'}`}>
        <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${active ? 'bg-blue-500' : 'bg-gray-600'}`} />
                <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">{title}</span>
                <span className="text-[10px] font-black text-white px-2 py-0.5 bg-white/5 rounded-md">x{stop.toFixed(2)}</span>
            </div>
            <MoreHorizontal size={16} className="text-gray-600" />
        </div>

        <div className="flex gap-2 h-14">
            <div className="flex-[1.5] bg-[#0d111d] rounded-2xl border border-white/5 flex items-center px-4 relative group transition-colors focus-within:border-blue-500/30">
                <span className="text-gray-500 font-bold mr-2 text-sm">€</span>
                <input
                    type="number"
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                    className="bg-transparent border-none focus:ring-0 w-full p-0 font-bold text-lg outline-none"
                />
            </div>
            <button className={`flex-1 rounded-2xl font-black text-sm tracking-tight transition-all active:scale-95 ${active
                    ? 'bg-blue-500 hover:bg-blue-400 text-white shadow-lg shadow-blue-500/20'
                    : 'bg-[#1d2335] text-gray-400 border border-white/5 hover:bg-[#252c42]'
                }`}>
                BET
            </button>
        </div>

        <div className="flex justify-between mt-4">
            {[50, 100, 500, 1000].map(val => (
                <button key={val} className="px-3 py-1 bg-white/5 hover:bg-white/10 rounded-lg text-[10px] font-bold text-gray-500 transition-colors">
                    +{val}
                </button>
            ))}
            <button className="px-3 py-1 bg-white/5 hover:bg-white/10 rounded-lg text-[10px] font-bold text-gray-500 transition-colors uppercase">Max</button>
        </div>
    </div>
);

export default App;