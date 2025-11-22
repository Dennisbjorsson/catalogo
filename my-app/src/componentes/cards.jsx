function Cards({ nome, preco, descricao, imagem }) {
  return (
    <div className="produto-card">
      <img className="produto-imagem" src={imagem} alt={nome} />

      <h2 className="produto-nome">{nome}</h2>

      <p className="produto-descricao">{descricao}</p>

      <span className="produto-preco">{preco}</span>

      <button className="produto-botao">Comprar</button>
    </div>
  );
}

export default Cards;
