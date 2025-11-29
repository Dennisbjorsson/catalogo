import { useState } from "react";
import "./formulario.css";

function FormularioProduto({ adicionarProduto }) {
  const [nome, setNome] = useState("");
  const [preco, setPreco] = useState("");
  const [descricao, setDescricao] = useState("");
  const [imagem, setImagem] = useState("");

  function enviarFormulario(e) {
    e.preventDefault();

    if (!nome || !preco || !descricao) {
      alert("Preencha todos os campos obrigatórios!");
      return;
    }

    adicionarProduto({
      nome,
      preco,
      descricao,
      imagem: imagem || "",
    });

    setNome("");
    setPreco("");
    setDescricao("");
    setImagem("");
  }

  return (
    <form className="form-produto" onSubmit={enviarFormulario}>
      <h2>Cadastrar Novo Produto</h2>

      <input
        type="text"
        placeholder="Nome"
        value={nome}
        onChange={(e) => setNome(e.target.value)}
      />

      <input
        type="text"
        placeholder="Preço"
        value={preco}
        onChange={(e) => setPreco(e.target.value)}
      />

      <input
        type="text"
        placeholder="Descrição"
        value={descricao}
        onChange={(e) => setDescricao(e.target.value)}
      />

      <input
        type="text"
        placeholder="URL da imagem (opcional)"
        value={imagem}
        onChange={(e) => setImagem(e.target.value)}
      />

      <button type="submit">Adicionar</button>
    </form>
  );
}

export default FormularioProduto;
