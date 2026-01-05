// Importando os componentes que eu criei e os ícones
import Header from "./components/Header";
import ProductCard from "./components/ProductCard";
import Footer from "./components/Footer";
import CardMenorComponent from "./components/CardMenor";
import { Product } from "./types/product";
import { Headphones } from "lucide-react"; 
import { CardMenor } from "./types/cardmenor";

// Aqui é onde eu busco os dados da API. 
// Usei async/await pra esperar a resposta antes de tentar listar os produtos.
async function getProducts(): Promise<Product[]> {
  // Pego só a categoria de eletrônicos pra ficar mais parecido com a Kabum
  const resposta = await fetch('https://fakestoreapi.com/products/category/electronics');
  
  // Se der erro no processo ele ja mostra o erro
  if (!resposta.ok) throw new Error('Falha ao buscar produtos');
  
  // Transformo o que veio da internet em um objeto que o JS entende
  return resposta.json();
}

export default async function Home() {
  // Chamo a função de busca e guardo o resultado na variável 'products'
  const products = await getProducts(); 

  return (
    // 'flex-col min-h-screen' garante que o rodapé fique sempre embaixo, mesmo com pouco conteúdo
    <div className="flex flex-col min-h-screen bg-[#f2f3f4]">
      
      <Header />
      <main className="flex-grow">
        
        {/*Busquei o código do fundo da img para usar de bg, afim de n deformar a imagem*/}
        <div className="w-full bg-[#000228] mb-4">
           {/* Centralizei o banner pra acompanhar o resto do site */}
           <div className="max-w-[1200px] mx-auto px-4">
              <img 
                src="https://e3ba6e8732e83984.cdn.gocache.net/uploads/image/file/2785185/large_0aac808a47933929f736854af29bbd27.jpg" 
                alt="Banner Kabum"
                className="w-full rounded-b-xl"
              />
           </div>
        </div>

        {/* Container principal que segura as ofertas e a grade de produtos */}
        <div className="max-w-[1200px] mx-auto px-4 mt-8 pb-10">
          
          {/* Título com aquela barra laranja embaixo */}
          <div className="flex items-center justify-between bg-white p-4 rounded-t-lg border-b-4 border-[#ff6500] mb-6">
            <div className="flex items-center gap-3">
               {/* Quadradinho do ícone com a cor da marca */}
               <div className="bg-[#ff6500] p-2 rounded-sm text-white">
                  <Headphones size={24} />
               </div>
               <div>
                  <h2 className="text-xl font-black italic text-[#ff6500] uppercase">
                    Ofertas do Dia
                  </h2>
               </div>
            </div>
          </div>

          {/* Grid responsivo */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {/* Faço um loop no array de produtos e mando cada um pro componente ProductCard */}
            {products.map((product: Product) => ( 
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}