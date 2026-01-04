***KaBuM! Clone - Projeto de Estudo***


Este projeto foi desenvolvido com o objetivo de recriar a interface da KaBuM! para colocar em prática o aprendizado em Next.js e Tailwind CSS. O foco principal foi o desafio técnico de construir um e-commerce funcional que consome dados de uma API externa, tratando a responsividade e a tipagem com TypeScript.

Tecnologias utilizadas
Para este projeto, escolhi uma stack moderna focada em performance e escalabilidade:

* **Next.js 15 (App Router):** Framework principal para estruturação das rotas e uso de Server Components para a busca de dados.

* **Tailwind CSS v4:** Utilizado para toda a estilização. A escolha se deu pela agilidade no desenvolvimento do layout e facilidade em lidar com design responsivo.

* **TypeScript:** Implementado para garantir a segurança dos dados. Criei interfaces para tipar os objetos que vêm da API, evitando erros de renderização.

* **Lucide React:** Biblioteca utilizada para os ícones funcionais no Header, Cards e Footer.

* **Integração com API e Tratamento de Dados:**
O site consome dados reais da Fake Store API para simular uma vitrine de eletrônicos.

* **Consumo de dados:** Utilizei a função fetch dentro de um componente assíncrono para buscar os produtos.

* **Formatação de Moeda:** Os valores da API foram convertidos para o padrão brasileiro (R$) através do método toLocaleString('pt-BR').

* **Renderização Dinâmica:** A listagem é gerada automaticamente através do mapeamento do array de produtos recebido, garantindo que o layout se mantenha consistente independente da quantidade de itens.

Estrutura e Responsividade
O design foi pensado para manter a identidade visual da marca original:

* **Identidade Visual:** Aplicação rigorosa da paleta de cores (azul e laranja) e tipografia pesada para títulos.

* **Layout Adaptável:** O grid de produtos é responsivo, alternando entre 1 coluna em dispositivos móveis e até 4 colunas em telas desktop.

* **Componentização:** O código foi dividido em componentes reutilizáveis como Header, Footer e ProductCard, facilitando a manutenção.

Como rodar o projeto localmente
1.  **Clone o repositório**:
    
    git clone [https://github.com/Robert-739/Kabum-Clone.git](https://github.com/Robert-739/Kabum-Clone.git)
    
2.  **Instale as dependências**:
    
    npm install
    
3.  **Inicie o servidor de desenvolvimento**:
    
    npm run dev
    
4.  **Acesse no navegador**: `http://localhost:3000`
