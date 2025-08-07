import { Button } from "@/components/ui/button";
import { HeaderHome } from "../(home)/(components)/header-home";
import { AppWindowMac, Building, Car, Megaphone, Users } from "lucide-react";
import Link from "next/link";

export default function Page() {
    return (
        <div>
            <HeaderHome />
            <main className="relative">
                <section className="container max-w-5xl mx-auto py-16">
                    <div className="max-w-xl flex flex-col items-start gap-4">
                        <h1 className="text-4xl font-semibold">Anuncie imóveis, carros e motos e alcance milhões de interessados.</h1>
                        <p>Bem-vindo à primeira e única plataforma de anúncios especializada em imóveis, carros e motos no Brasil.</p>
                        <div className="flex gap-2">
                            <Link href={'/anuncie/imoveis'}>
                                <Button size={"lg"} className="bg-red-500 hover:bg-red-700 cursor-pointer font-semibold h-12"><Building />Imóveis</Button>
                            </Link>
                            <Link href={'/anuncie/veiculos'}>
                                <Button size={"lg"} className="bg-red-500 hover:bg-red-700 cursor-pointer font-semibold h-12"><Car />Veículos</Button>
                            </Link>
                        </div>
                        <Button variant={"link"}>Já sou anunciante.</Button>
                    </div>
                    <img src={'/key-hand.png'} className="absolute w-[600px] right-0 top-0" />
                </section>
                <div className="container max-w-5xl mx-auto grid grid-cols-3 gap-4">
                    <div className="border p-6 border-red-500 rounded-lg flex gap-4">
                        <div className="w-12 h-12 bg-red-50 rounded-full flex items-center justify-center text-red-500">
                            <Users />
                        </div>
                        <span className="flex-1 font-medium">Milhões de oportunidades de negócio todos os dias</span>

                    </div>
                    <div className="border p-6 border-red-500 rounded-lg flex gap-4">
                        <div className="w-12 h-12 bg-red-50 rounded-full flex items-center justify-center text-red-500">
                            <Megaphone />
                        </div>
                        <span className="flex-1 font-medium">Anuncie rápido e vire a chave para novas conquistas</span>

                    </div>
                    <div className="border p-6 border-red-500 rounded-lg flex gap-4">
                        <div className="w-12 h-12 bg-red-50 rounded-full flex items-center justify-center text-red-500">
                            <AppWindowMac />
                        </div>
                        <span className="flex-1 font-medium">Plataforma simples e intuitiva</span>

                    </div>
                </div>
            </main>
        </div>
    )
}