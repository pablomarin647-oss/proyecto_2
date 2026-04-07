import React from 'react'

export const Hero = () => {
  return (
    <header className="hero">
      <div className="hero-content">
        <h1>Tu mundo, ahora más <span className="green-highlight">Verde</span></h1>
        <p>Gestiona tus proyectos con la herramienta más fresca. Simple, rápido y sostenible.</p>
        <div className="hero-btns">
          <button className="btn-primary">Empezar ahora</button>
          <button className="btn-secondary">Saber más</button>
        </div>
      </div>
      <div className="hero-visual">
        <div className="floating-card">🌿 +500 Usuarios</div>
        <div className="green-blob"></div>
      </div>
    </header>
  )
}