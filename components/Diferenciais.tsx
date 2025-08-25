// components/Diferenciais.tsx
'use client';

export default function Diferenciais() {
  const dados = [
    {
      titulo: 'Fórmula com tripla ação',
      texto: 'Emagrecimento, foco e clareza mental em um único suplemento.',
    },
    {
      titulo: 'Ingredientes premium',
      texto: 'Com ativos naturais e vitaminas essenciais para sua saúde.',
    },
    {
      titulo: 'Produzido com qualidade',
      texto: 'Fabricado segundo as normas da Anvisa e boas práticas.',
    },
    {
      titulo: '100% seguro e natural',
      texto: 'Sem efeitos colaterais e liberado para uso diário adulto.',
    },
  ];

  return (
    <section className="bg-white py-16 px-6 md:px-20 text-center grid grid-cols-1 md:grid-cols-4 gap-6">
      {dados.map((item, i) => (
        <div key={i} className="bg-blue-50 p-6 rounded-xl shadow-md hover:scale-105 transition">
          <div className="text-3xl mb-2">🌿</div> {/* Ícone pode ser substituído por SVG depois */}
          <h3 className="font-bold text-lg mb-2 text-blue-700">{item.titulo}</h3>
          <p className="text-sm text-gray-600">{item.texto}</p>
        </div>
      ))}
    </section>
  );
}
