import React, { useState, useEffect, useCallback } from 'react';
import { AuthenticationState } from './types';
import { BrainIcon, CheckCircleIcon, XCircleIcon, FingerPrintIcon } from './components/Icons';
import BrainwaveVisualizer from './components/BrainwaveVisualizer';
import StatusIndicator from './components/StatusIndicator';

const App: React.FC = () => {
  const [authState, setAuthState] = useState<AuthenticationState>(AuthenticationState.IDLE);
  const [showStatus, setShowStatus] = useState<boolean>(false);

  const handleStartScan = useCallback(() => {
    setAuthState(AuthenticationState.SCANNING);
    setShowStatus(true);
  }, []);

  const handleReset = useCallback(() => {
    setAuthState(AuthenticationState.IDLE);
    setShowStatus(false);
  }, []);

  useEffect(() => {
    // FIX: Replaced NodeJS.Timeout with ReturnType<typeof setTimeout> for browser compatibility.
    let timer: ReturnType<typeof setTimeout>;
    if (authState === AuthenticationState.SCANNING) {
      timer = setTimeout(() => {
        const success = Math.random() > 0.3; // 70% chance of success
        setAuthState(success ? AuthenticationState.SUCCESS : AuthenticationState.FAILURE);
      }, 7000); // Simulate a 7-second scan
    }
    return () => clearTimeout(timer);
  }, [authState]);

  const renderContent = () => {
    switch (authState) {
      case AuthenticationState.SCANNING:
        return (
          <div className="w-full max-w-4xl mx-auto flex flex-col items-center justify-center text-center p-4">
            <h2 className="font-orbitron text-2xl md:text-3xl text-cyan-300 mb-4 filter drop-shadow-[0_0_5px_rgba(0,255,255,0.7)]">
              ANALYZING NEURAL SIGNATURE
            </h2>
            <div className="w-full h-64 md:h-96 bg-black bg-opacity-50 rounded-lg border-2 border-cyan-500/30 p-4 backdrop-blur-sm">
              <BrainwaveVisualizer />
            </div>
            <div className="mt-6 w-full max-w-md">
              <StatusIndicator isScanning={showStatus} />
            </div>
          </div>
        );
      case AuthenticationState.SUCCESS:
        return (
          <div className="text-center flex flex-col items-center gap-6 animate-fade-in">
            <CheckCircleIcon className="w-24 h-24 text-green-400 filter drop-shadow-[0_0_10px_rgba(74,222,128,0.8)]" />
            <h2 className="font-orbitron text-3xl md:text-4xl text-green-300">Authentication Successful</h2>
            <p className="text-gray-300 text-lg">Welcome, Authorized User.</p>
            <button
              onClick={handleReset}
              className="mt-4 px-8 py-3 bg-green-500/20 border-2 border-green-500 text-green-300 font-orbitron rounded-full hover:bg-green-500/40 hover:shadow-[0_0_15px_rgba(74,222,128,0.6)] transition-all duration-300"
            >
              LOGOUT
            </button>
          </div>
        );
      case AuthenticationState.FAILURE:
        return (
          <div className="text-center flex flex-col items-center gap-6 animate-fade-in">
            <XCircleIcon className="w-24 h-24 text-red-400 filter drop-shadow-[0_0_10px_rgba(248,113,113,0.8)]" />
            <h2 className="font-orbitron text-3xl md:text-4xl text-red-300">Access Denied</h2>
            <p className="text-gray-300 text-lg">Neural signature mismatch. Please try again.</p>
            <button
              onClick={handleReset}
              className="mt-4 px-8 py-3 bg-red-500/20 border-2 border-red-500 text-red-300 font-orbitron rounded-full hover:bg-red-500/40 hover:shadow-[0_0_15px_rgba(248,113,113,0.6)] transition-all duration-300"
            >
              RETRY
            </button>
          </div>
        );
      case AuthenticationState.IDLE:
      default:
        return (
          <div className="text-center flex flex-col items-center gap-6 animate-fade-in">
            <BrainIcon className="w-24 h-24 text-cyan-300 animate-pulse-slow filter drop-shadow-[0_0_10px_rgba(0,255,255,0.6)]" />
            <h2 className="font-orbitron text-3xl md:text-4xl text-gray-100">Brainwave Authentication</h2>
            <p className="text-gray-400 text-lg max-w-md">Place your finger on the scanner to initiate neural synchronization.</p>
            <button
              onClick={handleStartScan}
              className="mt-4 p-8 bg-cyan-500/10 border-2 border-cyan-500 rounded-full group hover:bg-cyan-500/20 hover:shadow-[0_0_20px_rgba(0,255,255,0.5)] transition-all duration-300"
            >
              <FingerPrintIcon className="w-16 h-16 text-cyan-400 group-hover:text-cyan-200 transition-colors" />
            </button>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2240%22%20height%3D%2240%22%20viewBox%3D%220%200%2040%2040%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22%23083344%22%20fill-opacity%3D%220.4%22%3E%3Cpath%20d%3D%22M0%2038.59l2.83-2.83%201.41%201.41L1.41%2040H0v-1.41zM0%201.4l2.83%202.83%201.41-1.41L1.41%200H0v1.41zM38.59%2040l-2.83-2.83%201.41-1.41L40%2038.59V40h-1.41zM40%201.41l-2.83%202.83-1.41-1.41L38.59%200H40v1.41zM20%2018.6l2.83-2.83%201.41%201.41L21.41%2020l2.83%202.83-1.41%201.41L20%2021.41l-2.83%202.83-1.41-1.41L18.59%2020l-2.83-2.83%201.41-1.41L20%2018.59z%22%3E%3C/path%3E%3C/g%3E%3C/svg%3E')] opacity-50"></div>
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-900 to-cyan-900/40"></div>
      
      <main className="z-10 w-full flex flex-col items-center justify-center flex-grow">
        {renderContent()}
      </main>

      <footer className="z-10 text-center py-4 text-gray-500 font-orbitron text-sm">
        <p>NEURAL INTERFACE v2.7.1</p>
      </footer>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-fade-in {
          animation: fadeIn 0.5s ease-out forwards;
        }
        .animate-pulse-slow {
          animation: pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
        @keyframes pulse {
          50% {
            opacity: .7;
          }
        }
      `}</style>
    </div>
  );
};

export default App;