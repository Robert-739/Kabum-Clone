import { Search, ShoppingCart, User, Menu, Headphones } from "lucide-react";

export default function Header() {
  return (
    <header className="w-full shadow-md">
      
      {/* Parte de cima */}
      <div className="bg-[#0060b1] py-3 px-4">
        {/* Limito a largura em 1200px pra não espalhar tudo em telas maiores */}
        <div className="max-w-[1200px] mx-auto flex items-center gap-4 md:gap-8">
          
          {/* Logo e Menu Mobile */}
          <div className="flex items-center gap-4">
            {/* O ícone de menu só aparece no celular (hidden md:hidden) */}
            <Menu className="text-white md:hidden" />
            <div className="text-white text-3xl font-black italic tracking-tighter flex items-center">
              KABUM<span className="text-[#ff6500]">!</span>
            </div>
          </div>

          {/* Barra de Busca - Ocupa todo o espaço sobrando (flex-1) */}
          <div className="flex-1 relative group ">
            <input 
              type="text" 
              placeholder="Busque aqui..." 
              // 'focus:ring-2' faz aquela borda laranja aparecer quando clica pra digitar
              className="w-full py-2 px-4 pr-10 rounded-sm text-sm outline-none focus:ring-2 focus:ring-[#ff6500] bg-white text-[#42464d]"
            />
            {/* Ícone de lupa posicionado em cima do input (absolute) */}
            <Search className="absolute right-3 top-2 text-[#0060b1] w-5 h-5 cursor-pointer" />
          </div>

          {/* Área de Login e Carrinho */}
          <div className="flex items-center gap-6">
            {/* Escondo o texto de login no celular pra não amontoar */}
            <div className="hidden lg:flex items-center gap-2 text-white cursor-pointer group">
              <User size={28} className="group-hover:text-[#ff6500] transition-colors" />
              <div className="text-[11px] leading-tight">
                <p>Login/Cadastro</p>
                <p className="font-bold uppercase">Meu Perfil</p>
              </div>
            </div>

            {/* Ícone do Carrinho com a bolinha do número (badge) */}
            <div className="text-white flex items-center gap-2 cursor-pointer relative group">
              <ShoppingCart size={28} className="group-hover:text-[#ff6500] transition-colors" />
              {/* Esse span é a bolinha laranja com o número 0 */}
              <span className="absolute -top-1 -right-1 bg-[#ff6500] text-[10px] font-bold px-1.5 rounded-full">0</span>
            </div>
          </div>
        </div>
      </div>

      {/* Faixa de baixo: Azul mais escuro pra navegação */}
      <nav className="bg-[#005599] hidden md:block border-t border-blue-400/20">
        <div className="max-w-[1200px] mx-auto flex gap-8 py-2 px-4 text-[12px] text-white font-bold uppercase overflow-x-auto whitespace-nowrap">
          {/* Menu de Departamentos com o ícone de hambúrguer */}
          <span className="flex items-center gap-1 hover:text-[#ff6500] cursor-pointer"><Menu size={14}/> Departamentos</span>
          <span className="hover:text-[#ff6500] cursor-pointer">Lançamentos</span>
          {/* Destaquei o Ofertas do Dia em laranja igual no site original */}
          <span className="hover:text-[#ff6500] cursor-pointer text-[#ff6500]">Ofertas do Dia</span>
          <span className="hover:text-[#ff6500] cursor-pointer">PC Gamer</span>
          <span className="hover:text-[#ff6500] cursor-pointer">Monte seu PC</span>
        </div>
      </nav>
    </header>
  );
}