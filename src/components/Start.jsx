import React from 'react'
import fotoPersonal from '../assets/img/fotopersonal.jpg'
import './Start.css'

function Start() {

  var goTo = (url) => {
    window.open(url, "_blank");
  }

  return (
    <section id="start" className="start">
      <div className="start-photo">
        <img src={fotoPersonal} alt="Foto de Asier" />
      </div>
      <h2 className="start-title">Hola, soy Asier Rodríguez Lamas</h2>
      <h3 className="start-subtitle">Desarrollador de Software junior</h3>
      <h3 className="start-subtitle">Correo electrónico: asierlamas05@gmail.com</h3>
      <div className="start-buttons">
        <a
          href="https://www.linkedin.com/in/asierrodr%C3%ADguezlamas/" target="_blank"
          rel="noopener noreferrer" className="btn-aboutme btn-linkedin">
          LinkedIn
        </a>
        <a
          href="https://github.com/Asierrl1110" target="_blank" 
          rel="noopener noreferrer" className="btn-aboutme btn-github">
          GitHub
        </a>
        <a href="/CV_Asier.pdf" download className="btn-aboutme btn-cv">Descargar CV</a>
      </div>
    </section>
  )
}

export default Start