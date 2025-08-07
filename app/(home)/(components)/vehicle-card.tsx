import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Calendar, MapPin, Heart, Gauge } from "lucide-react";
import Link from "next/link";

interface VehicleCardProps {
    image: string;
    brandLogo: string;
    title: string;
    description: string;
    tags: string[];
    year: string;
    mileage: string;
    location: string;
    price: string;
}

export function VehicleCard({
    image,
    brandLogo,
    title,
    description,
    tags,
    year,
    mileage,
    location,
    price,
}: VehicleCardProps) {
    return (
        <Link href={'/veiculos/carro-a-venda/onix/2014/1'}>
            <Card className="w-full max-w-sm border rounded-2xl overflow-hidden shadow-sm py-0">
                {/* Imagem do veículo */}
                <div className="relative h-48">
                    <Image
                        src={image}
                        alt={title}
                        fill
                        className="object-cover"
                    />
                    {/* Botão favorito */}
                    <button className="absolute top-2 right-2 bg-white p-2 rounded-full shadow hover:bg-gray-100">
                        <Heart className="w-5 h-5 text-gray-600" />
                    </button>
                </div>

                {/* Conteúdo */}
                <CardContent className="p-4 space-y-3 pt-0">
                    {/* Marca e Título */}
                    <div className="flex items-center gap-2">
                        <Image src={brandLogo} alt="Marca" width={20} height={20} />
                        <h3 className="font-semibold text-lg">{title}</h3>
                    </div>
                    <p className="text-sm text-gray-500">{description}</p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2">
                        {tags.map((tag, i) => (
                            <span
                                key={i}
                                className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded-full"
                            >
                                {tag}
                            </span>
                        ))}
                    </div>

                    {/* Ano / km / localização */}
                    <div className="flex flex-wrap items-center gap-3 text-sm text-gray-600">
                        <div className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" /> {year}
                        </div>
                        <div className="flex items-center gap-1">
                            <Gauge className="w-4 h-4" /> {mileage}
                        </div>
                        <div className="flex items-center gap-1">
                            <MapPin className="w-4 h-4" /> {location}
                        </div>
                    </div>

                    {/* Preço e botão */}
                    <div className="flex justify-between items-center mt-2">
                        <span className="text-xl font-bold text-gray-900">{price}</span>
                        <button className="bg-red-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-red-700">
                            Contatar
                        </button>
                    </div>
                </CardContent>
            </Card>
        </Link>
    );
}
