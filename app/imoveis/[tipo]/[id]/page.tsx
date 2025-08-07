import Image from "next/image"
import { ArrowLeft, Heart, Share2, MessageCircle, Phone, Check, ShoppingCart, Bus, TreePine, Eye, MapPin, AlertTriangle, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { HeaderHome } from "@/app/(home)/(components)/header-home"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"

export default function Component() {
  const amenities = [
    "Área de serviço",
    "Churrasqueira",
    "Copa",
    "Cozinha",
    "Hidromassagem",
    "Lavanderia",
    "Piso de cerâmica",
    "Piso laminado",
    "Quintal",
    "Piscina",
    "Sauna",
    "Banheiro funcionário",
  ]

  const locationFeatures = [
    {
      icon: <MapPin className="w-8 h-8 text-blue-600" />,
      title: "Ver no mapa",
      subtitle: "Conheça o entorno da Rua Tomás",
    },
    {
      icon: <Eye className="w-8 h-8 text-orange-600" />,
      title: "Street View",
      subtitle: "Dê uma volta no vizinhança",
    },
    {
      icon: <TreePine className="w-8 h-8 text-green-600" />,
      title: "Áreas verdes",
      subtitle: "Parques e áreas verdes na região da Vila Nogueira",
    },
    {
      icon: <Bus className="w-8 h-8 text-gray-600" />,
      title: "Transporte",
      subtitle: "Transporte na região da Vila Nogueira",
    },
    {
      icon: <ShoppingCart className="w-8 h-8 text-purple-600" />,
      title: "Mercados",
      subtitle: "Mercados na região da Vila Nogueira",
    },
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
        <div className="grid lg:grid-cols-3 gap-8 relative">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Image Gallery */}
            <div className="bg-white rounded-lg overflow-hidden mb-6">
              <div className="relative">
                <Image
                  src="/casa-de-luxo.jpg"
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
                  src="/casa-de-luxo.jpg"
                  alt="Car side view"
                  width={180}
                  height={120}
                  className="w-full h-24 object-cover rounded"
                />
                <Image
                  src="/casa-de-luxo.jpg"
                  alt="Car side view"
                  width={180}
                  height={120}
                  className="w-full h-24 object-cover rounded"
                />
                <Image
                  src="/casa-de-luxo.jpg"
                  alt="Car rear view"
                  width={180}
                  height={120}
                  className="w-full h-24 object-cover rounded"
                />
                <Image
                  src="/casa-de-luxo.jpg"
                  alt="Car interior"
                  width={180}
                  height={120}
                  className="w-full h-24 object-cover rounded"
                />
              </div>
            </div>

            <div className="bg-white rounded-lg p-6 mb-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Aluguel</p>
                  <div className="text-3xl font-bold mb-2">R$ 6.000</div>
                  <p className="text-sm text-gray-600">Condomínio ⓘ</p>
                  <p className="text-sm text-gray-600">IPTU</p>
                </div>
                <div className="text-right">
                  <Button className="bg-red-600 hover:bg-red-700 mb-2"><Calendar /> Solicitar Visita</Button>
                  <p className="text-sm text-gray-600">Não informado</p>
                  <p className="text-sm text-gray-600">R$ 461</p>
                </div>
              </div>

              <div className="flex items-center space-x-2 mb-4">
                <MapPin className="w-4 h-4 text-red-600" />
                <span className="text-sm">Rua Tomás Ribeiro, 305, Vila Nogueira, Campinas/SP</span>
              </div>

              <div className="flex items-center space-x-4 mb-6">
                <Button variant="outline" size="sm">
                  <MessageCircle /> Mensagem
                </Button>
                <Button variant="outline" size="sm">
                  <Calendar /> Agendar visita
                </Button>
              </div>

              <h1 className="text-xl font-bold mb-4">
                Casa, 326 m² - venda por R$ 950.000,00 ou aluguel por R$ 6.461,43/mês - Vila Nogueira - Campinas/SP
              </h1>

              <div className="flex items-center space-x-4 mb-6">
                <Button variant="outline" size="icon">
                  <Share2 className="w-4 h-4" />
                </Button>
                <Button variant="outline" size="icon">
                  <Heart className="w-4 h-4" />
                </Button>
              </div>

              {/* Property Specs */}
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6 border p-4 rounded-lg">
                <div className="text-center flex flex-col gap-2 border-r py-2">
                  <p className="text-sm text-gray-600">Área útil total</p>
                  <p className="font-bold">326m² / 763m²</p>
                </div>
                <div className="text-center flex flex-col gap-2 border-r py-2">
                  <p className="text-sm text-gray-600">Quartos</p>
                  <p className="font-bold">🛏️ 3</p>
                </div>
                <div className="text-center flex flex-col gap-2 border-r py-2">
                  <p className="text-sm text-gray-600">Suítes</p>
                  <p className="font-bold">🛁 1 Suíte</p>
                </div>
                <div className="text-center flex flex-col gap-2 border-r py-2">
                  <p className="text-sm text-gray-600">Garagens</p>
                  <p className="font-bold">🚗 7</p>
                </div>
                <div className="text-center flex flex-col gap-2 py-2">
                  <p className="text-sm text-gray-600">Banheiros</p>
                  <p className="font-bold">🚿 4</p>
                </div>
              </div>

              {/* Description */}
              <div className="mb-6">
                <h3 className="text-lg font-bold mb-4">Descrição</h3>
                <p className="text-sm text-gray-600 mb-4">Última atualização: 16/08/2025 às 23:50h | Ref: CA0995</p>

                <div className="space-y-4 text-sm">
                  <p className="font-medium">ESTUDA PERMUTA</p>
                  <p>
                    Imagine um oásis de tranquilidade e lazer onde cada dia é uma oportunidade para criar memórias
                    inesquecíveis.
                  </p>
                  <p>
                    Apresentamos uma propriedade exclusiva no Vila Nogueira, uma das localizações mais cobiçadas de
                    Campinas, a poucos passos da serena Lagoa do Taquaral.
                  </p>
                  <p>
                    Esta propriedade é formada por 2 terrenos, um onde fica a casa principal e o outro destinado
                    totalmente para lazer.
                  </p>
                </div>

                <Button variant="link" className="text-blue-600 p-0 mt-2">
                  Descrição completa ↓
                </Button>
              </div>

              {/* Private Area Amenities */}
              <div className="mb-6">
                <h3 className="text-lg font-bold mb-4">Área privativa</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  {amenities.map((amenity, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <Check className="w-4 h-4 text-green-600" />
                      <span className="text-sm">{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* FAQ Section */}
              <div className="mb-6">
                <h3 className="text-lg font-bold mb-4">Perguntas rápidas para o anunciante</h3>
                <p className="text-sm text-gray-600 mb-4">
                  Faça perguntas rápidas ao anunciante ou simplesmente escreva a sua própria pergunta!
                </p>

                <div className="space-y-3 mb-4">
                  <Button variant="outline" className="w-full justify-start text-left bg-transparent">
                    Eu posso visitar?
                  </Button>
                  <Button variant="outline" className="w-full justify-start text-left bg-transparent">
                    Me retorne no whatsapp!
                  </Button>
                  <Button variant="outline" className="w-full justify-start text-left bg-transparent">
                    Tenho interesse, está disponível?
                  </Button>
                </div>

                <div className="flex space-x-2">
                  <Textarea placeholder="Escreva sua pergunta..." className="flex-1" rows={3} />
                  <div className="flex flex-col justify-between">
                    <Button className="bg-red-600 hover:bg-red-700">Enviar</Button>
                    <span className="text-xs text-gray-500">0/200</span>
                  </div>
                </div>
              </div>

              {/* Location Information */}
              <div className="mb-6">
                <h3 className="text-lg font-bold mb-4">Informações do endereço do imóvel</h3>
                <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                  {locationFeatures.map((feature, index) => (
                    <div key={index} className="text-center">
                      <div className="flex justify-center mb-2">{feature.icon}</div>
                      <h4 className="font-medium text-sm mb-1">{feature.title}</h4>
                      <p className="text-xs text-gray-600">{feature.subtitle}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Warning */}
              <Card className="bg-yellow-50 border-yellow-200">
                <CardContent className="p-4">
                  <div className="flex items-start space-x-3">
                    <AlertTriangle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-medium text-sm mb-1">Cuidados e serem tomados</h4>
                      <p className="text-xs text-gray-600">
                        Nunca faça nenhum pagamento antecipado. O Portal serve apenas como divulgação, sendo assim não
                        se responsabiliza pelos negócios feitos.
                      </p>
                      <Button variant="link" className="text-xs p-0 h-auto text-blue-600 mt-1">
                        Denunciar
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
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
          <div className="space-y-6 sticky top-24 h-fit">
            {/* Contact Form */}
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-bold mb-4">Enviar mensagem</h3>
                <div className="space-y-4">
                  <div className="flex flex-col gap-2">
                    <Label>Nome</Label>
                    <Input placeholder="Diga quando do mais informações" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <Label>Mensagem</Label>
                    <Textarea placeholder="Escrever Email" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <Label>Email</Label>
                    <Input placeholder="escrever.pessoa2000@gmail.com" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <Label>Telefone</Label>
                    <Input placeholder="Telefone com DDD" />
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
