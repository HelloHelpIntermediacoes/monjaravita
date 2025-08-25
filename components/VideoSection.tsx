'use client';

import Image from 'next/image';

export default function VideoSection() {
  return (
    <section className="relative bg-blue-100 py-16 px-6 md:px-20 text-center">
      <div className="max-w-4xl mx-auto relative">
        {/* Imagem com botão de play por cima */}
        <div className="relative rounded-xl overflow-hidden shadow-lg">
          <Image
            src="/capa-video.jpg"
            alt="Vídeo MonjaraVita"
            width={1000}
            height={560}
            className="w-full h-auto"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <button className="bg-white text-blue-600 p-4 rounded-full shadow-lg hover:scale-110 transition">
              ▶
            </button>
          </div>
        </div>
        <h2 className="text-2xl md:text-3xl font-bold text-blue-800 mt-8">
          Transforme sua rotina com MonjaraVita
        </h2>
        <p className="text-gray-700 mt-2 mb-6">
          Assista ao vídeo e descubra como nossa fórmula atua no seu corpo e mente.
        </p>
        <button className="bg-blue-700 text-white font-bold px-6 py-3 rounded-full shadow hover:bg-blue-800 transition">
          Quero ver os benefícios
        </button>
      </div>
    </section>
  );
}
