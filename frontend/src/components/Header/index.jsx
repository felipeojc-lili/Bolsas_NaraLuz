import { useState } from 'react'
import './style.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBagShopping, faBars, faCircleInfo, faClipboard, faClipboardList, faComment, faComments, faHouse, faUser, faUserAlt, faXmark } from '@fortawesome/free-solid-svg-icons'
import { Link, NavLink } from 'react-router-dom'
import { faTelegram, faWhatsapp } from '@fortawesome/free-brands-svg-icons'
export default function Header(){
    const [menu, setMenu] = useState (false)


    return(
        <>
        <header className='cabecalho'>
            <div className='paragrafo-superior'>
            <p>BOLSAS SOB ENCOMENDA</p>
            <span>•</span>
            <p>ATENDIMENTO PELO WHATSAPP</p>
            </div>
        
            <div className='cabecalho-principal'>

                <button onClick={() => setMenu(true)} type='button' aria-label='Botão menu lateral.' className='btn-menu-lateral' >
                    <FontAwesomeIcon icon={faBars}/>
                </button>
                <Link to={'/'} className='marca'>
                <span className='nome-marca-nara'>Nara</span>
                <span className='nome-marca-luz'>Luz</span>
                <small className='marca-subtitulo'>BOLSAS SOBRE ENCOMENDA</small>
                </Link>

                <div className='acoes-header'>
                    
                <Link to={'/login'} className='user-login'>
                <FontAwesomeIcon icon={faUser}/>
                Entrar</Link>

                <Link to={'/perfil'} className='minha-conta'>
                <FontAwesomeIcon icon={faUser}/>
                Minha conta</Link>

                <a href="https://wa.me/5571988656589" className='acao-whatsapp' target='_blank' rel='noreferrer'>
                <FontAwesomeIcon icon={faWhatsapp}/>
                Fale conosco
                </a>
                </div>
            </div>
            
            <nav className='navegacao-horizontal' aria-label='Navegação principal.'>
                <NavLink to={'/catalogo'} className='link-catalogo'><span>catálogo</span></NavLink>
                
                <NavLink to={'/como-encomendar'}>
                <span>Como encomendar</span>
                </NavLink>

                <NavLink to={'/sobre'}>
                <span>Sobre</span>
                </NavLink>
            </nav>
            {menu === true && (
                <button type='button'
                className='fundo-menu'
                onClick={() => setMenu(false)}
                aria-label='Fechar menu lateral.' />
            )}

            <aside className={
                menu === true ? "menu-lateral-aberto"
                : "menu-lateral-fechado"
            }>
            
            <div className='topo-menu-lateral'>

            <button type='button'
            className='btn-fechar-menu'
            onClick={()=> setMenu(false)}
            aria-label='Fechar menu lateral.'
            >
                <FontAwesomeIcon icon={faXmark}/>
            </button>
            </div>
        
            <nav className='links-menu-lateral' aria-label='Menu lateral'>
            <NavLink to={'/'} onClick={()=> setMenu(false)}>
            <FontAwesomeIcon icon={faHouse}/>
            <span>Início</span>
            </NavLink>

            <NavLink to={'/catalogo'} onClick={()=> setMenu(false)}>
            <FontAwesomeIcon icon={faBagShopping}/>
            <span>Catálogo</span>
            </NavLink>

            <NavLink to={'/como-encomendar'} onClick={()=>setMenu(false)}>
                <FontAwesomeIcon icon={faClipboardList}/>
                <span>Como encomendar</span>
            </NavLink>

            <NavLink to={'/sobre'} onClick={()=>setMenu(false)}>
                <FontAwesomeIcon icon={faCircleInfo}/>
                <span>Sobre</span>
            </NavLink>

            <a href="https://wa.me/5571988656589" target='_blank' rel='noreferrer'>
            <FontAwesomeIcon icon={faComments}/>
            <span>Falar no WhatfsApp</span>
            </a>
            </nav>

            </aside>
        </header>
        </>
    )
}