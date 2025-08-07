'use client'

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SlidersHorizontal, Trash } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { LocationSelect } from "@/components/location-select";
import { categoriesProperties } from "@/lib/categories-properties";
import { useState } from "react";

const areaLazer = [
    'Brinquedoteca',
    'Churrasqueira',
    'Espaço gourmet',
    'Piscina',
    'Playground',
    'Salão de festas',
    'Salão de jogos',
];

const conveniencias = [
    'Ar-condicionado',
    'Armários Planejados',
    'Elevador',
    'Hidromassagem',
    'Jardim',
    'Lareira',
    'Mobiliado',
    'Quintal',
    'Sauna',
    'Varanda',
];

const funcional = [
    'Área de serviço',
    'Ático',
    'Closet',
    'Dependência de Empregada',
    'Edícula',
    'Escritório',
    'Lavabo',
    'Lavanderia',
];


const seguranca = [
    'Circuito de segurança',
    'Guarita',
    'Interfone',
    'Portaria',
];


const tipoVendedor = [
    'Direto com proprietário',
    'Somente Imobiliárias',
];

const imoveisResidenciais = [
    'Apartamento',
    'Casas & Sobrados',
    'Casa em condomínio',
    'Kitnets & Stúdios',
    'Flat',
    'Loft',
    'Cobertura',
    'Sítios & Chácaras',
    'Terreno/Lote',
    'Terreno em condomínio',
];


const imoveisComerciais = [
    'Sala Comercial',
    'Casa Comercial',
    'Ponto Comercial',
    'Galpão/Depósito',
    'Terreno Comercial',
    'Prédio',
    'Garagem',
    'Fazenda',
];




export function PropertiesFilter() {
    const [selectedProperty, setSelectedProperty] = useState<string | null>('Apartamento');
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
            <Tabs defaultValue="comprar" className="w-full">
                <TabsList className="w-full">
                    <TabsTrigger value="comprar">Comprar</TabsTrigger>
                    <TabsTrigger value="alugar">Alugar</TabsTrigger>
                    <TabsTrigger value="lancamento">Lançamentos</TabsTrigger>
                </TabsList>
                <TabsContent value="comprar" className="flex flex-col gap-4 w-full">
                    <LocationSelect />
                    <Separator />
                    <Label>Tipos de imóveis</Label>
                    <div className="grid grid-cols-3 gap-2">
                        {categoriesProperties.map((item, index) =>
                            <div key={index} onClick={() => setSelectedProperty(item.name)} className={`flex-col gap-2 border ${item.name == selectedProperty && 'border-red-500 font-medium'} rounded-2xl flex items-center justify-start p-4 hover:shadow-md transition-all cursor-pointer bg-gray-100`}>
                                <item.icon />
                                <span className="text-center text-xs">{item.name}</span>
                            </div>)}
                    </div>
                    <Separator />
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
                    <div className="flex flex-col gap-2">
                        <Label>Quantidade de quartos</Label>
                        <div className="grid grid-cols-4 gap-2">
                            <button className="border flex items-center justify-center p-2 rounded-lg cursor-pointer">+1</button>
                            <button className="border flex items-center justify-center p-2 rounded-lg cursor-pointer">+2</button>
                            <button className="border flex items-center justify-center p-2 rounded-lg cursor-pointer">+3</button>
                            <button className="border flex items-center justify-center p-2 rounded-lg cursor-pointer">+4</button>
                        </div>
                    </div>
                    <div className="flex flex-col gap-2">
                        <Label>Banheiros</Label>
                        <div className="grid grid-cols-4 gap-2">
                            <button className="border flex items-center justify-center p-2 rounded-lg cursor-pointer">+1</button>
                            <button className="border flex items-center justify-center p-2 rounded-lg cursor-pointer">+2</button>
                            <button className="border flex items-center justify-center p-2 rounded-lg cursor-pointer">+3</button>
                            <button className="border flex items-center justify-center p-2 rounded-lg cursor-pointer">+4</button>
                        </div>
                    </div>
                    <div className="flex flex-col gap-2">
                        <Label>Garagens</Label>
                        <div className="grid grid-cols-4 gap-2">
                            <button className="border flex items-center justify-center p-2 rounded-lg cursor-pointer">+1</button>
                            <button className="border flex items-center justify-center p-2 rounded-lg cursor-pointer">+2</button>
                            <button className="border flex items-center justify-center p-2 rounded-lg cursor-pointer">+3</button>
                            <button className="border flex items-center justify-center p-2 rounded-lg cursor-pointer">+4</button>
                        </div>
                    </div>
                    <Separator />
                    <div className="flex gap-4">
                        <div className="flex flex-col gap-2">
                            <Label>Área útil (m²) de</Label>
                            <Input placeholder="0 m²" className="h-12" />
                        </div>
                        <div className="flex flex-col gap-2">
                            <Label>Até</Label>
                            <Input placeholder="0 m²" className="h-12" />
                        </div>
                    </div>
                    <Separator />

                    {/* Área de Lazer */}
                    <Label>Área de Lazer</Label>
                    <div className="grid grid-cols-2 gap-2">
                        {areaLazer.map((item, index) =>
                            <button
                                key={index}
                                className="border rounded-lg p-2 text-sm hover:bg-gray-100 transition"
                            >
                                {item}
                            </button>
                        )}
                    </div>

                    {/* Conveniências */}
                    <Label>Conveniências</Label>
                    <div className="grid grid-cols-2 gap-2">
                        {conveniencias.map((item, index) =>
                            <button
                                key={index}
                                className="border rounded-lg p-2 text-sm hover:bg-gray-100 transition"
                            >
                                {item}
                            </button>
                        )}
                    </div>

                    {/* Funcional */}
                    <Label>Funcional</Label>
                    <div className="grid grid-cols-2 gap-2">
                        {funcional.map((item, index) =>
                            <button
                                key={index}
                                className="border rounded-lg p-2 text-sm hover:bg-gray-100 transition"
                            >
                                {item}
                            </button>
                        )}
                    </div>

                    {/* Segurança */}
                    <Label>Segurança</Label>
                    <div className="grid grid-cols-2 gap-2">
                        {seguranca.map((item, index) =>
                            <button
                                key={index}
                                className="border rounded-lg p-2 text-sm hover:bg-gray-100 transition"
                            >
                                {item}
                            </button>
                        )}
                    </div>

                    {/* Tipo de Vendedor */}
                    <Separator />
                    <Label>Tipo de Vendedor</Label>
                    <div className="flex flex-col gap-2">
                        {tipoVendedor.map((item, index) => (
                            <div key={index} className="flex items-center gap-2">
                                <input type="checkbox" id={`vendedor-${index}`} />
                                <label htmlFor={`vendedor-${index}`}>{item}</label>
                            </div>
                        ))}
                    </div>
                </TabsContent>
                <TabsContent value="alugar"></TabsContent>
                <TabsContent value="lancamento"></TabsContent>
            </Tabs>
        </aside>
    )
}