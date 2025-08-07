'use client'

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Label } from "@/components/ui/label"

const areas = [
  "Adega",
  "Aquecimento a gás",
  "Ar Condicionado",
  "Área de serviço",
  "Box no banheiro",
  "Carpete",
  "Churrasqueira",
  "Closet",
  "Dependência de empregada",
  "Despensa",
  "Escritório",
  "Hidromassagem",
  "Lareira",
  "Lavabo",
  "Lavanderia",
  "Mobiliado",
  "Piso de cerâmica",
  "Piso de granito",
  "Piso de madeira",
  "Piso laminado",
  "Piso porcelanato",
  "Varanda",
  "Infraestrutura de ar condicionado",
  "Piso de mármore",
  "Piso aquecido",
  "Piscina",
  "Sauna",
  "Espaço gourmet",
  "Depósito",
  "Sacada com churrasqueira",
  "Fechadura biométrica",
  "Teto em gesso",
  "Quarto(s) com armário(s)",
  "Móveis planejados",
  "Sala conjugada com cozinha",
  "Elevador privativo",
  "Pé direito alto",
  "Sacada",
  "Quarto(s) com sacada",
  "Papel de parede",
  "Área de lazer",
  "Semimobiliado",
  "Banheira",
  "Eletrodomésticos",
  "Dormitório para hóspedes",
  "Garden",
  "Metais de alto padrão",
  "Armário(s) planejado(s)",
  "Hall de entrada",
  "Tanque de lavar roupa",
  "Janelas em alumínio",
  "Blackout nas janelas",
  "Jacuzzi",
  "Conceito aberto",
  "Banheiro com chuveiro duplo",
  "Cozinha planejada",
  "Aceita Pet"
]

export default function PrivateAreasSelect() {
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
