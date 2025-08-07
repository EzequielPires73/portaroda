export default function AdvertiseSection() {
  return (
    <section className="py-16 bg-gradient-to-r from-red-700 to-red-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className=" flex flex-col items-center">
          <h2 className="text-3xl font-bold mb-4">
            Anuncie agora no KeyLove - o portal líder na geração de resultados
          </h2>
          <div className="grid md:grid-cols-3 gap-6 mt-8">
            <div className="text-center bg-black/20 p-4 rounded-lg">
              <h3 className="text-lg font-semibold mb-2">Mais visibilidade</h3>
              <p className="text-white">Contamos com milhões de acessos todos os meses</p>
            </div>
            <div className="text-center bg-black/20 p-4 rounded-lg">
              <h3 className="text-lg font-semibold mb-2">Mais oportunidades</h3>
              <p className="text-red-100">Aumente hoje suas chances de venda</p>
            </div>
            <div className="text-center bg-black/20 p-4 rounded-lg">
              <h3 className="text-lg font-semibold mb-2">Mais resultados</h3>
              <p className="text-red-100">Somos o portal líder na geração de resultados</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
