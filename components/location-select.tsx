'use client'

import { Check, MapPin } from "lucide-react"
import { cn } from "@/lib/utils"
import {
    Command,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
} from "@/components/ui/command"
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { useState } from "react"
import { Label } from "./ui/label"

const cities = [
    { name: "São Paulo, SP", count: 12378 },
    { name: "Curitiba, PR", count: 11959 },
    { name: "Rio de Janeiro, RJ", count: 7598 },
    { name: "Belo Horizonte, MG", count: 4750 },
    { name: "Campinas, SP", count: 3331 },
    { name: "Joinville, SC", count: 2028 },
]

export function LocationSelect() {
    const [open, setOpen] = useState(false)
    const [selectedCities, setSelectedCities] = useState<string[]>([])

    const toggleCity = (city: string) => {
        setSelectedCities(prev =>
            prev.includes(city)
                ? prev.filter(c => c !== city)
                : [...prev, city]
        )
    }

    return (
        <div className="w-full">
            <div className="flex justify-between items-center">
                <Label>Localização</Label>
                <button className="cursor-pointer text-sm text-red-600 font-medium flex items-center gap-1 py-2">
                    <MapPin className="h-4 w-4" /> Perto de mim
                </button>
            </div>
            <Popover open={open} onOpenChange={setOpen}>
                <PopoverTrigger asChild>
                    <button
                        className="w-full flex items-center justify-between border rounded-md px-3 py-2 text-left text-sm h-12"
                    >
                        <span className="text-muted-foreground">
                            Digite uma cidade
                        </span>
                        <MapPin className="h-4 w-4 text-muted-foreground" />
                    </button>
                </PopoverTrigger>
                <PopoverContent className="w-full p-0">
                    <Command>
                        <CommandInput placeholder="Digite uma cidade..." />
                        <CommandEmpty>Nenhuma cidade encontrada.</CommandEmpty>
                        <CommandGroup heading="Principais Cidades">
                            <ScrollArea className="h-[200px]">
                                {cities.map((city) => (
                                    <CommandItem
                                        key={city.name}
                                        onSelect={() => toggleCity(city.name)}
                                        className="flex items-center justify-between"
                                    >
                                        <div className="flex items-center gap-2">
                                            <input
                                                type="checkbox"
                                                checked={selectedCities.includes(city.name)}
                                                onChange={() => toggleCity(city.name)}
                                                className="accent-red-500"
                                            />
                                            <span>{city.name}</span>
                                        </div>
                                        <Badge variant="secondary" className="text-red-500 bg-red-100">
                                            {city.count.toLocaleString("pt-BR")}
                                        </Badge>
                                    </CommandItem>
                                ))}
                            </ScrollArea>
                        </CommandGroup>
                    </Command>
                </PopoverContent>
            </Popover>
        </div>
    )
}
