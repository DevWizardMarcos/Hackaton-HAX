import React from "react";
import "../styles/home.css";

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <section className="hero">
        <div className="container hero-content">
          <h1>Jornada Criativa</h1>
          <p>Publique seus melhores projetos e seja visto pelas melhores empresas.</p>
          <a href="/cadastro">
            <button className="btn btn-secondary">Começar</button>
          </a>
        </div>
      </section>

      {/* Video Section */}
      <section className="video-section">
        <div className="container video-container">
          <img
            src="/images/tela inicial leve.gif"
            alt="Vídeo demonstrativo"
            className="video-placeholder"
          />
        </div>
      </section>

      {/* Tendências */}
      <section className="tendencias">
        <div className="container tendencias-container">
          <div className="tendencias-text">
            <h2>
              Tendências que inspiram
              <br />
              Insights que transformam
            </h2>
            <p>
              Conectamos as novidades mais quentes do mercado com o passo a passo
              que vai elevar o nível do seu portfólio. Menos ruído, mais resultado.
              Prepare-se para a transformação.
            </p>
            <a href="/explore">
              <button className="btn btn-secondary">Explore</button>
            </a>
          </div>
          <div className="tendencias-image">
            <img
              src="/images/mulher_robo.png"
              alt="Mulher com rosto metade humano, metade robô"
            />
          </div>
        </div>
      </section>

      {/* Feedbacks */}
      <section className="feedbacks">
        <h2>Feedbacks</h2>
        <div
          id="feedbackCarousel"
          className="carousel slide"
          data-bs-ride="carousel"
          data-bs-interval="3000"
        >
          <div className="carousel-inner">
            {/* Aqui você pode mapear seus feedbacks via array se quiser */}
            <div className="carousel-item active">
              <div className="d-flex justify-content-center">
                <div className="feedback-card mx-2">
                  <img src="/images/Brunaa.jpeg" alt="Foto de Bruna Santos" />
                  <h4>Bruna Santos - Designer</h4>
                  <p>
                    "A experiência que estou tendo na infinity está sendo incrível,
                    superou minha espectativas. Mostrar como é na realidade o mercado
                    de trabalho e ter projetos reais faz total diferença para o
                    crescimento profissional"
                  </p>
                  <div className="stars">★★★★★</div>
                </div>
                {/* Repetir outros cards */}
              </div>
            </div>
          </div>

          <button
            className="carousel-control-prev"
            type="button"
            data-bs-target="#feedbackCarousel"
            data-bs-slide="prev"
          >
            <span className="carousel-control-prev-icon" aria-hidden="true" />
            <span className="visually-hidden">Previous</span>
          </button>
          <button
            className="carousel-control-next"
            type="button"
            data-bs-target="#feedbackCarousel"
            data-bs-slide="next"
          >
            <span className="carousel-control-next-icon" aria-hidden="true" />
            <span className="visually-hidden">Next</span>
          </button>
        </div>
      </section>
    </main>
  );
}
