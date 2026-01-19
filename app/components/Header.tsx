"use client";
import { useState } from "react";
import { Search, ShoppingCart, User, Menu } from "lucide-react";
import { useCart } from "../context/CartContext";
import CartDrawer from "./CartDrawer"; 

export default function Header() {
  // Pego o contador do contexto para atualizar a bolinha do carrinho
  const { cartCount } = useCart();
  // Estado local para controlar se o Drawer do carrinho está visível
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    // 'z-[60]' para o header ficar sempre acima do conteúdo principal
    <header className="w-full shadow-md relative z-[60]">
      {/* Barra Azul principal */}
      <div className="bg-[#0060b1] py-3 px-4">
        <div className="max-w-[1200px] mx-auto flex items-center gap-4 md:gap-8">
          
          <div className="flex items-center gap-4">
            <Menu className="text-white md:hidden cursor-pointer" />
            <div className="text-white text-3xl font-black italic tracking-tighter flex items-center cursor-pointer">
              KABUM<span className="text-[#ff6500]">!</span>
            </div>
          </div>

          <div className="flex-1 relative group">
            <input 
              type="text" 
              placeholder="Busque aqui..." 
              className="w-full py-2 px-4 pr-10 bg-white rounded-sm text-sm outline-none focus:ring-2 focus:ring-[#ff6500] transition-all"
            />
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-[#ff6500]" size={20} />
          </div>

          <div className="flex items-center gap-6">
            <div className="hidden md:flex items-center gap-2 text-white cursor-pointer group">
              <User size={28} className="group-hover:text-[#ff6500] transition-colors" />
              <div className="text-[10px] leading-tight">
                <p>Faça <span className="font-bold text-[#ff6500]">Login</span> ou</p>
                <p>crie seu <span className="font-bold text-[#ff6500]">Cadastro</span></p>
              </div>
            </div>

            {/* Ícone do Carrinho: quando clica, o estado 'isCartOpen' vira true */}
            <div 
              onClick={() => setIsCartOpen(true)}
              className="text-white flex items-center gap-2 cursor-pointer relative group"
            >
              <ShoppingCart size={28} className="group-hover:text-[#ff6500] transition-colors" />
              {/* Só mostro a bolinha (badge) se o contador for maior que zero */}
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#ff6500] text-[10px] font-bold px-1.5 rounded-full min-w-[18px] h-[18px] flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Renderizo o componente do carrinho lateral passando o estado e a função de fechar */}
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </header>
  );
}