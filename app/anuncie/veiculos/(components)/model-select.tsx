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

export default function ModelSelect() {
  const [search, setSearch] = useState("")
  const { models, form } = useVehicles();
  const selected = form.watch('modelId');

  const filteredAreas = models.filter(model =>
    model.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="border rounded-md p-4 space-y-4 w-full max-w-sm">
      <Input
        placeholder="Buscar pelo modelo"
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      <p className="text-sm">
        {selected ? <>Modelo <span className="text-red-600 font-semibold">{models.find(item => item.id.toString() == selected)?.name}</span> selecionado.</> : "Nenhum modelo selecionado."}
      </p>

      <ScrollArea className="h-64 pr-2">
        <RadioGroup
          value={selected}
          onValueChange={(v) => form.setValue('modelId', v)}
          className="space-y-2"
        >
          {filteredAreas.map((model, index) => (
            <div key={index} className="flex items-center space-x-2">
              <RadioGroupItem value={model.id.toString()} id={`model-${index}`} />
              <Label htmlFor={`model-${index}`}>{model.name}</Label>
            </div>
          ))}
        </RadioGroup>
      </ScrollArea>
    </div>
  )
}
