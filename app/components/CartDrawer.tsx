"use client";
import { X, ShoppingCart } from "lucide-react";
import { useCart } from "../context/CartContext";

// Defino o que o Drawer precisa receber: se está aberto e a função de fechar
interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
  // Puxo os dados do carrinho e a quantidade total do nosso contexto
  const { cart, cartCount } = useCart();

  // Se não estiver aberto, o React nem renderiza nada na tela
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex justify-end">
      {/* Fundo escuro com opacidade para dar foco no carrinho lateral */}
      <div 
        className="fixed inset-0 bg-black/50 transition-opacity" 
        onClick={onClose} 
      />
      
      {/* Painel branco que desliza da direita (animate-in) */}
      <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col p-6 animate-in slide-in-from-right duration-300">
        
        {/* Topo do carrinho com título em destaque e botão de fechar */}
        <div className="flex items-center justify-between border-b pb-4 mb-4">
          <div className="flex items-center gap-2 text-[#0060b1]">
            <ShoppingCart size={24} />
            <h2 className="text-xl font-black uppercase">Meu Carrinho</h2>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <X size={24} className="text-gray-500" />
          </button>
        </div>

        {/* Área da lista - uso 'overflow-y-auto' para scrollar se tiver muitos itens */}
        <div className="flex-1 overflow-y-auto space-y-4">
          {cart.length === 0 ? (
            // Estado vazio: centralizo um ícone e aviso o usuário
            <div className="h-full flex flex-col items-center justify-center text-gray-400 gap-2">
              <ShoppingCart size={48} className="opacity-20" />
              <p className="font-medium">Seu carrinho está vazio</p>
            </div>
          ) : (
            // Faço um map nos produtos do carrinho para listar um por um
            cart.map((item) => (
              <div key={item.id} className="flex gap-4 border-b pb-4 border-gray-100">
                {/* Miniatura do produto com borda suave */}
                <div className="w-20 h-20 bg-white border rounded p-1 flex-shrink-0">
                  <img src={item.image} alt={item.title} className="w-full h-full object-contain" />
                </div>
                <div className="flex-1">
                  {/* Título com limite de 2 linhas para manter o card alinhado */}
                  <h4 className="text-xs font-bold text-[#42464d] line-clamp-2 mb-1">{item.title}</h4>
                  <div className="flex items-baseline gap-2">
                    <span className="text-[#ff6500] font-black">
                      R$ {item.price.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </span>
                    <span className="text-[10px] text-gray-400 font-bold">Qtd: {item.quantity}</span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Só mostro o total e o botão de finalizar se houver itens no carrinho */}
        {cart.length > 0 && (
          <div className="border-t pt-4 mt-4 space-y-4">
            {/* Cálculo do total multiplicando preço pela quantidade de cada item */}
            <div className="flex justify-between items-center text-lg font-black text-[#42464d]">
              <span>TOTAL:</span>
              <span className="text-[#ff6500]">
                R$ {cart.reduce((acc, item) => acc + (item.price * item.quantity), 0).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
              </span>
            </div>
            {/* Botão chamativo seguindo o padrão da Kabum */}
            <button className="w-full bg-[#ff6500] text-white py-4 rounded font-black uppercase hover:bg-[#e05a00] transition-all shadow-lg shadow-[#ff6500]/20">
              Finalizar Pedido
            </button>
          </div>
        )}
      </div>
    </div>
  );
}