import React from 'react';
import useStore from '../store/useStore';

export default function ShoeCard({ shoe }) {
    const toggleFavorite = useStore((s) => s.toggleFavorite);
    const favoriteIds = useStore((s) => s.favoriteIds);
    const addToCart = useStore((s) => s.addToCart);
    const showToast = useStore((s) => s.showToast);

    const isFavorite = favoriteIds.includes(shoe.id);

    const handleFavorite = (e) => {
        e.stopPropagation();
        toggleFavorite(shoe.id);
        showToast(isFavorite ? `Removed "${shoe.name}" from favorites` : `Added "${shoe.name}" to favorites!`);
    };

    const handleAddToCart = () => {
        addToCart(shoe);
        showToast(`"${shoe.name}" added to cart!`);
    };

    return (
        <div className="group cursor-pointer" onClick={handleAddToCart}>
            <div className="aspect-square bg-slate-100 rounded-2xl mb-4 overflow-hidden relative">
                <img
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    alt={shoe.alt}
                    src={shoe.image}
                />
                {shoe.isNew && (
                    <div className="absolute top-4 left-4 bg-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest shadow-sm">New</div>
                )}
                {/* Favorite heart overlay */}
                <button
                    onClick={handleFavorite}
                    className={`absolute top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 ${isFavorite
                            ? 'bg-red-500 text-white shadow-lg shadow-red-200'
                            : 'bg-white/80 text-slate-400 opacity-0 group-hover:opacity-100 hover:text-red-500'
                        }`}
                    aria-label={`Toggle favorite for ${shoe.name}`}
                    style={isFavorite ? { fontVariationSettings: "'FILL' 1, 'wght' 400, 'GRAD' 0, 'opsz' 24" } : {}}
                >
                    <span
                        className="material-symbols-outlined text-lg"
                        style={isFavorite ? { fontVariationSettings: "'FILL' 1, 'wght' 400, 'GRAD' 0, 'opsz' 24" } : {}}
                    >
                        favorite
                    </span>
                </button>
            </div>
            <h3 className="font-bold text-lg mb-1">{shoe.name}</h3>
            <p className="text-slate-500 text-sm mb-2">{shoe.category}</p>
            <p className="font-black text-blue-600">${shoe.price.toFixed(2)}</p>
        </div>
    );
}
