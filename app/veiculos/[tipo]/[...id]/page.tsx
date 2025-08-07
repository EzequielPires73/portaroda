import Image from "next/image"
import { ArrowLeft, Heart, Share2, MessageCircle, Phone, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { HeaderHome } from "@/app/(home)/(components)/header-home"

export default function Component() {
  const features = [
    "Ar quente",
    "Serviço de carro",
    "Desembaçador traseiro",
    "Rodas de liga leve",
    "Vidro elétrico",
    "Abs",
    "Airbag",
    "Ar condicionado",
    "Direção hidráulica",
    "Trava elétrica",
    "Alarme",
    "Controle de volante",
    "Ar multimídia",
    "Retrovisores elétricos",
    "Apoio de braço",
    "Câmera de ré",
    "CD player",
    "Computador de bordo",
    "Controle central",
    "Limpador traseiro",
    "Sensor de ré",
    "Volante multifuncional",
    "Volante com regulagem de altura",
    "Controle de tração",
    "Farol de Led",
    "Banco reclinável",
    "Espelhos elétricos",
    "Controle de velocidade",
    "Luz diurna de LED",
    "Assistente de partida em rampa",
    "Controle automatizado",
    "Chave presencial",
    "Farol full led",
    "Bancos com regulagem",
    "Sensor de estacionamento",
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <HeaderHome />

      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 py-2">
        <div className="flex items-center space-x-2 text-sm text-gray-600">
          <ArrowLeft className="w-4 h-4" />
          <span>Anúncios</span>
          <span>/</span>
          <span>1ª Feira</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Image Gallery */}
            <div className="bg-white rounded-lg overflow-hidden mb-6">
              <div className="relative">
                <Image
                  src="/images.webp"
                  alt="Chevrolet Onix"
                  width={600}
                  height={400}
                  className="w-full h-[400px] object-cover"
                />
                <div className="absolute bottom-4 left-4 bg-black bg-opacity-50 text-white px-2 py-1 rounded text-sm">
                  📷 16 Fotos
                </div>
              </div>
              <div className="grid grid-cols-4 gap-2 p-2">
                <Image
                  src="/images.webp"
                  alt="Car side view"
                  width={180}
                  height={120}
                  className="w-full h-24 object-cover rounded"
                />
                <Image
                  src="/images.webp"
                  alt="Car side view"
                  width={180}
                  height={120}
                  className="w-full h-24 object-cover rounded"
                />
                <Image
                  src="/images.webp"
                  alt="Car rear view"
                  width={180}
                  height={120}
                  className="w-full h-24 object-cover rounded"
                />
                <Image
                  src="/images.webp"
                  alt="Car interior"
                  width={180}
                  height={120}
                  className="w-full h-24 object-cover rounded"
                />
              </div>
            </div>

            {/* Car Details */}
            <div className="bg-white rounded-lg p-6 mb-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h1 className="text-2xl font-bold mb-2">CHEVROLET ONIX</h1>
                  <p className="text-gray-600">1.0 PREMIER TURBO I-4T</p>
                </div>
                <div className="text-right">
                  <Button variant="outline" size="sm" className="mb-2 bg-transparent">
                    Ver parcelas
                  </Button>
                  <div className="text-3xl font-bold text-red-600">R$ 500.000</div>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div>
                  <p className="text-sm text-gray-600">Cidade</p>
                  <p className="font-medium">São Paulo/SP</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Ano</p>
                  <p className="font-medium">2020/2021</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Quilometragem</p>
                  <p className="font-medium">35.000 km</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Câmbio</p>
                  <p className="font-medium">Automático</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Combustível</p>
                  <p className="font-medium">Flex</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Carroceria</p>
                  <p className="font-medium">Hatchback</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Cor</p>
                  <p className="font-medium">Azul</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Final da placa</p>
                  <p className="font-medium">-</p>
                </div>
              </div>

              <div className="flex items-center space-x-4 mb-6">
                <Button variant="outline" size="icon">
                  <Share2 className="w-4 h-4" />
                </Button>
                <Button variant="outline" size="icon">
                  <Heart className="w-4 h-4" />
                </Button>
              </div>

              <h2 className="text-xl font-bold mb-4">CHEVROLET ONIX PLUS 1.0TAT PB2 2021</h2>
              <p className="text-sm text-gray-600 mb-4">Último anunciado: 25/07/2025 às 12:18h</p>

              <div className="text-sm text-gray-700 leading-relaxed mb-6">
                <p className="mb-4">
                  RESERVAMOS O DIREITO DE POSSÍVEIS ERROS DE DIGITAÇÃO / Great Motors, melhor empresa de automóveis do
                  Brasil especializada no mercado de premium, com o objetivo de proporcionar a melhor experiência de
                  compra de veículos. Trabalhamos com a venda de seu veículo, fundo, compra e venda de o valorização e
                  sonorização dos nossos clientes.
                </p>
                <p className="mb-4">
                  Contamos com uma equipe altamente e página 100% segura, oferecemos Venha nos conhecer!
                </p>
              </div>

              <h3 className="text-lg font-bold mb-4">Itens opcionais</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <Check className="w-4 h-4 text-green-600" />
                    <span className="text-sm">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* FAQ Section */}
            <div className="bg-white rounded-lg p-6">
              <h3 className="text-lg font-bold mb-4">Perguntas rápidas para o anunciante</h3>
              <p className="text-sm text-gray-600 mb-4">
                Faça perguntas rápidas ao anunciante ou simplesmente envie a sua simples pergunta!
              </p>

              <div className="space-y-3 mb-4">
                <Button variant="outline" className="w-full justify-start text-left bg-transparent">
                  Pode me mandar no whatsapp?
                </Button>
                <Button variant="outline" className="w-full justify-start text-left bg-transparent">
                  Aceita troca?
                </Button>
                <Button variant="outline" className="w-full justify-start text-left bg-transparent">
                  Qual é o melhor preço?
                </Button>
                <Button variant="outline" className="w-full justify-start text-left bg-transparent">
                  Tenho interesse! Está disponível?
                </Button>
              </div>

              <div className="flex space-x-2">
                <Input placeholder="Escreva sua pergunta..." className="flex-1" />
                <Button className="bg-red-600 hover:bg-red-700">Enviar</Button>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Contact Form */}
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-bold mb-4">Enviar mensagem</h3>
                <div className="space-y-4">
                  <div>
                    <Input placeholder="Diga quando do mais informações" />
                  </div>
                  <div>
                    <Input placeholder="📧 Escrever Email" />
                  </div>
                  <div>
                    <Input placeholder="📧 escrever.pessoa2000@gmail.com" />
                  </div>
                  <div>
                    <Input placeholder="📞 Telefone com DDD" />
                  </div>
                  <div className="text-xs text-gray-500">
                    Ao enviar, você aceita os{" "}
                    <a href="#" className="text-blue-600">
                      Termos de Uso e Política de Privacidade
                    </a>
                  </div>
                  <Button className="w-full bg-red-600 hover:bg-red-700">Enviar mensagem</Button>
                </div>

                <Separator className="my-4" />

                <div className="text-center">
                  <p className="text-sm text-gray-600 mb-3">Ou entre em contato</p>
                  <div className="flex space-x-2">
                    <Button variant="outline" className="flex-1 bg-transparent">
                      <Phone className="w-4 h-4 mr-2" />
                      (11) 97888... Ver
                    </Button>
                    <Button className="flex-1 bg-green-600 hover:bg-green-700">
                      <MessageCircle className="w-4 h-4 mr-2" />
                      WhatsApp
                    </Button>
                  </div>
                </div>

                <div className="mt-4 p-3 bg-gray-50 rounded">
                  <div className="flex items-center space-x-2 mb-2">
                    <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                    <span className="font-medium">Great Motors</span>
                  </div>
                  <p className="text-xs text-gray-600">Perfil verificado há 3 anos • Chaves na Mão</p>
                </div>
              </CardContent>
            </Card>

            {/* Warning */}
            <Card>
              <CardContent className="p-4">
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-yellow-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-yellow-600 text-sm">⚠️</span>
                  </div>
                  <div>
                    <h4 className="font-medium text-sm mb-1">Cuidado e evite fraudes</h4>
                    <p className="text-xs text-gray-600">
                      Nunca faça nenhum pagamento antecipado. O Portal serve apenas como divulgação, sendo assim não se
                      responsabiliza pelos negócios feitos.
                    </p>
                    <Button variant="link" className="text-xs p-0 h-auto text-blue-600">
                      Denunciar
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Footer Breadcrumb */}
      <footer className="bg-white border-t mt-12">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="text-sm text-gray-600">
            <span>Home</span> {" > "}
            <span>Carros</span> {" > "}
            <span>SP</span> {" > "}
            <span>São Paulo</span> {" > "}
            <span>CHEVROLET</span> {" > "}
            <span>ONIX</span> {" > "}
            <span>1.0 PREMIER TURBO I-4T</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
