let noticias = JSON.parse(localStorage.getItem("noticias")) || [
    {
      id: 1,
      categoria: "tecnologia",
      titulo: "Nova tecnologia revoluciona o mercado digital",
      data: "25/03/2026",
      imagem: "https://images.unsplash.com/photo-1518770660439-4636190af475",
      conteudo: "Uma inovação tecnológica está mudando completamente o cenário digital global."
    },
    {
      id: 2,
      categoria: "ia",
      titulo: "Inteligência artificial cresce rapidamente",
      data: "24/03/2026",
      imagem: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d",
      conteudo: "A inteligência artificial avança e impacta diversas áreas da sociedade."
    },
    {
      id: 3,
      categoria: "tecnologia",
      titulo: "Empresas investem bilhões em inovação",
      data: "23/03/2026",
      imagem: "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
      conteudo: "Grandes empresas estão investindo pesado em novas tecnologias."
    }
  ];
  
  const grid = document.getElementById("grid");
  
  function render(lista) {
    grid.innerHTML = "";
    lista.forEach(n => {
      const card = document.createElement("div");
      card.className = "card";
  
      card.innerHTML = `
        <img src="${n.imagem}">
        <h3>${n.titulo}</h3>
      `;
  
      card.onclick = () => abrir(n);
  
      grid.appendChild(card);
    });
  }
  
  function filtrar(cat) {
    if (cat === "todas") return render(noticias);
    render(noticias.filter(n => n.categoria === cat));
  }
  
  function abrir(n) {
    document.getElementById("grid").classList.add("hidden");
    document.getElementById("pagina").classList.remove("hidden");
  
    titulo.textContent = n.titulo;
    data.textContent = n.data;
    conteudo.textContent = n.conteudo;
    imagem.src = n.imagem;
  
    window.noticiaAtual = n.id;
    carregarComentarios();
  }
  
  function voltar() {
    document.getElementById("grid").classList.remove("hidden");
    document.getElementById("pagina").classList.add("hidden");
  }
  
  function adicionarNoticia() {
    const nova = {
      id: Date.now(),
      titulo: tituloInput.value,
      categoria: categoriaInput.value,
      imagem: imagemInput.value || "https://images.unsplash.com/photo-1518770660439-4636190af475",
      conteudo: conteudoInput.value,
      data: new Date().toLocaleDateString()
    };
  
    noticias.push(nova);
    localStorage.setItem("noticias", JSON.stringify(noticias));
    render(noticias);
  }
  
  function comentar() {
    let comentarios = JSON.parse(localStorage.getItem("comentarios")) || {};
    
    if (!comentarios[noticiaAtual]) {
      comentarios[noticiaAtual] = [];
    }
  
    comentarios[noticiaAtual].push(comentarioInput.value);
    localStorage.setItem("comentarios", JSON.stringify(comentarios));
  
    comentarioInput.value = "";
    carregarComentarios();
  }
  
  function carregarComentarios() {
    let comentarios = JSON.parse(localStorage.getItem("comentarios")) || {};
    lista = comentarios[noticiaAtual] || [];
  
    comentariosHTML = document.getElementById("comentarios");
    comentariosHTML.innerHTML = "";
  
    lista.forEach(c => {
      const li = document.createElement("li");
      li.textContent = c;
      comentariosHTML.appendChild(li);
    });
  }
  
  render(noticias);