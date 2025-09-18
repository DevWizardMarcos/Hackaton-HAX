import React, { useState, useEffect } from "react";
import "../styles/profile.css"
import { FaUser, FaGithub, FaLinkedin, FaInstagram, FaBehance, FaTwitter, FaLink, FaEdit, FaTrash } from "react-icons/fa";

const skillToIconMap = {
  html: 'devicon-html5-plain', css: 'devicon-css3-plain', javascript: 'devicon-javascript-plain',
  react: 'devicon-react-original', nodejs: 'devicon-nodejs-plain', python: 'devicon-python-plain',
  java: 'devicon-java-plain', git: 'devicon-git-plain', github: 'devicon-github-original', 
  figma: 'devicon-figma-plain', docker: 'devicon-docker-plain', sql: 'devicon-mysql-plain', 
  mysql: 'devicon-mysql-plain', postgresql: 'devicon-postgresql-plain'
};
const defaultSkillIcon = 'fas fa-code';
const socialDomainToIconMap = {
  linkedin: <FaLinkedin />, instagram: <FaInstagram />, github: <FaGithub />,
  behance: <FaBehance />, twitter: <FaTwitter />, whatsapp: <FaLink />
};
const defaultSocialIcon = <FaLink />;

const Profile = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [privacyModalOpen, setPrivacyModalOpen] = useState(false);

  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [repoModalOpen, setRepoModalOpen] = useState(false);

  const [userData, setUserData] = useState({});
  const [repositories, setRepositories] = useState([]);

  const [avatarFile, setAvatarFile] = useState(null);
  const [repoImageFile, setRepoImageFile] = useState(null);

  const [editingRepo, setEditingRepo] = useState(null);

  // --- CARREGAR DADOS DO LOCALSTORAGE OU PADRÃO ---
  useEffect(() => {
    const savedProfile = localStorage.getItem("userProfile");
    if (savedProfile) setUserData(JSON.parse(savedProfile));
    else {
      // Usuário padrão
      setUserData({
        name: "Octocat",
        bio: "Usuário padrão do GitHub",
        skills: ["HTML5", "JavaScript", "Git", "GitHub"],
        socialLinks: [],
        avatar_url: "",
      });
    }

    const savedRepos = localStorage.getItem("userRepositories");
    if (savedRepos) setRepositories(JSON.parse(savedRepos));
    else setRepositories([]);
  }, []);

  // --- UTILS ---
  const toBase64 = file => new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = err => reject(err);
  });

  // --- FUNÇÕES MODAL PERFIL ---
  const openProfileModal = () => setProfileModalOpen(true);
  const closeProfileModal = () => setProfileModalOpen(false);

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    let avatarUrl = userData.avatar_url;
    if (avatarFile) avatarUrl = await toBase64(avatarFile);

    const formData = new FormData(e.target);
    const updatedData = {
      ...userData,
      avatar_url: avatarUrl,
      name: formData.get("name"),
      bio: formData.get("bio"),
      jobTitle: formData.get("job-title"),
      company: formData.get("company"),
      location: formData.get("location"),
      education: formData.get("education"),
      extensionCourse: formData.get("extension-course"),
      phone: formData.get("phone"),
      birthDate: formData.get("birth-date"),
      website: formData.get("website"),
      skills: formData.get("skills")?.split(",").map(s => s.trim()) || [],
      socialLinks: [
        formData.get("social1"), formData.get("social2"), formData.get("social3")
      ].filter(Boolean)
    };
    setUserData(updatedData);
    localStorage.setItem("userProfile", JSON.stringify(updatedData));
    closeProfileModal();
  };

  // --- FUNÇÕES MODAL REPOSITÓRIO ---
  const openRepoModal = (repo = null) => {
    setEditingRepo(repo);
    setRepoModalOpen(true);
  };
  const closeRepoModal = () => {
    setEditingRepo(null);
    setRepoModalOpen(false);
  };

  const handleRepoSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    let imageUrl = editingRepo?.image || "";
    if (repoImageFile) imageUrl = await toBase64(repoImageFile);

    const newRepo = {
      id: editingRepo?.id || `repo-${Date.now()}`,
      name: formData.get("repo-name"),
      description: formData.get("repo-description"),
      link: formData.get("repo-link"),
      image: imageUrl,
    };

    let updatedRepos;
    if (editingRepo) updatedRepos = repositories.map(r => r.id === editingRepo.id ? newRepo : r);
    else updatedRepos = [...repositories, newRepo];

    setRepositories(updatedRepos);
    localStorage.setItem("userRepositories", JSON.stringify(updatedRepos));
    closeRepoModal();
  };

  const deleteRepo = (id) => {
    if (!window.confirm("Tem certeza que deseja excluir este projeto?")) return;
    const filtered = repositories.filter(r => r.id !== id);
    setRepositories(filtered);
    localStorage.setItem("userRepositories", JSON.stringify(filtered));
  };

  // --- RENDER ---
  return (
    <div className="page-wrapper">
      {/* HEADER */}
      <header>
        <div className="logo">Logo</div>
        <nav className={menuOpen ? "active" : ""}>
          <a href="/">Home</a>
          <a href="/explorar">Explorar</a>
          <a href="/blog">Blog</a>
        </nav>
        <button onClick={() => setMenuOpen(!menuOpen)}>☰</button>
      </header>

      {/* MAIN */}
      <main className="main-container">
        {/* SIDEBAR PERFIL */}
        <aside className="profile-sidebar">
          {userData && (
            <>
              <img src={userData.avatar_url || ""} alt={userData.name} />
              <h2>{userData.name}</h2>
              <p>{userData.bio}</p>
              {userData.skills && (
                <div className="user-skills">
                  {userData.skills.map((skill, i) => {
                    const iconClass = skillToIconMap[skill.toLowerCase()] || defaultSkillIcon;
                    return <span key={i} className="skill-badge">{skill}</span>;
                  })}
                </div>
              )}
              {userData.socialLinks && (
                <div className="user-social-links">
                  {userData.socialLinks.map((link, i) => {
                    let icon = defaultSocialIcon;
                    for (const domain in socialDomainToIconMap) {
                      if (link.includes(domain)) { icon = socialDomainToIconMap[domain]; break; }
                    }
                    return <a key={i} href={link} target="_blank" rel="noopener noreferrer">{icon}</a>;
                  })}
                </div>
              )}
              <button onClick={openProfileModal}><FaEdit /> Editar Perfil</button>
            </>
          )}
        </aside>

        {/* CONTEÚDO PRINCIPAL */}
        <section className="main-content">
          <div className="repo-header-container">
            <h2>Projetos Destaques</h2>
            {repositories.length < 6 && <button onClick={() => openRepoModal()}>Adicionar Projeto</button>}
          </div>
          <div className="repo-list">
            {repositories.length === 0 && <p>Nenhum projeto adicionado.</p>}
            {repositories.map(repo => (
              <div key={repo.id} className="repo-card">
                <div className="repo-actions">
                  <button onClick={() => openRepoModal(repo)}><FaEdit /></button>
                  <button onClick={() => deleteRepo(repo.id)}><FaTrash /></button>
                </div>
                <a href={repo.link} target="_blank" rel="noopener noreferrer">
                  {repo.image && <img src={repo.image} alt={repo.name} />}
                </a>
                <h3>{repo.name}</h3>
                <p>{repo.description}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer>
        <p>© 2025 Infinity School</p>
        <button onClick={() => setPrivacyModalOpen(true)}>Privacidade</button>
      </footer>

      {/* MODAL PRIVACIDADE */}
      {privacyModalOpen && (
        <div className="modal" onClick={() => setPrivacyModalOpen(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>Política de Privacidade</h2>
            <p>Todo o conteúdo de privacidade...</p>
            <button onClick={() => setPrivacyModalOpen(false)}>Fechar</button>
          </div>
        </div>
      )}

      {/* MODAL PERFIL */}
      {profileModalOpen && (
        <div className="modal-overlay" onClick={closeProfileModal}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <h2>Editar Perfil</h2>
            <form onSubmit={handleProfileSubmit}>
              <input type="file" accept="image/*" onChange={e => setAvatarFile(e.target.files[0])} />
              <input type="text" name="name" placeholder="Nome" defaultValue={userData.name || ""} />
              <textarea name="bio" placeholder="Bio" defaultValue={userData.bio || ""} />
              <input type="text" name="skills" placeholder="Skills, separadas por vírgula" defaultValue={userData.skills?.join(", ") || ""} />
              <input type="url" name="social1" placeholder="Link social 1" defaultValue={userData.socialLinks?.[0] || ""} />
              <input type="url" name="social2" placeholder="Link social 2" defaultValue={userData.socialLinks?.[1] || ""} />
              <input type="url" name="social3" placeholder="Link social 3" defaultValue={userData.socialLinks?.[2] || ""} />
              <button type="submit">Salvar</button>
              <button type="button" onClick={closeProfileModal}>Cancelar</button>
            </form>
          </div>
        </div>
      )}

      {/* MODAL REPOSITÓRIO */}
      {repoModalOpen && (
        <div className="modal-overlay" onClick={closeRepoModal}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <h2>{editingRepo ? "Editar Projeto" : "Adicionar Projeto"}</h2>
            <form onSubmit={handleRepoSubmit}>
              <input type="text" name="repo-name" placeholder="Nome do projeto" defaultValue={editingRepo?.name || ""} required />
              <textarea name="repo-description" placeholder="Descrição" defaultValue={editingRepo?.description || ""} />
              <input type="file" accept="image/*" onChange={e => setRepoImageFile(e.target.files[0])} />
              <input type="url" name="repo-link" placeholder="Link do projeto" defaultValue={editingRepo?.link || ""} required />
              <button type="submit">Salvar</button>
              <button type="button" onClick={closeRepoModal}>Cancelar</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;
