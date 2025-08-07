'use client';

import {SearchButton} from "./search-button";

export function HeroHome() {
    return (
        <section className="border-b border-dashed border-spacing-6">
            <div className="container mx-auto flex p-8 pb-0 min-h-[500px]">
                <div className="flex-1 flex flex-col justify-center gap-8">
                    <h1 className="text-5xl font-bold max-w-xl">Encontre milhões de imóveis, carros e motos.</h1>
                    <SearchButton />
                    <div className="grid grid-cols-4 gap-4">
                        <div className="hover:shadow-md transition-all cursor-pointer p-4 bg-red-50 rounded-2xl flex flex-col gap-2 border-red-100 border">
                            <img src={'/icons/imoveis-aluguel.svg'} className="text-red-500 w-8" />
                            <span className="font-medium text-red-950">Imóveis para alugar</span>
                        </div>
                        <div className="hover:shadow-md transition-all cursor-pointer p-4 bg-red-50 rounded-2xl flex flex-col gap-2 border-red-100 border">
                            <img src={'/icons/imoveis-venda.svg'} className="text-red-500 w-8" />
                            <span className="font-medium text-red-950">Imóveis à venda</span>
                        </div>
                        <div className="hover:shadow-md transition-all cursor-pointer p-4 bg-red-50 rounded-2xl flex flex-col gap-2 border-red-100 border">
                            <img src={'/icons/carros.svg'} className="text-red-500 w-8" />
                            <span className="font-medium text-red-950">Carros à venda</span>
                        </div>
                        <div className="hover:shadow-md transition-all cursor-pointer p-4 bg-red-50 rounded-2xl flex flex-col gap-2 border-red-100 border">
                            <img src={'/icons/motos.svg'} className="text-red-500 h-8 w-fit" />
                            <span className="font-medium text-red-950">Motos à venda</span>
                        </div>
                    </div>
                </div>
                <div className="flex-1 flex justify-end items-end">
                    <img src="/hero-image.png" alt="" className="w-[300px]" />
                </div>
            </div>
        </section>
    )
}