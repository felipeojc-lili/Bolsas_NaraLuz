import {  NavLink } from 'react-router-dom'
import './style.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faInstagram, faWhatsapp } from '@fortawesome/free-brands-svg-icons'

export default function Footer(){

    const anoAtual = new Date().getFullYear()
    return(
        <footer className='rodape'>
        <div className='rodape-conteudo'>
            <section className='rodape-marca-descricao'>
            <h2>
                <span className='rodape-nome-nara'>Nara</span>
                <span className='rodape-nome-luz'> Luz</span>
            </h2>
            <small className='rodape-subtitulo-marca'>BOLSAS SOB ENCOMENDA</small>

            <p className='rodape-descricao'>Bolsas feitas sob encomenda, com cuidado em cada detalhe.</p>
            </section>

            <section className='rodape-navegacao'>
            <h3>Navegação</h3>
            <nav className='rodape-links-navegacao' aria-label='Navegação do rodapé'>
                <NavLink to={'/'}>Início</NavLink>
                <NavLink to={'/catalogo'}>Catálogo</NavLink>
                <NavLink to={'/como-encomendar'}>Como encomendar</NavLink>
                <NavLink to={'/sobre'}>Sobre</NavLink>
                <NavLink to={'/login'}>Entrar</NavLink>
            </nav>
            </section>

            <section className='rodape-atendimento'>
                <h3>Atendimento</h3>
                <p className='rodape-descricao-atendimento'>
                    Converse com a Nara para escolher modelo, material, tamanho e cor.
                </p>

                <a href="https://wa.me/5571988656589" target='_blank' rel='noreferrer' className='rodape-link-whatsapp'>
                <FontAwesomeIcon icon={faWhatsapp}/>
                <span>Falar no WhatsApp</span>
                </a>

                <a href="#" target='_blank' rel='noreferrer'className='rodape-link-instagram'>
                    <FontAwesomeIcon icon={faInstagram}/>
                    <span>Instagram</span>
                </a>
            </section>

            <section className='rodape-encomenda'>
            <h3>Encomenda</h3>
            <p>Modelos demonstrativos. Valores a partir de; confirme o valor final no WhatsApp.</p>
            </section>
        </div>

        <div className='rodape-final'>
            <p>&copy; {anoAtual} Nara Luz. Bolsas sob encomenda.</p>
            <p>Valores ilustrativos</p>
        </div>
        </footer>
    )
}