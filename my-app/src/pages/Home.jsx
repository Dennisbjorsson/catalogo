import { useEffect, useState } from "react";
import ProdutoCard from "../componentes/cards";
import FormularioProduto from "../componentes/formulario";
import "./home.css";

function Home() {
  const [produtos, setProdutos] = useState([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    // Simula uma API
    setTimeout(() => {
      setProdutos([
        {
          id: 1,
          nome: "Camiseta Preta",
          preco: "49.90",
          descricao: "Camiseta 100% algodão.",
          imagem: "imagens/camiseta.webp",
        },
        {
          id: 2,
          nome: "Boné Azul",
          preco: "29.90",
          descricao: "Boné confortável e ajustável.",
          imagem: "imagens/bone.webp",
        },
      ]);
      setCarregando(false);
    }, 1500);
  }, []);

  function adicionarProduto(novo) {
    setProdutos([...produtos, { ...novo, id: Date.now() }]);
  }

  return (
    <div className="home-container">
      <h1>Catálogo de Produtos</h1>

      {carregando ? (
        <h2>Carregando produtos...</h2>
      ) : (
        <>
          <FormularioProduto adicionarProduto={adicionarProduto} />

          <div className="lista-produtos">
            {produtos.map((p) => (
              <ProdutoCard
                key={p.id}
                nome={p.nome}
                preco={p.preco}
                descricao={p.descricao}
                imagem={p.imagem}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default Home;