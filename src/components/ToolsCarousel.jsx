import React, { useState, useMemo } from 'react';
import './ToolsCarousel.css';

const allTools = [
  // --- CORE & WEB ---
  { 
    id: 1, 
    name: 'JavaScript', 
    category: 'frontend',
    categoryName: 'Frontend',
    level: 'ES6+',
    description: 'Lógica del navegador y del servidor.', 
    image: `${import.meta.env.BASE_URL}Herramientas/javascript.png`
  },
  { 
    id: 2, 
    name: 'React', 
    category: 'frontend',
    categoryName: 'Frontend',
    level: 'SPA / Hooks',
    description: 'Interfaces web con componentes y hooks.', 
    image: `${import.meta.env.BASE_URL}Herramientas/react.png`
  },
  { 
    id: 3, 
    name: 'HTML5', 
    category: 'frontend',
    categoryName: 'Frontend',
    level: 'Semántico',
    description: 'Maquetado de páginas.', 
    image: `${import.meta.env.BASE_URL}Herramientas/html.png`
  },
  { 
    id: 4, 
    name: 'CSS3', 
    category: 'frontend',
    categoryName: 'Frontend',
    level: 'Flexbox y Grid',
    description: 'Estilos y diseño responsive, como esta página.', 
    image: `${import.meta.env.BASE_URL}Herramientas/css.png`
  },

  // --- BACKEND & DATA ---
  { 
    id: 5, 
    name: 'Java', 
    category: 'backend',
    categoryName: 'Backend & Datos',
    level: 'POO',
    description: 'Programación orientada a objetos.', 
    image: `${import.meta.env.BASE_URL}Herramientas/java.png`
  },
  { 
    id: 6, 
    name: 'SQL', 
    category: 'backend',
    categoryName: 'Backend & Datos',
    level: 'Bases Relacionales',
    description: 'Modelado de tablas y consultas.', 
    image: `${import.meta.env.BASE_URL}Herramientas/SQL.png`
  },
  { 
    id: 7, 
    name: 'MongoDB', 
    category: 'backend',
    categoryName: 'Backend & Datos',
    level: 'NoSQL Documental',
    description: 'Base de documentos para prototipos.', 
    image: `${import.meta.env.BASE_URL}Herramientas/mongodb.png`
  },
  { 
    id: 8, 
    name: 'Redis', 
    category: 'backend',
    categoryName: 'Backend & Datos',
    level: 'Caché en Memoria',
    description: 'Clave-valor en memoria para caché y sesiones.', 
    image: `${import.meta.env.BASE_URL}Herramientas/Redis.png`
  },
  { 
    id: 9, 
    name: 'Cassandra', 
    category: 'backend',
    categoryName: 'Backend & Datos',
    level: 'Datos Distribuidos',
    description: 'Base de datos distribuida.', 
    image: `${import.meta.env.BASE_URL}Herramientas/Cassandra.png`
  },
  { 
    id: 10, 
    name: 'Neo4j', 
    category: 'backend',
    categoryName: 'Backend & Datos',
    level: 'Grafos',
    description: 'Base de datos de grafos.', 
    image: `${import.meta.env.BASE_URL}Herramientas/Neo4j.png`
  },

  { 
    id: 16, 
    name: 'Go', 
    category: 'backend',
    categoryName: 'Backend & Datos',
    level: 'Backend',
    description: 'El backend de Shiv.', 
    image: `${import.meta.env.BASE_URL}Herramientas/go.svg`
  },

  { 
    id: 19, 
    name: 'Python', 
    category: 'backend',
    categoryName: 'Backend & Datos',
    level: 'Scripts',
    description: 'Scripts y automatización de tareas.', 
    image: `${import.meta.env.BASE_URL}Herramientas/python.svg`
  },
  { 
    id: 20, 
    name: 'JSON', 
    category: 'backend',
    categoryName: 'Backend & Datos',
    level: 'Datos',
    description: 'Para APIs y archivos de configuración.', 
    image: `${import.meta.env.BASE_URL}Herramientas/json.svg`
  },

  // --- MOBILE ---
  { 
    id: 11, 
    name: 'Android Studio', 
    category: 'mobile',
    categoryName: 'Mobile',
    level: 'Android',
    description: 'Emuladores y pruebas en dispositivos.', 
    image: `${import.meta.env.BASE_URL}Herramientas/Android.png`
  },
  { 
    id: 12, 
    name: 'Expo & React Native', 
    category: 'mobile',
    categoryName: 'Mobile',
    level: 'Multiplataforma',
    description: 'Apps para Android e iOS, como RitmoFit.', 
    image: `${import.meta.env.BASE_URL}Herramientas/expo.png`
  },

  // --- CREATIVE & ENGINE ---
  { 
    id: 13, 
    name: 'Godot Engine', 
    category: 'creative',
    categoryName: 'Creative & 3D',
    level: 'Juegos',
    description: 'El motor de Midnight.', 
    image: `${import.meta.env.BASE_URL}Herramientas/godot.png`
  },
  { 
    id: 14, 
    name: 'Blender', 
    category: 'creative',
    categoryName: 'Creative & 3D',
    level: '3D',
    description: 'Modelado de objetos para mis juegos.', 
    image: `${import.meta.env.BASE_URL}Herramientas/blender.png`
  },
  { 
    id: 15, 
    name: 'Photoshop', 
    category: 'creative',
    categoryName: 'Creative & 3D',
    level: 'Edición',
    description: 'Edición de imágenes y bocetos.', 
    image: `${import.meta.env.BASE_URL}Herramientas/photoshop.png`
  },

  // --- IA ---
  { 
    id: 17, 
    name: 'Claude', 
    category: 'ai',
    categoryName: 'IA',
    level: 'LLM',
    description: 'Asistencia para programar e integración por API.', 
    image: `${import.meta.env.BASE_URL}Herramientas/claude.svg`
  },
  { 
    id: 18, 
    name: 'Gemini', 
    category: 'ai',
    categoryName: 'IA',
    level: 'LLM',
    description: 'Modelos de Google para texto e imágenes.', 
    image: `${import.meta.env.BASE_URL}Herramientas/googlegemini.svg`
  }
];

export const ToolsCarousel = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredTools = useMemo(() => {
    if (activeCategory === 'all') return allTools;
    return allTools.filter(t => t.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="herramientas" className="tools-section-paper">
      <div className="paper-card tools-card-paper">
        <div className="tools-header-paper">
          <div>
            <span className="section-eyebrow">Stack</span>
            <h2 className="tools-heading-paper">Tecnologías</h2>
            <p className="tools-subtitle-paper">
              Lo que uso para programar, guardar datos y hacer juegos.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="tools-filters-paper">
            {[
              { id: 'all', label: `Todas (${allTools.length})` },
              { id: 'frontend', label: 'Frontend' },
              { id: 'backend', label: 'Backend & Datos' },
              { id: 'mobile', label: 'Mobile' },
              { id: 'creative', label: 'Creative & 3D' },
              { id: 'ai', label: 'IA' }
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                className={`tool-pill-paper ${activeCategory === tab.id ? 'active' : ''}`}
                onClick={() => setActiveCategory(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Tools Grid */}
        <div className="tools-grid-paper">
          {filteredTools.map((tool) => (
            <div key={tool.id} className="tool-item-paper">
              <div className="tool-logo-box">
                <img 
                  src={tool.image} 
                  alt={tool.name} 
                  className="tool-icon-img"
                  loading="lazy"
                />
              </div>

              <div className="tool-info-paper">
                <div className="tool-name-row">
                  <h4 className="tool-name-paper">{tool.name}</h4>
                  <span className="tool-level-paper">{tool.level}</span>
                </div>
                <p className="tool-desc-paper">{tool.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ToolsCarousel;
