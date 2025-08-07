import { HeaderHome } from "../../(home)/(components)/header-home";
import PropertyCard from "../(components)/property-card";
import { PropertiesFilter } from "../(components)/properties-filter";
import { ChevronRight } from "lucide-react";
import { OrderSelect } from "@/app/veiculos/(components)/order-select";

export default function VehiclesPage() {
    return (
        <div className="flex relative pt-[72px]">
            <HeaderHome />
            <PropertiesFilter />
            <section className="flex flex-col gap-4 p-8 w-full">
                <div className="flex justify-between items-end">
                    <div>
                        <div className="flex items-center gap-2">
                            <span className="text-sm font-medium">Início</span>
                            <ChevronRight size={12} />
                            <span className="text-sm font-medium">Veículos</span>
                        </div>
                        <span className="text-xl font-semibold">96.155 Carros à venda</span>
                    </div>
                    <OrderSelect />
                </div>
                <PropertyCard />
                <PropertyCard />
                <PropertyCard />
                <PropertyCard />
                <PropertyCard />
                <PropertyCard />
            </section>
        </div>
    )
}