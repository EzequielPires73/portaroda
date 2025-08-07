import Image from "next/image";
import { Heart, Music } from "lucide-react";

export default function FooterHome() {
  return (
    <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="font-semibold mb-4">Institucional</h3>
              <ul className="space-y-2 text-sm text-gray-300">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Quem somos
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Fale conosco
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Trabalhe conosco
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Código de defesa do consumidor
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Imóveis</h3>
              <ul className="space-y-2 text-sm text-gray-300">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Imóveis novos
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Comprar imóveis
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Alugar imóveis
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Anunciar imóvel
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Veículos</h3>
              <ul className="space-y-2 text-sm text-gray-300">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Comprar carros
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Comprar motos
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Negociar veículos
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Tabela Fipe
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Blog de Imóveis</h3>
              <ul className="space-y-2 text-sm text-gray-300">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Decoração
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Dicas & Reformas
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Guias
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Mercado Imobiliário
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <div className="w-8 h-8 bg-red-500 rounded-lg flex items-center justify-center">
                <Heart className="w-5 h-5 text-white fill-current" />
              </div>
              <span className="text-xl font-bold">KeyLove</span>
            </div>
            <p className="text-sm text-gray-400">© 2023 Chaves na Mão. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
  );
}
