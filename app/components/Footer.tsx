import { Facebook, Instagram, Twitter, Youtube, Headphones } from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full bg-[#0060b1] text-white mt-10">
      
      {/* Faixa de Atendimento: Azul um pouco diferente pra destacar */}
      <div className="bg-[#005599] py-6 border-b border-blue-400/20">
        <div className="max-w-[1200px] mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
          
          {/* Lado esquerdo: Infos de contato com o ícone de fone */}
          <div className="flex items-center gap-4">
            <Headphones size={40} className="text-[#ff6500]" />
            <div>
              <p className="font-bold text-lg leading-tight">Atendimento ao Cliente</p>
              <p className="text-xs text-blue-200">Segunda a Sexta das 08h às 20h</p>
            </div>
          </div>
          
          {/* Lado direito: Redes sociais com efeito de hover no fundo */}
          <div className="flex gap-4">
            <div className="bg-white/10 p-2 rounded-full hover:bg-[#ff6500] cursor-pointer transition-colors">
              <Facebook size={20} />
            </div>
            <div className="bg-white/10 p-2 rounded-full hover:bg-[#ff6500] cursor-pointer transition-colors">
              <Instagram size={20} />
            </div>
            <div className="bg-white/10 p-2 rounded-full hover:bg-[#ff6500] cursor-pointer transition-colors">
              <Twitter size={20} />
            </div>
            <div className="bg-white/10 p-2 rounded-full hover:bg-[#ff6500] cursor-pointer transition-colors">
              <Youtube size={20} />
            </div>
          </div>
        </div>
      </div>

      {/* Grid de Links*/}
      <div className="max-w-[1200px] mx-auto px-4 py-10 grid grid-cols-2 md:grid-cols-4 gap-8">
        
        {/* Coluna 1: Institucional */}
        <div>
          <h3 className="font-bold text-sm uppercase mb-4 text-[#ff6500]">Institucional</h3>
          <ul className="text-xs space-y-2 text-blue-100">
            <li className="hover:underline cursor-pointer">Quem somos</li>
            <li className="hover:underline cursor-pointer">Termos e Condições</li>
            <li className="hover:underline cursor-pointer">Política de Privacidade</li>
          </ul>
        </div>

        {/* Coluna 2: Ajuda */}
        <div>
          <h3 className="font-bold text-sm uppercase mb-4 text-[#ff6500]">Ajuda</h3>
          <ul className="text-xs space-y-2 text-blue-100">
            <li className="hover:underline cursor-pointer">Como comprar</li>
            <li className="hover:underline cursor-pointer">Prazos de entrega</li>
            <li className="hover:underline cursor-pointer">Trocas e Devoluções</li>
          </ul>
        </div>

        {/* Coluna 3: Formas de Pagamento (simulando os cartões) */}
        <div>
          <h3 className="font-bold text-sm uppercase mb-4 text-[#ff6500]">Pagamento</h3>
          <div className="grid grid-cols-4 gap-2 opacity-70">
            {/* Quadradinhos brancos simulando cartões */}
            <div className="bg-white h-6 w-10 rounded-sm"></div>
            <div className="bg-white h-6 w-10 rounded-sm"></div>
            <div className="bg-white h-6 w-10 rounded-sm"></div>
            <div className="bg-white h-6 w-10 rounded-sm"></div>
          </div>
        </div>

        {/* Coluna 4: Newsletter (Campo de captura de e-mail) */}
        <div>
          <h3 className="font-bold text-sm uppercase mb-4 text-[#ff6500]">Newsletter</h3>
          <p className="text-[10px] mb-2 text-blue-100">Receba ofertas exclusivas por e-mail!</p>
          <div className="flex">
            {/* Input grudado no botão usando */}
            <input 
              type="text" 
              placeholder="Seu e-mail" 
              className=" bg-white p-2 text-black text-xs rounded-l-sm outline-none w-full"
            />
            <button className="bg-[#ff6500] px-3 rounded-r-sm font-bold text-xs uppercase hover:bg-[#e05a00]">Ok</button>
          </div>
        </div>
      </div>

      {/* Faixa de Copyright: Footer */}
      <div className="bg-[#004a8a] py-4">
        <div className="max-w-[1200px] mx-auto px-4 text-center">
          <p className="text-[10px] text-blue-300">
            © 2026 KABUM! CLONE - Desenvolvido para fins de estudo e prática. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}