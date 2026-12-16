import React from 'react';
import './AboutMe.css';

export function AboutMe({ id }) {
  return (
    <section id={id} className="about-section-paper">
      <div className="paper-card about-card-paper">
        <div className="about-grid-paper">
          <div className="about-author-column">
            <div className="author-photo-frame">
              <img 
                src={`${import.meta.env.BASE_URL}profile.png`} 
                alt="Santino Joaquin Travasso Garnier" 
                className="author-photo"
                onError={(e) => {
                  e.target.style.display = 'none';
                }}
              />
            </div>

            <div className="author-status-paper">
              <span className="author-location-dot"></span>
              <span>Buenos Aires, Argentina</span>
            </div>

            <div className="author-meta-tags">
              <span className="author-meta-pill">Lic. en Gestión de TI</span>
              <span className="author-meta-pill">Desarrollador de Software</span>
              <span className="author-meta-pill">Godot & 3D</span>
            </div>
          </div>

          <div className="about-text-column">
            <span className="section-eyebrow">Sobre mí</span>
            <h2 className="about-heading-paper">Hola, soy Santino</h2>
            <p className="about-subtitle-paper">Licenciatura en Gestión de Tecnologías de la Información</p>

            <div className="about-narrative">
              <p>
                Empecé porque me fascinaba construir cosas desde cero con una computadora. Con la facultad entendí que <strong className="paper-emphasis">el código es una herramienta</strong>: lo que importa es el problema que resuelve.
              </p>
              <p>
                Estudiar <strong className="paper-emphasis">Gestión de TI</strong> me enseñó a entender qué necesita alguien antes de decidir cómo construirlo, y a no complicarlo de más.
              </p>
              <p>
                En mi tiempo libre me gusta el arte, los cómics y armar prototipos de juegos en <strong className="paper-emphasis">Godot Engine</strong> y modelado en Blender.
              </p>
            </div>

            
            <div className="about-pillars-row">
              <div className="paper-pillar">
                <h4>Gestión & Procesos</h4>
                <p>Relevar qué hace falta y si es viable antes de escribir código.</p>
              </div>

              <div className="paper-pillar">
                <h4>Desarrollo de Software</h4>
                <p>Apps web y móviles con React, Java y bases de datos SQL y NoSQL.</p>
              </div>

              <div className="paper-pillar">
                <h4>Juegos</h4>
                <p>Mecánicas, audio ambiental y sistemas en tiempo real en Godot.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}