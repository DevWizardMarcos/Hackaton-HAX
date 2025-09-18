import React, { useState } from "react";
import "../styles/portfolio.css"
import { FaUser, FaGithub, FaBehance, FaLinkedin, FaDribbble, FaInstagram, FaLink } from "react-icons/fa";

const Portfolio = () => {
  // --- MENU HAMBURGUER ---
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleMenu = () => setMenuOpen(!menuOpen);

  // --- MODAL PRIVACIDADE ---
  const [isModalOpen, setModalOpen] = useState(false);

  // --- PORTFÓLIO ---
  const [isEditMode, setEditMode] = useState(false);
  const [projectData, setProjectData] = useState({
    name: "Projeto Hackathon",
    images: [],
    niche: "Criação de site e Identidade Visual",
    participants: [
      { name: "Usuário Um", profileUrl: "https://github.com/usuario1" },
      { name: "Usuário Dois", profileUrl: "https://github.com/usuario2" }
    ],
    description: "Este projeto foi desenvolvido como parte do Hackathon da Infinity School...",
    links: ["https://github.com/seu-usuario/repo-do-projeto", "https://www.behance.net/seu-projeto"]
  });

  // --- INPUTS TEMPORÁRIOS PARA ADIÇÃO ---
  const [newImageUrl, setNewImageUrl] = useState("");
  const [newParticipantName, setNewParticipantName] = useState("");
  const [newParticipantUrl, setNewParticipantUrl] = useState("");
  const [newLinkUrl, setNewLinkUrl] = useState("");

  // --- FUNÇÕES AUXILIARES ---
  const getIconForUrl = (url) => {
    if (!url) return <FaLink />;
    if (url.includes('github.com')) return <FaGithub />;
    if (url.includes('behance.net')) return <FaBehance />;
    if (url.includes('linkedin.com')) return <FaLinkedin />;
    if (url.includes('dribbble.com')) return <FaDribbble />;
    if (url.includes('instagram.com')) return <FaInstagram />;
    return <FaLink />;
  };

  const addImage = () => {
    if (!newImageUrl) return;
    setProjectData({ ...projectData, images: [...projectData.images, newImageUrl] });
    setNewImageUrl("");
  };

  const addParticipant = () => {
    if (!newParticipantName || !newParticipantUrl) {
      alert("Preencha nome e URL do participante.");
      return;
    }
    setProjectData({
      ...projectData,
      participants: [...projectData.participants, { name: newParticipantName, profileUrl: newParticipantUrl }]
    });
    setNewParticipantName("");
    setNewParticipantUrl("");
  };

  const addLink = () => {
    if (!newLinkUrl) return;
    setProjectData({ ...projectData, links: [...projectData.links, newLinkUrl] });
    setNewLinkUrl("");
  };

  const removeItem = (type, index) => {
    if (!window.confirm("Tem certeza que deseja remover este item?")) return;
    const newData = { ...projectData };
    if (type === "image") newData.images.splice(index, 1);
    if (type === "participant") newData.participants.splice(index, 1);
    if (type === "link") newData.links.splice(index, 1);
    setProjectData(newData);
  };

  return (
    <div>
      {/* --- HEADER --- */}
      <header>
        <div className="logo">Logo</div>
        <button onClick={toggleMenu} aria-expanded={menuOpen}>
          ☰
        </button>
        <nav className={menuOpen ? "active" : ""}>
          <a href="/">Home</a>
          <a href="/explorar">Explorar</a>
          <a href="/blog">Blog</a>
        </nav>
      </header>

      {/* --- PORTFÓLIO --- */}
      <section>
        {/* NOME */}
        {isEditMode ? (
          <input
            type="text"
            value={projectData.name}
            onChange={(e) => setProjectData({ ...projectData, name: e.target.value })}
          />
        ) : (
          <h1>{projectData.name}</h1>
        )}

        {/* NICHO */}
        {isEditMode ? (
          <input
            type="text"
            value={projectData.niche}
            onChange={(e) => setProjectData({ ...projectData, niche: e.target.value })}
          />
        ) : (
          <p><strong>Nicho:</strong> {projectData.niche}</p>
        )}

        {/* DESCRIÇÃO */}
        {isEditMode ? (
          <textarea
            value={projectData.description}
            onChange={(e) => setProjectData({ ...projectData, description: e.target.value })}
          />
        ) : (
          <p>{projectData.description}</p>
        )}

        {/* IMAGENS */}
        {projectData.images.length > 0 && (
          <div className="carousel">
            {projectData.images.map((url, index) => (
              <div key={index} className="carousel-item">
                <img src={url} alt={`Imagem ${index + 1}`} />
                {isEditMode && <button onClick={() => removeItem("image", index)}>×</button>}
              </div>
            ))}
          </div>
        )}

        {isEditMode && (
          <div>
            <input
              type="text"
              placeholder="URL da nova imagem"
              value={newImageUrl}
              onChange={(e) => setNewImageUrl(e.target.value)}
            />
            <button onClick={addImage}>Adicionar Imagem</button>
          </div>
        )}

        {/* PARTICIPANTES */}
        <div className="participants-list">
          {projectData.participants.map((p, idx) => (
            <div key={idx} className="participant-item">
              <a href={p.profileUrl} target="_blank" rel="noopener noreferrer"><FaUser /></a>
              <p>{p.name}</p>
              {isEditMode && <button onClick={() => removeItem("participant", idx)}>×</button>}
            </div>
          ))}
        </div>

        {isEditMode && (
          <div>
            <input
              type="text"
              placeholder="Nome do participante"
              value={newParticipantName}
              onChange={(e) => setNewParticipantName(e.target.value)}
            />
            <input
              type="text"
              placeholder="URL do participante"
              value={newParticipantUrl}
              onChange={(e) => setNewParticipantUrl(e.target.value)}
            />
            <button onClick={addParticipant}>Adicionar Participante</button>
          </div>
        )}

        {/* LINKS */}
        <div className="social-links">
          {projectData.links.map((url, idx) => (
            <div key={idx} className="social-link">
              <a href={url} target="_blank" rel="noopener noreferrer">{getIconForUrl(url)}</a>
              {isEditMode && <button onClick={() => removeItem("link", idx)}>×</button>}
            </div>
          ))}
        </div>

        {isEditMode && (
          <div>
            <input
              type="text"
              placeholder="Nova URL"
              value={newLinkUrl}
              onChange={(e) => setNewLinkUrl(e.target.value)}
            />
            <button onClick={addLink}>Adicionar Link</button>
          </div>
        )}

        <button onClick={() => setEditMode(!isEditMode)}>
          {isEditMode ? "Salvar" : "Editar"}
        </button>
      </section>

      {/* --- MODAL PRIVACIDADE --- */}
      {isModalOpen && (
        <div className="modal" onClick={() => setModalOpen(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setModalOpen(false)}>Fechar</button>
            <p>Políticas de Privacidade...</p>
          </div>
        </div>
      )}
      <button onClick={() => setModalOpen(true)}>Abrir Modal</button>
    </div>
  );
};

export default Portfolio;
