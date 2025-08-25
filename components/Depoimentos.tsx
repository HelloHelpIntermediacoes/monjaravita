'use client';

import Image from 'next/image';

export default function Depoimentos() {
  const depoimentos = [
    {
      nome: 'Juliana M.',
      cidade: 'São Paulo – SP',
      avatar: '/avatar1.jpg',
      texto:
        'Estou usando há 3 semanas e já me sinto outra pessoa. Consegui eliminar 2kg, estou dormindo melhor e minha produtividade aumentou muito!',
    },
    {
      nome: 'Carlos T.',
      cidade: 'Belo Horizonte – MG',
      avatar: '/avatar2.jpg',
      texto:
        'No começo comprei pela curiosidade, mas hoje não fico sem. O foco mental e a disposição são absurdos. Vale cada cápsula!',
    },
    {
      nome: 'Fernanda L.',
      cidade: 'Florianópolis – SC',
      avatar: '/avatar3.jpg',
      texto:
        'A MonjaraVita me ajudou a controlar a ansiedade e parei de beliscar à noite. Estou me sentindo bem melhor e mais leve.',
    },
  ];

  return (
    <section className="bg-blue-50 py-20 px-6 md:px-20 text-center">
      <h2 className="text-3xl md:text-4xl font-bold text-blue-800 mb-10">
        O que estão dizendo sobre o MonjaraVita
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto text-left">
        {depoimentos.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow p-6 flex flex-col gap-4 hover:shadow-xl transition"
          >
            <div className="flex items-center gap-4">
              <Image
                src={item.avatar}
                alt={item.nome}
                width={56}
                height={56}
                className="rounded-full object-cover"
              />
              <div>
                <h3 className="text-blue-800 font-semibold">{item.nome}</h3>
                <p className="text-sm text-gray-500">{item.cidade}</p>
              </div>
            </div>
            <p className="text-gray-700 text-sm">{item.texto}</p>
            <div className="text-yellow-400 text-xl">★★★★★</div>
          </div>
        ))}
      </div>
    </section>
  );
}
