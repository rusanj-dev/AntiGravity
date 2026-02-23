import React from 'react';
import { accessories } from '../data/products';
import AccessoryCard from './AccessoryCard';

export default function FinishYourLook() {
    return (
        <section>
            <div className="flex items-center gap-4 mb-8">
                <h2 className="text-3xl font-bold tracking-tight">Finish Your Look</h2>
                <div className="h-px bg-slate-200 flex-1"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {accessories.map((accessory) => (
                    <AccessoryCard key={accessory.id} accessory={accessory} />
                ))}
            </div>
        </section>
    );
}
