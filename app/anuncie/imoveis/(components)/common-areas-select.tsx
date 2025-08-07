'use client'

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Label } from "@/components/ui/label"

const areas = [
  "Acesso para PNE",
  "Brinquedoteca",
  "Churrasqueira(s) coletiva(s)",
  "Elevador(es)",
  "Espaço gourmet",
  "Piscina",
  "Playground",
  "Portão eletrônico",
  "Portaria",
  "Portaria 24h",
  "Quadra de esporte",
  "Salão de festas",
  "Salão de jogos",
  "Vaga(s) para visitantes",
  "Bicicletário",
  "Lavanderia compartilhada",
  "Elevador(es) de serviço",
  "Piscina aquecida",
  "Academia",
  "Tomadas para carros elétricos",
  "Salão multiuso",
  "Área para pets",
  "Interfone",
  "Prédio pastilhado",
  "Jardim",
  "Hall de entrada decorado",
  "Sistema de câmeras",
  "Portaria virtual",
  "Heliponto",
  "Aceita animais"
]


export default function CommonAreasSelect() {
  const [selected, setSelected] = useState<string[]>([])
  const [search, setSearch] = useState("")

  const toggleSelect = (area: string) => {
    setSelected(prev =>
      prev.includes(area)
        ? prev.filter(item => item !== area)
        : [...prev, area]
    )
  }

  const filteredAreas = areas.filter(area =>
    area.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="border rounded-md p-4 space-y-4 w-full max-w-sm">
      <Input
        placeholder="Buscar por área"
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      <p className="text-sm">
        <span className="text-red-600 font-semibold">
          {selected.length} área{selected.length !== 1 ? "s" : ""}
        </span>{" "}
        selecionada{selected.length !== 1 ? "s" : ""}.
      </p>

      <ScrollArea className="h-64 pr-2">
        <div className="space-y-2">
          {filteredAreas.map((area, index) => (
            <div key={index} className="flex items-center space-x-2">
              <Checkbox
                id={`area-${index}`}
                checked={selected.includes(area)}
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
