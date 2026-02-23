import React, { useState } from 'react';
import useStore from '../store/useStore';

export default function SearchPanel() {
    const [localQuery, setLocalQuery] = useState('');
    const addToList = useStore((s) => s.addToList);
    const designList = useStore((s) => s.designList);
    const removeFromList = useStore((s) => s.removeFromList);
    const logout = useStore((s) => s.logout);
    const login = useStore((s) => s.login);
    const isLoggedIn = useStore((s) => s.isLoggedIn);
    const showToast = useStore((s) => s.showToast);

    const handleAddToList = () => {
        if (localQuery.trim()) {
            addToList(localQuery);
            showToast(`"${localQuery.trim()}" added to your list!`);
            setLocalQuery('');
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') handleAddToList();
    };

    const handleLogout = () => {
        logout();
        showToast('You have been logged out.');
    };

    const handleLogin = () => {
        login();
        showToast('Welcome back!');
    };

    return (
        <section className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 mb-16">
            <div className="flex flex-col gap-6">
                <div className="flex flex-col md:flex-row items-end gap-4">
                    <label className="flex-1 w-full">
                        <span className="block text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2 ml-1">Search Designs</span>
                        <div className="relative">
                            <input
                                className="w-full h-14 bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 rounded-xl px-4 text-lg focus:ring-4 focus:ring-primary/50 focus:border-blue-400 transition-all"
                                placeholder="Enter design name or style ID..."
                                type="text"
                                value={localQuery}
                                onChange={(e) => setLocalQuery(e.target.value)}
                                onKeyDown={handleKeyDown}
                            />
                        </div>
                    </label>
                    <button
                        id="add-to-list-btn"
                        className="h-14 px-10 bg-primary text-slate-900 font-bold rounded-xl hover:bg-blue-200 transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-100 dark:shadow-none whitespace-nowrap"
                        onClick={handleAddToList}
                    >
                        <span className="material-symbols-outlined">add_circle</span>
                        Add To List
                    </button>
                </div>

                {/* Design List Display */}
                {designList.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                        {designList.map((item, index) => (
                            <span
                                key={index}
                                className="inline-flex items-center gap-1 bg-primary/60 text-slate-800 text-sm font-medium px-3 py-1.5 rounded-full"
                            >
                                {item}
                                <button
                                    onClick={() => removeFromList(item)}
                                    className="material-symbols-outlined text-sm hover:text-red-500 transition-colors"
                                    aria-label={`Remove ${item}`}
                                >
                                    close
                                </button>
                            </span>
                        ))}
                    </div>
                )}

                <div className="flex justify-start">
                    {isLoggedIn ? (
                        <button
                            id="logout-btn"
                            className="flex items-center gap-2 px-6 py-3 text-slate-400 hover:text-red-500 font-medium transition-colors"
                            onClick={handleLogout}
                        >
                            <span className="material-symbols-outlined">logout</span>
                            Logout
                        </button>
                    ) : (
                        <button
                            id="login-btn"
                            className="flex items-center gap-2 px-6 py-3 text-blue-500 hover:text-blue-700 font-medium transition-colors"
                            onClick={handleLogin}
                        >
                            <span className="material-symbols-outlined">login</span>
                            Login
                        </button>
                    )}
                </div>
            </div>
        </section>
    );
}
