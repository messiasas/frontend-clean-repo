import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [produtos, setProdutos] = useState([]);
  const [nome, setNome] = useState("");
  const [preco, setPreco] = useState("");
  const [imagem, setImagem] = useState(null);

  // 🔄 Buscar produtos
  useEffect(() => {
    fetch("https://backend-clean-repo.onrender.com/produtos")
      .then(res => res.json())
      .then(data => setProdutos(data));
  }, []);

  // 📤 Upload + cadastro
  async function cadastrarProduto(e) {
    e.preventDefault();

    const formData = new FormData();
    formData.append("imagem", imagem);

    // upload da imagem
    const uploadRes = await fetch("https://backend-clean-repo.onrender.com/upload", {
      method: "POST",
      body: formData
    });

    const uploadData = await uploadRes.json();

    // salvar produto
    await fetch("https://backend-clean-repo.onrender.com/produto", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        nome,
        preco: parseFloat(preco),
        imagemUrl: uploadData.imageUrl
      })
    });

    window.location.reload();
  }

  async function comprar(produtoId) {
  const clienteId = "COLE_AQUI_O_ROWKEY_DO_CLIENTE";

  await fetch("https://backend-clean-repo.onrender.com/pedido", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      clienteId,
      produtoId,
      quantidade: 1
    })
    });

    alert("Pedido realizado com sucesso! 🎉");
  }

  return (
    <div className="container">
      <h1>☕ Loja de Canecas</h1>

      <form onSubmit={cadastrarProduto} className="form">
        <input
          placeholder="Nome da caneca"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
        />
        <input
          placeholder="Preço"
          value={preco}
          onChange={(e) => setPreco(e.target.value)}
        />
        <input
          type="file"
          onChange={(e) => setImagem(e.target.files[0])}
        />
        <button type="submit">Cadastrar</button>
      </form>

      <div className="grid">
        {produtos.map((p) => (
          <div key={p.rowKey} className="card">
            <img src={p.imagemUrl} alt={p.nome} />
            <h3>{p.nome}</h3>
            <p>R$ {p.preco}</p>
            <button onClick={() => comprar(p.rowKey)}>
              Comprar
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;