import { useState } from 'react'
import './style.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBars } from '@fortawesome/free-solid-svg-icons'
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

            </div>

        </header>
        </>
    )
}