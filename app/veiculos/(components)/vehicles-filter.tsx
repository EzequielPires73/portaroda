'use client'

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SlidersHorizontal, Trash } from "lucide-react";
import { LocationSelect } from "./location-select";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { ReactSVG } from 'react-svg';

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

const carrocerias = [
    { id: 1, name: 'Sedã', icon: '' },
    { id: 2, name: 'Hatchback', icon: '' },
    { id: 3, name: 'SUV / Crossover', icon: '' },
    { id: 4, name: 'Picape', icon: '' },
    { id: 5, name: 'SW / Perua', icon: '' },
    { id: 6, name: 'Van / Minivan', icon: '' },
    { id: 7, name: 'Conversível', icon: '' },
    { id: 8, name: 'Cupê', icon: '' },
    { id: 9, name: 'Buggy', icon: '' },
];

const tiposCarros = [
    { id: 1, name: 'Carros antigos', icon: '' },
    { id: 2, name: 'Carros 7 lugares', icon: '' },
    { id: 3, name: 'Carros para PCD', icon: '' },
    { id: 4, name: 'Carros blindados', icon: '' },
    { id: 5, name: 'Carros elétricos', icon: '' },
    { id: 6, name: 'Carros híbridos', icon: '' },
];

const combustiveis = [
    'Álcool', 'Gasolina', 'Diesel', 'Flex', 'Híbrido', 'Elétrico', 'GNV'
];

const cambios = [
    'Mecânico', 'Automático'
];

const opcionais = [
    'Abs', 'Airbag', 'Ar condicionado', 'Bancos de couro', 'Blindado', 'Câmera de ré',
    'Controle no volante', 'GPS', 'Kit multimídia', 'Retrovisor elétrico',
    'Sensor de ré', 'Teto panorâmico', 'Teto solar', 'Trava elétrica', 'Vidro elétrico'
];

const finaisPlaca = [
    'Final 1 e 2', 'Final 3 e 4', 'Final 5 e 6', 'Final 7 e 8', 'Final 9 e 0'
];

const tiposVendedor = [
    'Particular', 'Loja/Revenda', 'Concessionária'
];

const cores = [
    { name: 'Branca', color: '#FFFFFF' },
    { name: 'Bege', color: '#F5F5DC' },
    { name: 'Amarela', color: '#FFFF00' },
    { name: 'Dourada', color: '#FFD700' },
    { name: 'Laranja', color: '#FFA500' },
    { name: 'Vermelha', color: '#FF0000' },
    { name: 'Rosa', color: '#FFC0CB' },
    { name: 'Bronze', color: '#CD7F32' },
    { name: 'Marrom', color: '#8B4513' },
    { name: 'Verde', color: '#008000' },
    { name: 'Azul', color: '#0000FF' },
    { name: 'Roxa', color: '#800080' },
    { name: 'Preta', color: '#000000' },
    { name: 'Cinza', color: '#808080' },
    { name: 'Prata', color: '#C0C0C0' },
];

export function VehiclesFilter() {
    return (
        <aside className="w-md border-r sticky top-[72px] p-4 flex flex-col gap-4 bg-white overflow-y-scroll overflow-hidden" style={{ height: 'calc(100vh - 72px)' }}>
            <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                    <SlidersHorizontal size={16} />
                    <span className="text-lg font-semibold">Filtros</span>
                </div>
                <Button variant={'ghost'} className="text-red-500 font-semibold hover:bg-red-100 hover:text-red-700"><Trash />Limpar tudo</Button>
            </div>
            <Separator />
            <Tabs defaultValue="account" className="w-full">
                <TabsList className="w-full">
                    <TabsTrigger value="account">Carros</TabsTrigger>
                    <TabsTrigger value="password">Motos</TabsTrigger>
                </TabsList>
                <TabsContent value="account" className="flex flex-col gap-4 w-full">
                    <LocationSelect />
                    <Tabs defaultValue="marca" className="w-full">
                        <TabsList className="rounded-none border-b p-0 bg-white gap-8 w-full">
                            <TabsTrigger
                                value="marca"
                                className="relative pb-2 text-sm cursor-pointer font-semibold text-muted-foreground data-[state=active]:text-red-600 border-0 rounded-none shadow-transparent bg-transparent border-b-2 data-[state=active]:border-red-500 data-[state=active]:font-bold"
                            >
                                Marca
                            </TabsTrigger>
                            <TabsTrigger
                                value="carrocerias"
                                className="relative pb-2 text-sm cursor-pointer font-semibold text-muted-foreground data-[state=active]:text-red-600 border-0 rounded-none shadow-transparent bg-transparent border-b-2 data-[state=active]:border-red-500 data-[state=active]:font-bold"
                            >
                                Carrocerias
                            </TabsTrigger>
                            <TabsTrigger
                                value="tipo"
                                className="relative pb-2 text-sm cursor-pointer font-semibold text-muted-foreground data-[state=active]:text-red-600 border-0 rounded-none shadow-transparent bg-transparent border-b-2 data-[state=active]:border-red-500 data-[state=active]:font-bold"
                            >
                                Tipo
                            </TabsTrigger>
                        </TabsList>

                        <TabsContent value="marca">
                            <Input placeholder="Buscar por marca ou modelo" className="h-12" />
                            <ScrollArea className="h-[198px]">
                                <ul>
                                    {vehicles.map(item => (
                                        <li key={item.brand} className="flex items-center justify-between h-12 border-b px-4">
                                            <div className="flex gap-2 items-center">
                                                <img src={item.image} alt="" className="w-8" />
                                                {item.brand}
                                            </div>
                                            <Badge variant="secondary" className="text-red-500 bg-red-100 h-6">
                                                {60}
                                            </Badge>
                                        </li>
                                    ))}
                                </ul>
                            </ScrollArea>
                        </TabsContent>
                        <TabsContent value="carrocerias">
                            <div className="grid grid-cols-3 gap-2">
                                {carrocerias.map(item => <button key={item.id} className="border flex items-center justify-center p-2 px-3 rounded-lg cursor-pointer text-xs font-medium">{item.name}</button>)}
                            </div>
                        </TabsContent>
                        <TabsContent value="tipo">
                            <div className="grid grid-cols-3 gap-2">
                                {tiposCarros.map(item => <button key={item.id} className="border flex items-center justify-center p-2 px-3 rounded-lg cursor-pointer text-xs font-medium">{item.name}</button>)}
                            </div>
                        </TabsContent>
                    </Tabs>
                    <div className="flex gap-4">
                        <div className="flex flex-col gap-2">
                            <Label>Preço min.</Label>
                            <Input placeholder="R$" className="h-12" />
                        </div>
                        <div className="flex flex-col gap-2">
                            <Label>Preço max.</Label>
                            <Input placeholder="R$" className="h-12" />
                        </div>
                    </div>
                    <Separator />
                    <div className="flex gap-4">
                        <div className="flex flex-col gap-2">
                            <Label>Ano à partir de</Label>
                            <Input placeholder="ex: 2012" className="h-12" />
                        </div>
                        <div className="flex flex-col gap-2">
                            <Label>Até</Label>
                            <Input placeholder="ex: 2020" className="h-12" />
                        </div>
                    </div>
                    <Separator />
                    <div className="flex flex-col gap-2">
                        <Label>Quilometragem</Label>
                        <Input placeholder="Max: KM rodados" className="h-12" />
                    </div>
                    <Separator />
                    <div className="flex flex-col gap-2">
                        <Label>Cores</Label>
                        <div className="grid grid-cols-4 gap-2">
                            {cores.map((item, index) => (
                                <div key={index} className="flex flex-col items-center gap-1 cursor-pointer">
                                    <div
                                        className="w-8 h-8 rounded-full border"
                                        style={{ backgroundColor: item.color }}
                                    ></div>
                                    <span className="text-xs">{item.name}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                    <Separator />
                    <div className="flex flex-col gap-2">
                        <Label>Combustível</Label>
                        <div className="flex flex-col gap-2">
                            {combustiveis.map((item, index) => (
                                <div key={index} className="flex items-center gap-2">
                                    <input type="checkbox" id={`combustivel-${index}`} />
                                    <label htmlFor={`combustivel-${index}`}>{item}</label>
                                </div>
                            ))}
                        </div>
                    </div>
                    <Separator />
                    <div className="flex flex-col gap-2">
                        <Label>Câmbio</Label>
                        <div className="flex flex-col gap-2">
                            {cambios.map((item, index) => (
                                <div key={index} className="flex items-center gap-2">
                                    <input type="checkbox" id={`cambio-${index}`} />
                                    <label htmlFor={`cambio-${index}`}>{item}</label>
                                </div>
                            ))}
                        </div>
                    </div>
                    <Separator />
                    <div className="flex flex-col gap-2">
                        <Label>Opcionais</Label>
                        <div className="flex flex-col gap-2">
                            {opcionais.map((item, index) => (
                                <div key={index} className="flex items-center gap-2">
                                    <input type="checkbox" id={`opcional-${index}`} />
                                    <label htmlFor={`opcional-${index}`}>{item}</label>
                                </div>
                            ))}
                        </div>
                    </div>
                    <Separator />
                    <div className="flex flex-col gap-2">
                        <Label>Final de Placa</Label>
                        <div className="flex flex-col gap-2">
                            {finaisPlaca.map((item, index) => (
                                <div key={index} className="flex items-center gap-2">
                                    <input type="checkbox" id={`placa-${index}`} />
                                    <label htmlFor={`placa-${index}`}>{item}</label>
                                </div>
                            ))}
                        </div>
                    </div>
                    <Separator />
                    <div className="flex flex-col gap-2">
                        <Label>Tipo de Vendedor</Label>
                        <div className="flex flex-col gap-2">
                            {tiposVendedor.map((item, index) => (
                                <div key={index} className="flex items-center gap-2">
                                    <input type="checkbox" id={`vendedor-${index}`} />
                                    <label htmlFor={`vendedor-${index}`}>{item}</label>
                                </div>
                            ))}
                        </div>
                    </div>

                </TabsContent>
                <TabsContent value="password">Change your password here.</TabsContent>
            </Tabs>
        </aside>
    )
}