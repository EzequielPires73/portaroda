import { ChevronRight } from "lucide-react";
import { HeaderHome } from "../../(home)/(components)/header-home";
import { OrderSelect } from "../(components)/order-select";
import { VehicleCard } from "../(components)/vehicle-card";
import { VehiclesFilter } from "../(components)/vehicles-filter";

export default function VehiclesPage() {
    return (
        <div className="flex relative pt-[72px] bg-gray-50">
            <HeaderHome />
            <VehiclesFilter />
            <section className="flex flex-col gap-4 p-8 w-full">
                <div className="flex justify-between items-end">
                    <div>
                    <div className="flex items-center gap-2">
                        <span className="text-sm font-medium">Início</span>
                        <ChevronRight size={12}/>
                        <span className="text-sm font-medium">Veículos</span>
                    </div>
                    <span className="text-xl font-semibold">96.155 Carros à venda</span>
                    </div>
                    <OrderSelect />
                </div>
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
            </section>
        </div>
    )
}