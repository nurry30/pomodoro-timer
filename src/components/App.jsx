import React, { useState, useEffect, useRef } from 'react';
import '../styles/App.css';

const WORK_TIME = 25 * 60; // 25 minutes
const BREAK_TIME = 5 * 60; // 5 minutes

export default function App() {
  const [timeLeft, setTimeLeft] = useState(WORK_TIME);
  const [isRunning, setIsRunning] = useState(false);
  const [isWorkSession, setIsWorkSession] = useState(true);
  const [sessionsCompleted, setSessionsCompleted] = useState(0);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (!isRunning) return;

    intervalRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          // Session completed
          const newIsWorkSession = !isWorkSession;
          setIsWorkSession(newIsWorkSession);

          if (isWorkSession) {
            setSessionsCompleted((s) => s + 1);
            window.electron?.showNotification(
              '番茄钟',
              '工作时间结束！休息一下吧。'
            );
          } else {
            window.electron?.showNotification(
              '番茄钟',
              '休息时间结束！继续加油！'
            );
          }

          return newIsWorkSession ? BREAK_TIME : WORK_TIME;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(intervalRef.current);
  }, [isRunning, isWorkSession]);

  const toggleTimer = () => {
    setIsRunning(!isRunning);
  };

  const resetTimer = () => {
    setIsRunning(false);
    setTimeLeft(WORK_TIME);
    setIsWorkSession(true);
  };

  const skipSession = () => {
    setIsRunning(false);
    const newIsWorkSession = !isWorkSession;
    setIsWorkSession(newIsWorkSession);
    setTimeLeft(newIsWorkSession ? BREAK_TIME : WORK_TIME);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const progressPercent = isWorkSession
    ? ((WORK_TIME - timeLeft) / WORK_TIME) * 100
    : ((BREAK_TIME - timeLeft) / BREAK_TIME) * 100;

  return (
    <div className="app">
      <div className="container">
        <h1>番茄钟</h1>

        <div className={`status ${isWorkSession ? 'work' : 'break'}`}>
          {isWorkSession ? '工作时间' : '休息时间'}
        </div>

        <div className="timer-display">
          <div className="progress-ring">
            <svg width="200" height="200">
              <circle
                cx="100"
                cy="100"
                r="90"
                fill="none"
                stroke="#e0e0e0"
                strokeWidth="8"
              />
              <circle
                cx="100"
                cy="100"
                r="90"
                fill="none"
                stroke={isWorkSession ? '#ff6b6b' : '#51cf66'}
                strokeWidth="8"
                strokeDasharray={`${(progressPercent / 100) * 565.48} 565.48`}
                strokeLinecap="round"
                style={{ transition: 'stroke-dasharray 1s linear' }}
              />
            </svg>
            <div className="time">{formatTime(timeLeft)}</div>
          </div>
        </div>

        <div className="controls">
          <button
            className={`btn btn-primary ${isRunning ? 'pause' : 'play'}`}
            onClick={toggleTimer}
          >
            {isRunning ? '暂停' : '开始'}
          </button>
          <button className="btn btn-secondary" onClick={skipSession}>
            跳过
          </button>
          <button className="btn btn-secondary" onClick={resetTimer}>
            重置
          </button>
        </div>

        <div className="stats">
          <div className="stat-item">
            <span className="stat-label">已完成番茄钟</span>
            <span className="stat-value">{sessionsCompleted}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
