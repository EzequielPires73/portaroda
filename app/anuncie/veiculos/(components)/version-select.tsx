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

export default function VersionSelect() {
  const [search, setSearch] = useState("")
  const { versions, form } = useVehicles();
  const selected = form.watch('versionId');

  const filteredAreas = versions.filter(version =>
    version.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="border rounded-md p-4 space-y-4 w-full max-w-sm">
      <Input
        placeholder="Buscar pelo nome da versão"
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      <p className="text-sm">
        {selected ? <>Versão <span className="text-red-600 font-semibold">{versions.find(item => item.id == selected)?.name}</span> selecionada.</> : "Nenhuma versão selecionada."}
      </p>

      <ScrollArea className="h-64 pr-2">
        <RadioGroup
          value={selected?.toString()}
          onValueChange={(v) => form.setValue('versionId', Number(v))}
          className="space-y-2"
        >
          {filteredAreas.map((version, index) => (
            <div key={index} className="flex items-center space-x-2">
              <RadioGroupItem value={version.id.toString()} id={`version-${index}`} />
              <Label htmlFor={`version-${index}`}>{version.name}</Label>
            </div>
          ))}
        </RadioGroup>
      </ScrollArea>
    </div>
  )
}
