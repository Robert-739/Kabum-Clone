"use client";
import { Product } from "../types/product";
import { ShoppingCart, Star } from "lucide-react";
import { useCart } from "../context/CartContext";

// Aqui eu defino que esse componente precisa receber um objeto 'product' pra funcionar
interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  return (
    
    <div className="bg-white p-3 rounded flex flex-col relative border border-transparent hover:border-[#ff6500] hover:shadow-xl transition-all h-[450px]">
      
      {/* Selo de avaliação que fica flutuando no canto superior esquerdo (absolute) */}
      <div className="absolute top-2 left-2 flex items-center gap-1 bg-gray-100 px-2 py-1 rounded text-[10px] font-bold text-gray-600">
        {/* Ícone de estrela pintado de amarelo */}
        <Star size={10} className="fill-yellow-400 text-yellow-400" />
        {product.rating.rate} ({product.rating.count})
      </div>

      {/* Espaço da imagem - usei 'object-contain' pra foto não esticar nem cortar */}
      <div className="h-44 w-full flex items-center justify-center p-2 bg-white">
        <img src={product.image} alt={product.title} className="max-h-full object-contain" />
      </div>

      {/* Título do produto */}
      <div className="mt-4">
        <h3 className="text-[#42464d] text-sm font-bold line-clamp-3 leading-tight h-12 mb-2">
          {product.title}
        </h3>
      </div>

      <div className="mt-auto">
        {/* Preço riscado: simulei um valor 20% maior pra fingir um desconto */}
        <span className="text-gray-400 text-xs line-through">
          R$ {(product.price * 1.2).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
        </span>
        
        {/* Preço principal em destaque com o laranja da marca */}
        <div className="flex items-baseline gap-1">
          <span className="text-[#ff6500] text-2xl font-black">
            R$ {product.price.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
          </span>
        </div>
        
        <p className="text-[#7f858d] text-[10px] font-bold uppercase">
          À vista no PIX
        </p>
      </div>

      {/* Botão de compra com o ícone de carrinho lateral */}
      <button 
        onClick={() => addToCart(product)} //
        className="mt-4 w-full bg-[#ff6500] text-white flex items-center justify-center gap-2 py-2 rounded font-black text-xs hover:bg-[#e05a00] transition-all uppercase"
      >
        <ShoppingCart size={16} />
        Comprar
      </button>
    
    </div>
  );
}