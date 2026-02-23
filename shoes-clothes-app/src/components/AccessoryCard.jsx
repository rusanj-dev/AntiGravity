import React from 'react';
import useStore from '../store/useStore';

export default function AccessoryCard({ accessory }) {
    const addToCart = useStore((s) => s.addToCart);
    const showToast = useStore((s) => s.showToast);

    const handleAdd = () => {
        addToCart(accessory);
        showToast(`"${accessory.name}" added to cart!`);
    };

    return (
        <div className="flex gap-4 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 hover:shadow-md transition-shadow">
            <div className="h-24 w-24 rounded-xl bg-slate-100 overflow-hidden flex-shrink-0">
                <img className="w-full h-full object-cover" alt={accessory.alt} src={accessory.image} />
            </div>
            <div className="flex flex-col justify-center">
                <h4 className="font-bold">{accessory.name}</h4>
                <p className="text-sm text-slate-500 mb-2">{accessory.category}</p>
                <button
                    className="text-blue-600 text-sm font-bold flex items-center gap-1"
                    onClick={handleAdd}
                >
                    Add <span className="material-symbols-outlined text-xs">add</span>
                </button>
            </div>
        </div>
    );
}
