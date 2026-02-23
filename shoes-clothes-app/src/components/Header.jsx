import React from 'react';
import useStore from '../store/useStore';
import { userAvatar } from '../data/products';

export default function Header() {
    const searchQuery = useStore((s) => s.searchQuery);
    const setSearchQuery = useStore((s) => s.setSearchQuery);
    const favoriteIds = useStore((s) => s.favoriteIds);
    const cartItems = useStore((s) => s.cartItems);
    const getCartCount = useStore((s) => s.getCartCount);
    const isLoggedIn = useStore((s) => s.isLoggedIn);

    const cartCount = getCartCount();
    const favCount = favoriteIds.length;

    return (
        <header className="sticky top-0 z-50 bg-white/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
            <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
                <div className="flex items-center gap-10">
                    <div className="flex items-center gap-2">
                        <div className="bg-primary p-2 rounded-lg text-slate-900">
                            <span className="material-symbols-outlined text-3xl">shopping_bag</span>
                        </div>
                        <span className="text-xl font-black tracking-tight uppercase">S&amp;C</span>
                    </div>
                    <nav className="hidden md:flex items-center gap-8">
                        <a className="text-sm font-semibold hover:text-blue-600 transition-colors" href="#">Home</a>
                        <a className="text-sm font-semibold hover:text-blue-600 transition-colors" href="#">Collections</a>
                        <a className="text-sm font-semibold hover:text-blue-600 transition-colors" href="#">New Arrivals</a>
                        <a className="text-sm font-semibold hover:text-blue-600 transition-colors" href="#">Sale</a>
                    </nav>
                </div>
                <div className="flex items-center gap-6">
                    <div className="relative hidden lg:block w-64">
                        <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">search</span>
                        <input
                            className="w-full bg-slate-100 dark:bg-slate-800 border-none rounded-full py-2 pl-10 pr-4 text-sm focus:ring-2 focus:ring-blue-200"
                            placeholder="Quick find..."
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                    <button className="relative material-symbols-outlined text-slate-600 dark:text-slate-400 hover:text-slate-900" aria-label="Favorites">
                        favorite
                        {favCount > 0 && (
                            <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center">
                                {favCount}
                            </span>
                        )}
                    </button>
                    <button className="relative material-symbols-outlined text-slate-600 dark:text-slate-400 hover:text-slate-900" aria-label="Cart">
                        shopping_cart
                        {cartCount > 0 && (
                            <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center">
                                {cartCount}
                            </span>
                        )}
                    </button>
                    <div className="h-10 w-10 rounded-full bg-primary flex items-center justify-center overflow-hidden border border-slate-200">
                        {isLoggedIn ? (
                            <img className="w-full h-full object-cover" alt="User profile picture female portrait" src={userAvatar} />
                        ) : (
                            <span className="material-symbols-outlined text-slate-500">person</span>
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
}
