'use client';

export default function Formula() {
  const ativos = [
    {
      nome: 'Cafeína Natural dosada ☕',
      descricao: 'Estimula o foco e a energia sem causar pico de ansiedade.',
    },
    {
      nome: 'L-Teanina 🍃',
      descricao: 'Promove relaxamento sem sedação e equilíbrio mental.',
    },
    {
      nome: 'Colina + Bacopa 🧠',
      descricao: 'Melhora da memória, atenção e processamento cerebral.',
    },
    {
      nome: 'Cromo Picolinato 🔥',
      descricao: 'Auxilia no controle do apetite e redução da compulsão.',
    },
    {
      nome: 'Magnésio + Vitaminas B 💪',
      descricao: 'Atuam no sistema nervoso e metabolismo energético.',
    },
    {
      nome: 'Fibras solúveis 🌿',
      descricao: 'Contribuem para saciedade e regulação intestinal.',
    },
    {
      nome: 'Triptofano 🌙',
      descricao: 'Precursor da serotonina, melhora humor e sono.',
    },
    {
      nome: 'Zinco + Selênio 🔬',
      descricao: 'Atuam na imunidade e proteção celular antioxidante.',
    },
  ];

  return (
    <section className="bg-white py-20 px-6 md:px-20 text-center">
      <h2 className="text-3xl md:text-4xl font-bold text-blue-800 mb-4">
        Composição da fórmula MonjaraVita
      </h2>
      <p className="text-gray-700 mb-12 max-w-3xl mx-auto">
        Uma combinação precisa de ativos naturais e nutrientes que atuam em sinergia no corpo e na mente.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto text-left">
        {ativos.map((item, index) => (
          <div
            key={index}
            className="bg-blue-50 p-6 rounded-xl shadow hover:shadow-lg transition"
          >
            <h3 className="text-blue-700 font-semibold text-lg mb-2">{item.nome}</h3>
            <p className="text-sm text-gray-700">{item.descricao}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
