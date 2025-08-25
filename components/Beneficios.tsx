'use client';

export default function Beneficios() {
  const beneficios = [
    { emoji: '🔥', texto: 'Auxilia na queima de gordura corporal' },
    { emoji: '🧠', texto: 'Melhora da memória, foco e concentração' },
    { emoji: '💪', texto: 'Mais energia física e mental para o dia' },
    { emoji: '😌', texto: 'Redução da ansiedade e compulsão alimentar' },
    { emoji: '🌙', texto: 'Ajuda na qualidade do sono e recuperação' },
    { emoji: '🧬', texto: 'Ativos naturais com ação neuroprotetora' },
    { emoji: '⏱️', texto: 'Ação rápida e uso diário simples' },
    { emoji: '✅', texto: 'Fórmula aprovada e registrada conforme normas' },
  ];

  return (
    <section className="bg-gradient-to-b from-blue-100 to-white py-16 px-6 md:px-20 text-center">
      <h2 className="text-3xl md:text-4xl font-bold text-blue-800 mb-4">
        Conheça os benefícios da fórmula MonjaraVita
      </h2>
      <p className="text-gray-700 mb-12 max-w-3xl mx-auto">
        Cada cápsula combina ingredientes naturais para apoiar seu corpo e mente de forma sinérgica. Confira o que ela pode fazer por você:
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 text-left max-w-6xl mx-auto">
        {beneficios.map((item, index) => (
          <div
            key={index}
            className="flex items-start gap-4 bg-white p-6 rounded-lg shadow hover:shadow-xl transition"
          >
            <div className="text-3xl">{item.emoji}</div>
            <p className="text-gray-800 font-medium">{item.texto}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
