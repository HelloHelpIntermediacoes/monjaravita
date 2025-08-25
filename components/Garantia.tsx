'use client';

export default function Garantia() {
  return (
    <section className="bg-withe-100 py-20 px-6 md:px-20 text-center">
      <div className="max-w-5xl mx-auto flex flex-col items-center gap-8">
        <img
          src="/garantia.png"
          alt="Selo Garantia 30 dias"
          className="w-28 h-28 object-contain"
        />

        <h2 className="text-2xl md:text-3xl font-bold text-blue-800">
          Garantia incondicional de 30 dias
        </h2>

        <p className="text-gray-700 text-lg max-w-2xl">
          Se você não estiver 100% satisfeito com os resultados, devolvemos seu dinheiro sem complicações. Sua compra está protegida!
        </p>

        <div className="flex flex-wrap justify-center gap-6 mt-8">
          <img src="/ssl-secure.png" alt="SSL Seguro" className="h-12" />
          <img src="/comprasegura.png" alt="Compra Segura" className="h-12" />
          <img src="/reclame-aqui.png" alt="Reclame Aqui" className="h-12" />
          <img src="/ebit.png" alt="Ebit" className="h-12" />
        </div>

        <p className="text-sm text-gray-600 mt-6">
          Pagamento 100% seguro com:
        </p>

        <div className="flex flex-wrap justify-center gap-6 mt-4">
          <img src="/pix.png" alt="Pix" className="h-10" />
          <img src="/mercado-pago.png" alt="Mercado Pago" className="h-10" />
          <img src="/mastercard.png" alt="Mastercard" className="h-10" />
          <img src="/visa.png" alt="Visa" className="h-10" />
        </div>
      </div>
    </section>
  );
}
