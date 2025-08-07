'use client'

import { useEffect, useState } from "react"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Label } from "@/components/ui/label"
import {
  RadioGroup,
  RadioGroupItem,
} from "@/components/ui/radio-group"
import { useVehicles } from "@/providers/vehicles-provider"

export default function AreaSelect() {
  const [search, setSearch] = useState("")
  const {brands, findBrands, updateQueryParam, form} = useVehicles();
  const selected = form.watch('brandId');

  const filteredAreas = brands.filter(brand =>
    brand.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="border rounded-md p-4 space-y-4 w-full max-w-sm">
      <Input
        placeholder="Buscar marca"
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      <p className="text-sm">
        {selected ? <>Marca <span className="text-red-600 font-semibold">{brands.find(item => item.id.toString() == selected)?.name}</span> selecionada.</> : "Nenhuma marca selecionada."}
      </p>

      <ScrollArea className="h-64 pr-2">
        <RadioGroup
          value={selected}
          onValueChange={(selected) => form.setValue('brandId', selected)}
          className="space-y-2"
        >
          {filteredAreas.map((brand, index) => (
            <div key={index} className="flex items-center space-x-2">
              <RadioGroupItem value={brand.id.toString()} id={`brand-${index}`} />
              <Label htmlFor={`brand-${index}`}>{brand.name}</Label>
            </div>
          ))}
        </RadioGroup>
      </ScrollArea>
    </div>
  )
}
