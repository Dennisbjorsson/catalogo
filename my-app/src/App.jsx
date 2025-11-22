import { useEffect, useState } from "react";
import Cards from "./componentes/cards";

const API_URL = "https://mockapi.io/clone/68935e51c49d24bce86a8c7e/produtos";

function App() {
  const [produtos, setProdutos] = useState([]);

  const [nome, setNome] = useState("");
  const [preco, setPreco] = useState("");
  const [descricao, setDescricao] = useState("");

  
  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((dados) => setProdutos(dados))
      .catch((error) => console.error("Erro ao buscar produtos:", error));
  }, []); 

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!nome.trim() || !preco.trim() || !descricao.trim()) return;

    const novoProduto = {
      nome: nome.trim(),
      preco: preco.trim(),
      descricao: descricao.trim(),
      imagem: "imagens/imagem.webp",
    };

    fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(novoProduto),
    })
      .then((res) => res.json())
      .then((dados) => {
        setProdutos([...produtos, dados]); 
      })
      .catch((error) => console.error("Erro ao adicionar produto:", error));

    
    setNome("");
    setPreco("");
    setDescricao("");
  };

  return (
    <div>
      {produtos.map((produto) => (
        <Cards key={produto._id} {...produto} />
      ))}

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Digite o nome do produto"
          value={nome}
          onChange={(e) => setNome(e.target.value)}/>

        <input
          type="number"
          placeholder="Digite o valor"
          value={preco}
          onChange={(e) => setPreco(e.target.value)}/>

        <input
          type="text"
          placeholder="Descrição do produto"
          value={descricao}
          onChange={(e) => setDescricao(e.target.value)}/>

        <button type="submit">Adicionar</button>
      </form>
    </div>
  );
}

export default App;
