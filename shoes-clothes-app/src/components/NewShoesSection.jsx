import React from 'react';
import useStore from '../store/useStore';
import { shoes } from '../data/products';
import ShoeCard from './ShoeCard';

export default function NewShoesSection() {
    const searchQuery = useStore((s) => s.searchQuery);

    const filteredShoes = searchQuery.trim()
        ? shoes.filter(
            (shoe) =>
                shoe.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                shoe.category.toLowerCase().includes(searchQuery.toLowerCase())
        )
        : shoes;

    return (
        <section className="mb-20">
            <div className="flex items-center justify-between mb-8">
                <h2 className="text-3xl font-bold tracking-tight">New Shoes</h2>
                <a className="text-blue-600 font-semibold flex items-center gap-1 hover:underline" href="#">
                    View All <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </a>
            </div>
            {filteredShoes.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {filteredShoes.map((shoe) => (
                        <ShoeCard key={shoe.id} shoe={shoe} />
                    ))}
                </div>
            ) : (
                <div className="text-center py-16 text-slate-400">
                    <span className="material-symbols-outlined text-5xl mb-4 block">search_off</span>
                    <p className="text-lg font-medium">No shoes match "{searchQuery}"</p>
                    <p className="text-sm mt-1">Try a different search term</p>
                </div>
            )}
        </section>
    );
}
