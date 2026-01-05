import { CardMenor } from "../types/cardmenor";

interface CardMenorProps {
  card: CardMenor;
}

export default function CardMenorComponent({ card }: CardMenorProps) {
  return (
    <div className="flex items-center">
      <div className="flex flex-col items-center justify-center bg-white border border-gray-200 rounded-xl p-4 w-28 h-36 shadow-sm hover:border-[#ff6500] transition-colors cursor-pointer group">
        <div className="w-12 h-12 mb-4">
          <img 
            src={card.image} 
            alt={card.title} 
            className="w-full h-full object-contain grayscale group-hover:grayscale-0 transition-all" 
          />
        </div>
        <span className="text-[10px] font-bold text-[#42464d] text-center leading-tight">
          {card.title}
        </span>
      </div>
    </div>
  );
}