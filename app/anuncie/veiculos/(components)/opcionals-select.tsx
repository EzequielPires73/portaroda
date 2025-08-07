'use client'

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Label } from "@/components/ui/label"
import { useVehicles } from "@/providers/vehicles-provider"

const opcionais = [
  "Ar quente",
  "Bancos de couro",
  "Desembaçador traseiro",
  "Rodas de liga leve",
  "Vidro elétrico",
  "Teto solar",
  "Abs",
  "Airbag",
  "Ar condicionado",
  "Direção hidráulica",
  "Trava elétrica",
  "Alarme",
  "Insulfilm",
  "Controle no volante",
  "Kit multimídia",
  "Retrovisor elétrico",
  "Apoio de braço",
  "Banco bi partido",
  "Banco elétrico",
  "Blindado",
  "Câmera de ré",
  "Computador de bordo",
  "Console central",
  "Direção elétrica",
  "Engate",
  "Retrovisor retratil",
  "Farol de neblina",
  "Limpador traseiro",
  "Painel digital",
  "Porta copos",
  "Porta malas automático",
  "Protetor de caçamba",
  "Rack de teto",
  "Sensor de chuva",
  "Sensor de ré",
  "Volante com regulagem de altura",
  "GPS",
  "Piloto automático",
  "Banco reclinável",
  "Som original",
  "Rastreador",
  "Tração 4x4",
  "Rádio",
  "Teto panorâmico",
  "Protetor de cárter",
  "7 Lugares",
  "PCD",
  "Porta objetos",
  "Faróis de milha",
  "Comando interno na tampa do tanque",
  "Kit GNV",
  "Banco traseiro rebatível",
  "Luz de cortesia no teto",
  "Banco motorista com regulagem de altura",
  "Toca fita",
  "Sensor de estacionamento",
  "Limpador de Faróis",
  "Ajuste Eletrônico de Suspensão"
]


export default function OpcionalsSelect() {
  const {form: {watch, setValue}} = useVehicles();
  const optional = watch('optional');
  const [search, setSearch] = useState("")

  const toggleSelect = (area: string) => {
    const items = optional.includes(area)
        ? optional.filter(item => item !== area)
        : [...optional, area]

    setValue('optional', items)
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
          {optional.length} área{optional.length !== 1 ? "s" : ""}
        </span>{" "}
        selecionada{optional.length !== 1 ? "s" : ""}.
      </p>

      <ScrollArea className="h-64 pr-2">
        <div className="space-y-2">
          {opcionais.map((area, index) => (
            <div key={index} className="flex items-center space-x-2">
              <Checkbox
                id={`area-${index}`}
                checked={optional.includes(area)}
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
