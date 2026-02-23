import React from 'react';
import { outfitBannerImage } from '../data/products';

export default function CuratedOutfitBanner() {
    return (
        <section className="mb-20">
            <div className="bg-slate-900 rounded-[2rem] overflow-hidden text-white flex flex-col lg:flex-row">
                <div className="p-12 lg:p-20 flex-1 flex flex-col justify-center">
                    <span className="text-primary font-bold tracking-widest uppercase mb-4 block">Curated Sets</span>
                    <h2 className="text-4xl md:text-5xl font-black leading-tight mb-6">Buy Your Latest Outfit</h2>
                    <p className="text-slate-400 text-lg mb-10 max-w-md">Our stylists have matched the perfect pieces so you don't have to. Complete looks ready for your next event.</p>
                    <div className="flex flex-wrap gap-4">
                        <button className="bg-white text-slate-900 px-8 py-4 rounded-xl font-bold hover:bg-primary transition-colors">Shop Full Looks</button>
                        <button className="bg-slate-800 text-white px-8 py-4 rounded-xl font-bold hover:bg-slate-700 transition-colors">Browse Style Guide</button>
                    </div>
                </div>
                <div className="flex-1 min-h-[400px] relative">
                    <img className="w-full h-full object-cover" alt="Modern fashion outfit flatlay" src={outfitBannerImage} />
                </div>
            </div>
        </section>
    );
}
