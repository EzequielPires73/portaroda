import Image from "next/image"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { BedDouble, BedDoubleIcon, Car, Heart, RulerIcon, ToiletIcon } from "lucide-react"
import Link from "next/link"

export default function PropertyCard() {
  return (
    <Link href={`/imoveis/alugar/1`}>
      <Card className="w-full overflow-hidden shadow-md rounded-2xl border py-0 flex-row">
        {/* Imagem */}
        <div className="relative flex-1 max-w-xs">
          <Image
            src="/casa-de-luxo.jpg"
            alt="Casa"
            fill
            className="object-cover"
          />
          {/* Botão favoritar */}
          <button className="absolute top-2 right-2 bg-white/80 rounded-full p-1 hover:bg-white transition">
            <Heart className="h-5 w-5 text-gray-700" />
          </button>
        </div>
        <div className="flex flex-col gap-4 flex-1">
          <CardContent className="p-4 space-y-2">
            {/* Título */}
            <p className="text-sm text-gray-600">
              Casa com 2 quartos à venda na Vila Tolstoi, São Paulo
            </p>
            {/* Local */}
            <p className="font-semibold text-gray-800">
              Endereço indisponível<br />
              Vila Tolstoi, São Paulo
            </p>
            {/* Ícones de atributos */}
            <div className="flex items-center gap-4 text-gray-600 text-sm mt-2">
              <div className="flex items-center gap-1">
                <RulerIcon size={16} />
                <span>100m²</span>
              </div>
              <div className="flex items-center gap-1">
                <BedDoubleIcon size={16} />
                <span>2</span>
              </div>
              <div className="flex items-center gap-1">
                <ToiletIcon size={16} />
                <span>1</span>
              </div>
              <div className="flex items-center gap-1">
                <Car size={16} />
                <span>2</span>
              </div>
            </div>
          </CardContent>

          {/* Preço e botão */}
          <CardFooter className="flex justify-between items-center p-4 border-t">
            <span className="text-lg font-bold">R$ 450.000</span>
            <Button className="bg-red-600 hover:bg-red-700">Contatar</Button>
          </CardFooter>
        </div>
      </Card>
    </Link>
  )
}
