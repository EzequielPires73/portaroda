'use client'

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Label } from "@/components/ui/label"
import { useVehicles } from "@/providers/vehicles-provider"

const diferenciais = [
  "Todas revisões em concessionária",
  "Único dono",
  "Garantia de fábrica",
  "Manual",
  "Chave reserva",
  "NF do veículo",
  "Garantia de 1 ano",
  "Veículo de não fumante",
  "Pneus novos",
  "Revisado",
  "Garantia de 3 meses"
]

export default function DifferencesSelect() {
  const { form: { watch, setValue } } = useVehicles();
  const differences = watch('differences');
  const [search, setSearch] = useState("")

  const toggleSelect = (area: string) => {
    const items = differences.includes(area)
      ? differences.filter(item => item !== area)
      : [...differences, area]

    setValue('differences', items)
  }

  return (
    <div className="border rounded-md p-4 space-y-4 w-full max-w-sm">
      <Input
        placeholder="Buscar pelo nome"
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      <p className="text-sm">
        <span className="text-red-600 font-semibold">
          {differences.length} área{differences.length !== 1 ? "s" : ""}
        </span>{" "}
        selecionada{differences.length !== 1 ? "s" : ""}.
      </p>

      <ScrollArea className="h-64 pr-2">
        <div className="space-y-2">
          {diferenciais.map((area, index) => (
            <div key={index} className="flex items-center space-x-2">
              <Checkbox
                id={`area-${index}`}
                checked={differences.includes(area)}
                onCheckedChange={() => toggleSelect(area)}
              />
              <Label htmlFor={`area-${index}`}>{area}</Label>
            </div>
          ))}
        </div>
      </ScrollArea>
    </div>
  )
}
