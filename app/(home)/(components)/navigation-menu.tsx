"use client"

import * as React from "react"
import Link from "next/link"
import { Building, Car, CircleCheckIcon, CircleHelpIcon, CircleIcon, Megaphone } from "lucide-react"

import {
    NavigationMenu,
    NavigationMenuContent,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
    NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"
import { Button } from "@/components/ui/button"

const components: { title: string; href: string, items: { title: string, href: string }[] }[] = [
    {
        title: 'Aluguel',
        href: '/imoveis/imoveis-para-alugar',
        items: [
            {
                title: 'Apartamentos',
                href: '',
            },
            {
                title: 'Casas',
                href: '',
            },
            {
                title: 'Kitnets',
                href: '',
            },
            {
                title: 'Imóveis Comerciais',
                href: '',
            },
        ],
    },
    {
        title: 'Venda',
        href: '/imoveis/imoveis-a-venda',
        items: [
            {
                title: 'Apartamentos',
                href: '',
            },
            {
                title: 'Casas',
                href: '',
            },
            {
                title: 'Kitnets',
                href: '',
            },
            {
                title: 'Imóveis Comerciais',
                href: '',
            },
        ],
    },
]

const veiculos: { title: string; href: string, items: { title: string, href: string }[] }[] = [
    {
        title: 'Carros',
        href: '/veiculos/carros-a-venda',
        items: [
            {
                title: 'Sedã',
                href: '/veiculos/carros/seda',
            },
            {
                title: 'Hatch',
                href: '/veiculos/carros/hatch',
            },
            {
                title: 'SUV',
                href: '/veiculos/carros/suv',
            },
            {
                title: 'Picape',
                href: '/veiculos/carros/picape',
            },
        ],
    },
    {
        title: 'Motos',
        href: '/veiculos/motos-a-venda',
        items: [
            {
                title: 'Utilitária',
                href: '/veiculos/motos/utilitaria',
            },
            {
                title: 'Custom',
                href: '/veiculos/motos/custom',
            },
            {
                title: 'Esportiva',
                href: '/veiculos/motos/esportiva',
            },
            {
                title: 'Off-Road',
                href: '/veiculos/motos/off-road',
            },
        ],
    },
]

export function NavigationMenuHome() {
    return (
        <NavigationMenu viewport={false}>
            <NavigationMenuList>
                <NavigationMenuItem>
                    <NavigationMenuTrigger><Building size={16} className="mr-2" />Imóveis</NavigationMenuTrigger>
                    <NavigationMenuContent>
                        <ul className="grid w-[400px] gap-2 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
                            {components.map((component) => (
                                <ListItem
                                    key={component.title}
                                    title={component.title}
                                    href={component.href}
                                    items={component.items}
                                />
                            ))}
                        </ul>
                    </NavigationMenuContent>
                </NavigationMenuItem>
                <NavigationMenuItem>
                    <NavigationMenuTrigger><Car size={16} className="mr-2" /> Veículos</NavigationMenuTrigger>
                    <NavigationMenuContent>
                        <ul className="grid w-[400px] gap-2 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
                            {veiculos.map((component) => (
                                <ListItem
                                    key={component.title}
                                    title={component.title}
                                    href={component.href}
                                    items={component.items}
                                />
                            ))}
                        </ul>
                    </NavigationMenuContent>
                </NavigationMenuItem>
                <Link href={'/anuncie'}>
                <Button variant={"ghost"}><Megaphone size={16}/>Anuncie</Button>
                </Link>
            </NavigationMenuList>
        </NavigationMenu>
    )
}

function ListItem({
    title,
    items,
    children,
    href,
    ...props
}: React.ComponentPropsWithoutRef<"li"> & { href: string, items: { title: string, href: string }[], }) {
    return (
        <li {...props}>
            <NavigationMenuLink asChild>
                <Link href={href}>
                    <div className="leading-none font-medium">{title}</div>
                </Link>
            </NavigationMenuLink>
            <ul className="border-t p-4 pt-0 mt-4">
                {items.map(item => (
                    <Link href={item.href} key={item.title} className="px-4">
                        <div className="text-sm leading-none font-medium">{item.title}</div>
                    </Link>
                ))}
            </ul>
        </li>
    )
}
