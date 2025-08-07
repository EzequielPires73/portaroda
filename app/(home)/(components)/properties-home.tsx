'use client';

import { categoriesProperties } from "@/lib/categories-properties";
import { useState } from "react";
import PropertyCard from "./property-card";

export function PropertiesHome() {
    const [selectedProperty, setSelectedProperty] = useState<string | null>('Apartamento');

    return (
        <section>
            <div className="container mx-auto p-8 border-t">
                <h2 className="text-3xl font-bold mb-6">Confira os imóveis por categoria</h2>
                <div className="grid grid-cols-8 gap-4">
                    {categoriesProperties.map((item, index) =>
                        <div key={index} onClick={() => setSelectedProperty(item.name)} className={`flex-col gap-2 border ${item.name == selectedProperty && 'border-black font-medium'} rounded-2xl flex items-center justify-start p-4 hover:shadow-md transition-all cursor-pointer`}>
                            <item.icon />
                            <span className="text-center">{item.name}</span>
                        </div>)}
                </div>
                <div className="grid grid-cols-4 gap-4 mt-8">
                    <PropertyCard />
                    <PropertyCard />
                    <PropertyCard />
                    <PropertyCard />
                </div>
            </div>
        </section>
    )
}