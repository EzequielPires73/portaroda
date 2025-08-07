'use client';
import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { VehicleCard } from "./vehicle-card";

const vehicles = [
    {
        brand: "Chevrolet",
        image: "/brands/chevrolet.avif",
        models: [
            { name: "Prisma", image: "/models/chevrolet-prisma.webp" },
            { name: "S10", image: "/models/chevrolet-s10.webp" },
            { name: "Onix", image: "/models/chevrolet-onix.webp" },
            { name: "Cruze", image: "/models/chevrolet-cruze.webp" },
        ]
    },
    {
        brand: "Fiat",
        image: "/brands/fiat.avif",
        models: [
            { name: "Palio", image: "/models/fiat-palio.webp" },
            { name: "Siena", image: "/models/fiat-siena.webp" },
            { name: "Strada", image: "/models/fiat-strada.jpg" },
            { name: "Uno", image: "/models/fiat-uno.webp" },
        ]
    },
    {
        brand: "Ford",
        image: "/brands/ford.avif",
        models: [
            { name: "Ecosport", image: "/models/ford-ecosport.webp" },
            { name: "Fiesta", image: "/models/ford-fiesta.webp" },
            { name: "Focus", image: "/models/ford-focus.webp" },
            { name: "Ka", image: "/models/ford-ka.webp" },
        ]
    },
    {
        brand: "Volkswagen",
        image: "/brands/volkswagen.avif",
        models: [
            { name: "Gol", image: "/models/gol.webp" },
            { name: "Fox", image: "/models/volkswagen-fox.webp" },
            { name: "Jetta", image: "/models/volkswagen-jetta.webp" },
            { name: "Saveiro", image: "/models/volkswagen-saveiro.webp" },
        ]
    },
    {
        brand: "Honda",
        image: "/brands/honda.avif",
        models: [
            { name: "City", image: "/models/honda-city.webp" },
            { name: "Civic", image: "/models/honda-civic.webp" },
            { name: "CRV", image: "/models/honda-crv.webp" },
            { name: "Fit", image: "/models/honda-fit.webp" },
        ]
    },
    {
        brand: "Hyundai",
        image: "/brands/hyundai.avif",
        models: [
            { name: "HB20", image: "/models/hyundai-hb20.webp" },
            { name: "HB20s", image: "/models/hyundai-hb20s.webp" },
            { name: "ix35", image: "/models/hyundai-ix35.webp" },
            { name: "Tucson", image: "/models/hyundai-tucson.webp" },
        ]
    },
    {
        brand: "Renault",
        image: "/brands/renault.avif",
        models: [
            { name: "Duster", image: "/models/renault-duster.webp" },
            { name: "Kwid", image: "/models/renault-kwid.webp" },
            { name: "Logan", image: "/models/renault-logan.webp" },
            { name: "Sandero", image: "/models/renault-sandero.webp" },
        ]
    },
    {
        brand: "Toyota",
        image: "/brands/toyota.avif",
        models: [
            { name: "Corolla", image: "/models/toyota-corolla.webp" },
            { name: "Etios", image: "/models/toyota-etios.webp" },
            { name: "Hilux SW4", image: "/models/toyota-hilux-sw4.webp" },
            { name: "Hilux", image: "/models/toyota-hilux.webp" },
        ]
    },
];


export function VehiclesHome() {
    const [selectedBrand, setSelectedBrand] = useState<string | null>('Chevrolet');

    return (
        <section>
            <div className="container mx-auto p-8">
                <h2 className="text-3xl font-bold mb-6">Confira os carros mais procurados</h2>
                <div className="grid grid-cols-8 gap-4">
                    {vehicles.map((item, index) =>
                        <div key={index} onClick={() => setSelectedBrand(item.brand)} className={`flex-col gap-2 border ${item.brand == selectedBrand && 'border-black font-medium'} rounded-2xl flex items-center justify-center p-4 hover:shadow-md transition-all cursor-pointer`}>
                            <img src={item.image} alt="" className="h-8" />
                            <span>{item.brand}</span>
                        </div>)}
                </div>
                <div className="grid grid-cols-5 gap-4 mt-6">
                    {vehicles.find((item, index) => item.brand == selectedBrand)?.models.map((model, index) => (
                        <div key={index} className="flex flex-col items-center justify-center p-4 gap-2 border-r border-dashed cursor-pointer">
                            <img src={model.image} alt="" className="h-20" />
                            <span className="font-semibold">{model.name}</span>
                        </div>
                    ))}
                    <div className="flex flex-col items-center justify-center p-4 gap-2 cursor-pointer">
                        <ArrowRight className="text-red-500" />
                        <span className="text-center font-semibold text-red-500">Todos os modelos <br />{selectedBrand}</span>
                    </div>
                </div>
                <div className="grid grid-cols-4 gap-4 mt-8">
                    <VehicleCard
                        brandLogo="/brands/chevrolet.avif"
                        image="/carro.jpeg"
                        title="Chevrolet Prisma"
                        description="Prisma 1.4 LTZ 2018/2019, completo, com apenas 30.000 km rodados, único dono, manual e chave reserva."
                        tags={['Completo', 'Único dono', 'Manual']}
                        year="2018"
                        mileage="30.000 km"
                        location="São Paulo, SP"
                        price="R$ 45.000"
                    />
                    <VehicleCard
                        brandLogo="/brands/chevrolet.avif"
                        image="/carro.jpeg"
                        title="Chevrolet Prisma"
                        description="Prisma 1.4 LTZ 2018/2019, completo, com apenas 30.000 km rodados, único dono, manual e chave reserva."
                        tags={['Completo', 'Único dono', 'Manual']}
                        year="2018"
                        mileage="30.000 km"
                        location="São Paulo, SP"
                        price="R$ 45.000"
                    />
                    <VehicleCard
                        brandLogo="/brands/chevrolet.avif"
                        image="/carro.jpeg"
                        title="Chevrolet Prisma"
                        description="Prisma 1.4 LTZ 2018/2019, completo, com apenas 30.000 km rodados, único dono, manual e chave reserva."
                        tags={['Completo', 'Único dono', 'Manual']}
                        year="2018"
                        mileage="30.000 km"
                        location="São Paulo, SP"
                        price="R$ 45.000"
                    />
                    <VehicleCard
                        brandLogo="/brands/chevrolet.avif"
                        image="/carro.jpeg"
                        title="Chevrolet Prisma"
                        description="Prisma 1.4 LTZ 2018/2019, completo, com apenas 30.000 km rodados, único dono, manual e chave reserva."
                        tags={['Completo', 'Único dono', 'Manual']}
                        year="2018"
                        mileage="30.000 km"
                        location="São Paulo, SP"
                        price="R$ 45.000"
                    />
                </div>
            </div>
        </section>
    )
}