import React from 'react';
import useStore from '../store/useStore';

export default function Toast() {
    const toastMessage = useStore((s) => s.toastMessage);

    if (!toastMessage) return null;

    return (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] animate-[slideUp_0.3s_ease-out]">
            <div className="bg-slate-900 text-white px-6 py-3 rounded-xl shadow-2xl text-sm font-medium flex items-center gap-2">
                <span className="material-symbols-outlined text-green-400 text-lg">check_circle</span>
                {toastMessage}
            </div>
            <style>{`
        @keyframes slideUp {
          from { opacity: 0; transform: translate(-50%, 20px); }
          to   { opacity: 1; transform: translate(-50%, 0); }
        }
      `}</style>
        </div>
    );
}
