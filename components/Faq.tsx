'use client';

import { useState } from 'react';

export default function Faq() {
  const perguntas = [
    {
      pergunta: 'Como devo tomar o MonjaraVita?',
      resposta: 'Recomendamos 1 cápsula por dia, de preferência pela manhã ou no início da sua rotina. Consulte um profissional para casos específicos.',
    },
    {
      pergunta: 'Em quanto tempo verei resultados?',
      resposta: 'Muitos clientes relatam melhorias já nas primeiras semanas. Os efeitos completos podem ser percebidos com uso contínuo por 30 a 60 dias.',
    },
    {
      pergunta: 'Tem alguma contraindicação?',
      resposta: 'Pessoas com condições de saúde, gestantes ou lactantes devem consultar um profissional antes do uso. Produto indicado para adultos.',
    },
    {
      pergunta: 'O MonjaraVita é aprovado pela Anvisa?',
      resposta: 'Sim. O produto é regularizado como suplemento alimentar, fabricado segundo as boas práticas e normas vigentes.',
    },
    {
      pergunta: 'Tem frete grátis?',
      resposta: 'Sim, o plano com 3 ou mais unidades já inclui frete grátis para todo o Brasil.',
    },
    {
      pergunta: 'É seguro comprar pelo site?',
      resposta: 'Totalmente. Utilizamos criptografia SSL, checkout via Mercado Pago e garantimos reembolso em até 30 dias.',
    },
  ];

  const [ativo, setAtivo] = useState<number | null>(null);

  const toggle = (index: number) => {
    setAtivo(ativo === index ? null : index);
  };

  return (
    <section className="bg-white py-20 px-6 md:px-20 text-center">
      <h2 className="text-3xl md:text-4xl font-bold text-blue-800 mb-10">
        Dúvidas Frequentes
      </h2>

      <div className="max-w-4xl mx-auto text-left">
        {perguntas.map((item, index) => (
          <div
            key={index}
            className="border-b border-gray-200 py-4 cursor-pointer"
            onClick={() => toggle(index)}
          >
            <h3 className="text-blue-700 font-semibold text-lg flex justify-between items-center">
              {item.pergunta}
              <span>{ativo === index ? '−' : '+'}</span>
            </h3>
            {ativo === index && (
              <p className="mt-2 text-gray-700 text-sm">{item.resposta}</p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
