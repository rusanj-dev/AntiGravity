import React from 'react';

export default function Footer() {
    return (
        <footer className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 py-12 mt-20">
            <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
                <div className="flex items-center gap-2">
                    <div className="bg-primary/50 p-1 rounded text-slate-900">
                        <span className="material-symbols-outlined text-xl">shopping_bag</span>
                    </div>
                    <span className="text-lg font-bold tracking-tight">Shoes &amp; Clothes</span>
                </div>
                <div className="flex flex-wrap justify-center gap-8 text-sm text-slate-500 font-medium">
                    <a className="hover:text-slate-900 transition-colors" href="#">Privacy Policy</a>
                    <a className="hover:text-slate-900 transition-colors" href="#">Terms of Service</a>
                    <a className="hover:text-slate-900 transition-colors" href="#">Shipping Info</a>
                    <a className="hover:text-slate-900 transition-colors" href="#">Contact Support</a>
                </div>
                <p className="text-sm text-slate-400">© 2024 Shoes &amp; Clothes. All rights reserved.</p>
            </div>
        </footer>
    );
}
