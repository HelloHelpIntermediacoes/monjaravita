'use client';

import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-gray-100 py-10 px-4 mt-12 border-t border-gray-300">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 text-sm text-gray-700">
        
        {/* Sobre a Empresa */}
        <div>
          <h4 className="font-semibold text-blue-800 mb-3">Monjara Vita</h4>
          <p>
            Suplementos naturais com tecnologia e qualidade para sua saúde e bem-estar. Compromisso com sua vitalidade e transformação!
          </p>
        </div>

        {/* Links Rápidos */}
        <div>
          <h4 className="font-semibold text-blue-800 mb-3">Navegação</h4>
          <ul className="space-y-2">
            <li><a href="#beneficios" className="hover:underline">Benefícios</a></li>
            <li><a href="#formula" className="hover:underline">Fórmula</a></li>
            <li><a href="#depoimentos" className="hover:underline">Depoimentos</a></li>
            <li><a href="#pacotes" className="hover:underline">Pacotes</a></li>
            <li><a href="#faq" className="hover:underline">Dúvidas Frequentes</a></li>
          </ul>
        </div>

        {/* Contato */}
        <div>
          <h4 className="font-semibold text-blue-800 mb-3">Contato</h4>
          <p>Email: atendimento@monjaravita.com.br</p>
          <p>WhatsApp: (11) 99999-9999</p>
          <p>Atendimento: Seg à Sex, das 9h às 18h</p>
        </div>

        {/* Segurança e Pagamento */}
        <div>
          <h4 className="font-semibold text-blue-800 mb-3">Segurança</h4>
          <div className="flex gap-3 flex-wrap">
            <img src="/ssl-secure.png" alt="SSL" className="h-8" />
            <img src="/comprasegura.png" alt="Compra Segura" className="h-8" />
            <img src="/reclame-aqui.png" alt="Reclame Aqui" className="h-8" />
            <img src="/mercado-pago.png" alt="Mercado Pago" className="h-8" />
            <img src="/mastercard.png" alt="Mastercard" className="h-8" />
            <img src="/visa.png" alt="Visa" className="h-8" />
            <img src="/pix.png" alt="Pix" className="h-8" />
            <img src="/ebit.png" alt="Ebit" className="h-8" />
          </div>
        </div>
      </div>

      <div className="text-center text-gray-500 text-xs mt-10">
        © {new Date().getFullYear()} Monjara Vita - Todos os direitos reservados.
      </div>
    </footer>
  );
}
