'use client';

export default function Pacotes() {
  const pacotes = [
    {
      titulo: '1 Unidade',
      preco: '12x de R$19,90',
      descricao: 'Tratamento de 1 mês',
      destaque: false,
    },
    {
      titulo: '3 Unidades',
      preco: '12x de R$49,70',
      descricao: 'Economize + Frete Grátis',
      destaque: true,
    },
    {
      titulo: '5 Unidades',
      preco: '12x de R$69,90',
      descricao: 'Plano Intensivo + Bônus Especial',
      destaque: false,
    },
  ];

  return (
    <section className="bg-white py-20 px-6 md:px-20 text-center">
      <h2 className="text-3xl md:text-4xl font-bold text-blue-800 mb-10">
        Sua transformação começa aqui
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {pacotes.map((item, index) => (
          <div
            key={index}
            className={`p-6 rounded-xl shadow-lg transition border-2 ${
              item.destaque
                ? 'border-yellow-400 scale-105 bg-yellow-50'
                : 'border-gray-200 bg-gray-50'
            }`}
          >
            <h3 className="text-xl font-bold text-blue-700 mb-2">{item.titulo}</h3>
            <p className="text-lg text-gray-600 mb-4">{item.descricao}</p>
            <p className="text-2xl font-extrabold text-blue-900 mb-6">{item.preco}</p>
            <button className="bg-blue-700 text-white font-bold px-6 py-3 rounded-full hover:bg-blue-800 transition">
              Comprar Agora
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
