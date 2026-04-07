import React from 'react'
import './Home.css'

export const Nosotros = () => {
  return (
    <section className="nosotros" id="nosotros">
      <div className="nosotros-container">
        <div className="nosotros-image">
          <div className="image-placeholder">
            <span>🌿</span>
          </div>
        </div>
        
        <div className="nosotros-text">
          <span className="subtitle">CONÓCENOS</span>
          <h2>Impulsando un futuro <span className="green-highlight">sostenible</span></h2>
          <p>
            Somos un equipo apasionado por la tecnología y el medio ambiente. 
            Nuestra misión es facilitar herramientas digitales que ayuden a 
            optimizar recursos en cada proyecto.
          </p>
          <div className="stats">
            <div className="stat-item">
              <strong>10+</strong>
              <p>Años de experiencia</p>
            </div>
            <div className="stat-item">
              <strong>200+</strong>
              <p>Proyectos verdes</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}