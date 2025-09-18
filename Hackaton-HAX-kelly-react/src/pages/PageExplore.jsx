import React, { useState, useEffect } from "react";
import Header from "./Header";
import Footer from "./Footer";
import ModalPrivacidade from "./ModalPrivacidade";
import PerfilCard from "./PerfilCard";
import "../styles/inspire.css";

// Imagens
import explorarImg from "../assets/explorar.png";
import perfilImg from "../assets/imagem.jpg";

const perfis = [
  { projeto: "Sistema Web", profissional: "João Silva", categoria: "dev", img: perfilImg },
  { projeto: "Identidade Visual", profissional: "Maria Oliveira", categoria: "designer", img: perfilImg },
  { projeto: "App Delivery", profissional: "Lucas Andrade", categoria: "ux-ui", img: perfilImg },
  { projeto: "Campanha Digital", profissional: "Ana Costa", categoria: "marketing", img: perfilImg },
  { projeto: "Ensaio Fotográfico", profissional: "Pedro Rocha", categoria: "fotografo", img: perfilImg },
  { projeto: "Produção de Vídeo", profissional: "Juliana Martins", categoria: "video-maker", img: perfilImg }
];

const categorias = [
  { id: "todos", label: "Todos" },
  { id: "designer", label: "Designer" },
  { id: "ux-ui", label: "UX/UI" },
  { id: "dev", label: "Dev" },
  { id: "fotografo", label: "Fotógrafo" },
  { id: "marketing", label: "Marketing" },
  { id: "video-maker", label: "Video Maker" }
];

const PageExplore = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("todos");
  const [modalOpen, setModalOpen] = useState(false);

  const filteredPerfis = perfis.filter(p => {
    const matchesCategory = selectedCategory === "todos" || p.categoria === selectedCategory;
    const matchesSearch = p.projeto.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          p.profissional.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="page-explore">
      <Header onOpenModal={() => setModalOpen(true)} />

      <main>
        <div className="carrossel" style={{ backgroundImage: `url(${explorarImg})` }}>
          <div className="titulo">
            <h1>Inspire-se em quem já está brilhando</h1>
          </div>
          <div className="paragrafo">
            <p>
              Explore uma seleção de <span>portifólios</span> criados por <span>profissionais</span> talentosos. 
              Veja na prática como nossa plataforma pode transformar a <span>apresentação</span> do seu <span>trabalho</span> e abrir portas para novas oportunidades.
            </p>
          </div>
        </div>

        <div className="logo-explorar">
          <h3><a href="/explore">Explorar</a></h3>
        </div>

        <div className="nav-explorar">
          <div className="search-container">
            <form className="search-form" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="text" 
                placeholder="Pesquisar" 
                aria-label="Pesquisa"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <button className="lupa" type="submit">
                <span className="material-icons">search</span>
              </button>
            </form>
          </div>
        </div>

        <div className="categoria-filtros">
          {categorias.map(cat => (
            <button 
              key={cat.id} 
              id={`${cat.id}-cat`}
              onClick={() => setSelectedCategory(cat.id)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <section className="perfil-grid">
          {filteredPerfis.map((perfil, i) => (
            <PerfilCard key={i} {...perfil} />
          ))}
        </section>
      </main>

      {modalOpen && <ModalPrivacidade onClose={() => setModalOpen(false)} />}
      <Footer />
    </div>
  );
};

export default PageExplore;
