import "./cards.css";

function ProdutoCard({ nome, preco, descricao, imagem }) {
  return (
    <div className="card-produto">
      <img src={imagem} alt={nome} className="card-imagem" />

      <h3>{nome}</h3>
      <p>{descricao}</p>
      <strong>R$ {preco}</strong>
    </div>
  );
}

export default ProdutoCard