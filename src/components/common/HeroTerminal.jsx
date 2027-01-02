import { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence, useDragControls, useMotionValue, animate } from 'framer-motion';
import { FiTerminal, FiX, FiMinus, FiMaximize2, FiMinimize2 } from 'react-icons/fi';
import { personalData } from '../../data/personal';
import { educationTimeline } from '../../data/education';
import { projectsData } from '../../data/projects';

const btech = educationTimeline[educationTimeline.length - 1];
const projectNames = projectsData
  .filter((p) => p.name !== personalData.displayName)
  .map((p) => p.name);

const QUICK_COMMANDS = ['help', 'whoami', 'projects', 'edu', 'contact', 'clear'];

function buildCommandOutput(rawCmd) {
  const normalized = rawCmd.trim().toLowerCase();

  switch (normalized) {
    case 'help':
      return [
        { text: 'Commands: whoami, stack, projects, edu, contact, clear', color: '#A5B4FC' },
        { text: 'Tip: Type any command + Enter.', color: '#64748B' },
      ];
    case 'whoami':
    case 'about':
      return [
        { text: `${personalData.name} (${personalData.location})`, color: '#F8FAFC' },
        { text: `${btech.degree} — ${btech.institution}`, color: '#94A3B8' },
        { text: `${btech.achievements.join(' · ')}`, color: '#38BDF8' },
      ];
    case 'stack':
    case 'skills':
      return [
        { text: 'Languages : Java, Python, C, JavaScript, SQL', color: '#E2E8F0' },
        { text: 'Backend   : Spring Boot, Spring MVC, Microservices, JWT, REST', color: '#60A5FA' },
        { text: 'Frontend  : React, Tailwind CSS, Framer Motion', color: '#38BDF8' },
        { text: 'Data/Ops  : PostgreSQL, MySQL, Hibernate/JPA, Docker, AWS', color: '#34D399' },
      ];
    case 'projects':
      return [
        { text: `Featured (${projectNames.length}): ${projectNames.join(' · ')}`, color: '#F8FAFC' },
        { text: 'Scroll down to #projects for architecture & live demos.', color: '#64748B' },
      ];
    case 'edu':
    case 'education':
      return [
        { text: `${btech.degree} (${btech.period})`, color: '#F8FAFC' },
        { text: `${btech.institution} · ${btech.achievements[0]}`, color: '#34D399' },
        { text: `${btech.achievements[2]}`, color: '#A78BFA' },
      ];
    case 'contact':
      return [
        { text: `email  : ${personalData.email}`, color: '#38BDF8' },
        { text: `github : ${personalData.github.replace('https://', '')}`, color: '#94A3B8' },
      ];
    default:
      return [
        { text: `command not found: ${rawCmd.trim()} — try "help"`, color: '#F87171' },
      ];
  }
}

export default function HeroTerminal({ onDragStartMove }) {
  const [entries, setEntries] = useState([]);
  const [input, setInput] = useState('');
  const [cmdHistory, setCmdHistory] = useState([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const [windowState, setWindowState] = useState('closed'); // 'normal' | 'minimized' | 'maximized' | 'closed'

  const bodyRef = useRef(null);
  const inputRef = useRef(null);
  const constraintsRef = useRef(null);
  const focusTimerRef = useRef(null);
  const nextId = useRef(1);
  const savedPos = useRef({ x: 0, y: 0 });

  const dragControls = useDragControls();
  const dragX = useMotionValue(0);
  const dragY = useMotionValue(0);

  const isMinimized = windowState === 'minimized';
  const isMaximized = windowState === 'maximized';
  const isClosed = windowState === 'closed';

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [entries, windowState]);

  useEffect(() => {
    return () => {
      if (focusTimerRef.current) clearTimeout(focusTimerRef.current);
    };
  }, []);

  const animatePosition = (targetX, targetY) => {
    animate(dragX, targetX, { type: 'spring', stiffness: 320, damping: 28 });
    animate(dragY, targetY, { type: 'spring', stiffness: 320, damping: 28 });
  };

  const handleClose = () => {
    setWindowState('closed');
  };

  const handleReopen = () => {
    dragX.set(0);
    dragY.set(0);
    savedPos.current = { x: 0, y: 0 };
    setWindowState('normal');
    if (focusTimerRef.current) clearTimeout(focusTimerRef.current);
    focusTimerRef.current = window.setTimeout(() => inputRef.current?.focus(), 180);
  };

  const handleMinimize = () => {
    if (isMaximized) {
      animatePosition(savedPos.current.x, savedPos.current.y);
      setWindowState('minimized');
      return;
    }
    setWindowState((prev) => (prev === 'minimized' ? 'normal' : 'minimized'));
  };

  const handleMaximize = () => {
    if (isMaximized) {
      animatePosition(savedPos.current.x, savedPos.current.y);
      setWindowState('normal');
    } else {
      savedPos.current = { x: dragX.get(), y: dragY.get() };
      animatePosition(0, 0);
      setWindowState('maximized');
    }
  };

  const runCommand = (raw) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    if (trimmed.toLowerCase() === 'clear') {
      setEntries([]);
    } else {
      const outputLines = buildCommandOutput(trimmed);
      setEntries((prev) => [
        ...prev,
        { id: nextId.current++, cmd: trimmed, lines: outputLines },
      ]);
    }

    setCmdHistory((prev) => [trimmed, ...prev.slice(0, 19)]);
    setHistoryIdx(-1);
    setInput('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    runCommand(input);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (cmdHistory.length === 0) return;
      const next = Math.min(historyIdx + 1, cmdHistory.length - 1);
      setHistoryIdx(next);
      setInput(cmdHistory[next]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIdx <= 0) {
        setHistoryIdx(-1);
        setInput('');
      } else {
        const next = historyIdx - 1;
        setHistoryIdx(next);
        setInput(cmdHistory[next]);
      }
    }
  };

  const widthClasses = isMaximized
    ? 'w-full max-w-[640px]'
    : isMinimized
      ? 'w-[280px] sm:w-[300px]'
      : 'w-full max-w-[380px]';

  const floatingWindow =
    typeof document !== 'undefined'
      ? createPortal(
          <AnimatePresence>
            {!isClosed && (
              <div
                ref={constraintsRef}
                className="fixed inset-x-3 sm:inset-x-6 top-[88px] bottom-4 pointer-events-none z-[500] flex items-end justify-end"
              >
                <motion.div
                  key="terminal-window"
                  drag
                  dragControls={dragControls}
                  dragListener={false}
                  dragConstraints={constraintsRef}
                  dragElastic={0.04}
                  dragMomentum={false}
                  onDragStart={() => onDragStartMove?.()}
                  style={{ x: dragX, y: dragY }}
                  initial={{ opacity: 0, scale: 0.92, y: 18 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.88, y: 12 }}
                  whileDrag={{ scale: 1.015 }}
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => {
                    if (!isMinimized) inputRef.current?.focus();
                  }}
                  className={`
                    pointer-events-auto relative ${widthClasses}
                    rounded-[18px] border-[3.5px] border-[#111111]
                    bg-[#111111]
                    shadow-[8px_8px_0px_#111111]
                    overflow-hidden select-text text-left
                    transition-[max-width,width] duration-300 ease-out
                  `}
                >
                  {/* Draggable Comic OS titlebar */}
                  <div
                    onPointerDown={(e) => dragControls.start(e)}
                    onDoubleClick={handleMaximize}
                    title="Drag to move · Double-click to maximize"
                    className="
                      flex items-center justify-between px-3.5 py-2.5
                      border-b-[3.5px] border-[#111111] bg-[#FFD60A]
                      cursor-grab active:cursor-grabbing select-none touch-none
                    "
                  >
                    <div
                      onPointerDown={(e) => e.stopPropagation()}
                      onDoubleClick={(e) => e.stopPropagation()}
                      className="flex items-center gap-1.5"
                    >
                      <button
                        type="button"
                        onClick={handleClose}
                        aria-label="Close terminal"
                        title="Close"
                        className="w-5 h-5 rounded-full bg-[#FF5D8F] border-2 border-[#111111] flex items-center justify-center cursor-pointer hover:scale-105 transition-transform"
                      >
                        <FiX className="w-2.5 h-2.5 text-[#111111] stroke-[3]" />
                      </button>

                      <button
                        type="button"
                        onClick={handleMinimize}
                        aria-label={isMinimized ? 'Restore terminal' : 'Minimize terminal'}
                        title={isMinimized ? 'Restore' : 'Minimize'}
                        className="w-5 h-5 rounded-full bg-[#FFF8E7] border-2 border-[#111111] flex items-center justify-center cursor-pointer hover:scale-105 transition-transform"
                      >
                        <FiMinus className="w-2.5 h-2.5 text-[#111111] stroke-[3]" />
                      </button>

                      <button
                        type="button"
                        onClick={handleMaximize}
                        aria-label={isMaximized ? 'Restore terminal size' : 'Maximize terminal'}
                        title={isMaximized ? 'Restore' : 'Maximize'}
                        className="w-5 h-5 rounded-full bg-[#4ADE80] border-2 border-[#111111] flex items-center justify-center cursor-pointer hover:scale-105 transition-transform"
                      >
                        {isMaximized ? (
                          <FiMinimize2 className="w-2.5 h-2.5 text-[#111111] stroke-[3]" />
                        ) : (
                          <FiMaximize2 className="w-2.5 h-2.5 text-[#111111] stroke-[3]" />
                        )}
                      </button>
                    </div>

                    <div className="flex items-center gap-1.5 font-mono text-[11px] font-black uppercase tracking-wider text-[#111111] pointer-events-none">
                      <FiTerminal className="w-3.5 h-3.5 stroke-[2.5]" />
                      <span>LalithOS — tty1</span>
                    </div>

                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#111111] text-[#4ADE80] font-mono text-[9px] font-black uppercase pointer-events-none">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#4ADE80] animate-pulse" />
                      {isMinimized ? 'min' : 'live'}
                    </span>
                  </div>

                  {/* Collapsible body + quick commands */}
                  <AnimatePresence initial={false}>
                    {!isMinimized && (
                      <motion.div
                        key="terminal-body"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden bg-[#111111]"
                      >
                        <div
                          ref={bodyRef}
                          className={`
                            px-3.5 py-3 overflow-y-auto font-mono text-[11px] sm:text-xs leading-relaxed space-y-2.5 cursor-text
                            ${isMaximized ? 'h-[min(50dvh,360px)]' : 'h-[205px] sm:h-[225px]'}
                            transition-[height] duration-300 ease-out
                          `}
                        >
                          <div className="space-y-0.5 text-[#38BDF8]">
                            <div>LalithOS v1.0.0 (tty1)</div>
                            <div>Type &quot;help&quot; to see available commands.</div>
                          </div>

                          {entries.map((entry) => (
                            <div key={entry.id} className="space-y-0.5">
                              <div className="flex items-center gap-1.5 text-white/95">
                                <span className="text-[#4ADE80] shrink-0">guest@lalith:~$</span>
                                <span>{entry.cmd}</span>
                              </div>
                              {entry.lines.map((line, i) => (
                                <div
                                  key={i}
                                  className="pl-2 break-words"
                                  style={{ color: line.color }}
                                >
                                  {line.text}
                                </div>
                              ))}
                            </div>
                          ))}

                          {/* Live input prompt */}
                          <form onSubmit={handleSubmit} className="flex items-center gap-1.5 pt-0.5">
                            <label htmlFor="hero-terminal-input" className="sr-only">
                              Terminal command input
                            </label>
                            <span className="text-[#4ADE80] shrink-0">guest@lalith:~$</span>
                            <div className="relative flex-1 min-w-0 flex items-center">
                              {input.length === 0 && (
                                <span
                                  aria-hidden="true"
                                  className="pointer-events-none absolute left-0 text-white/95 animate-pulse leading-none"
                                >
                                  █
                                </span>
                              )}
                              <input
                                ref={inputRef}
                                id="hero-terminal-input"
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyDown={handleKeyDown}
                                autoComplete="off"
                                spellCheck="false"
                                className={`
                                  w-full bg-transparent border-0 outline-none
                                  text-white font-mono text-[11px] sm:text-xs
                                  ${input.length === 0 ? 'caret-transparent' : 'caret-[#4ADE80]'}
                                `}
                              />
                            </div>
                          </form>
                        </div>

                        {/* Quick command chips */}
                        <div className="flex flex-wrap items-center gap-1.5 px-3 py-2 border-t-[2.5px] border-white/15 bg-[#181818]">
                          {QUICK_COMMANDS.map((cmd) => (
                            <button
                              key={cmd}
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                runCommand(cmd);
                                inputRef.current?.focus();
                              }}
                              className="
                                px-2.5 py-0.5 rounded-md border border-white/20 bg-white/[0.06]
                                font-mono text-[10px] font-bold text-[#FFF8E7]
                                hover:text-[#111111] hover:border-[#FFD60A] hover:bg-[#FFD60A]
                                transition-colors cursor-pointer
                              "
                            >
                              {cmd}
                            </button>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              </div>
            )}
          </AnimatePresence>,
          document.body
        )
      : null;

  return (
    <>
      <button
        type="button"
        onClick={() => (isClosed ? handleReopen() : handleClose())}
        className="
          inline-flex items-center gap-2 px-5 py-2.5
          rounded-xl border-[3px] border-[#111111]
          bg-[#FFF8E7] text-[#111111]
          shadow-[4px_4px_0px_#111111]
          font-mono text-xs font-black uppercase tracking-[0.12em]
          hover:bg-[#FFD60A] hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_#111111]
          active:translate-x-[3px] active:translate-y-[3px] active:shadow-none
          transition-all cursor-pointer select-none
        "
      >
        <FiTerminal className="w-4 h-4 stroke-[2.5]" />
        <span>{isClosed ? 'Open Terminal' : 'Hide Terminal'}</span>
      </button>

      {floatingWindow}
    </>
  );
}
