'use client';

import Image from 'next/image';

export default function Hero() {
  return (
    <section className="flex flex-col-reverse md:flex-row items-center justify-between bg-gradient-to-r from-blue-500 to-blue-300 text-white px-6 md:px-20 py-12 md:py-20">
      <div className="max-w-xl">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Já imaginou perder peso com mais foco e clareza mental?
        </h1>
        <p className="text-lg md:text-xl mb-6">
          A fórmula MonjaraVita combina emagrecimento inteligente com performance cognitiva para transformar seus dias.
        </p>
        <button className="bg-white text-blue-700 font-bold px-6 py-3 rounded-full shadow hover:bg-gray-100 transition">
          Quero minha transformação
        </button>
      </div>
      <div className="w-full md:w-1/2 mb-8 md:mb-0 flex justify-center">
        <Image
          src="/produto-placeholder.png"
          alt="Frasco MonjaraVita"
          width={300}
          height={300}
          className="rounded-lg shadow-xl"
        />
      </div>
    </section>
  );
}
