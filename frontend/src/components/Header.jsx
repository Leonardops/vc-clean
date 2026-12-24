import './Header.css'

function Header() {
    return (
        <header className='header'>
            <h1> VC CLEAN </h1>

            <nav>
                <a href="#inicio">Início</a>
                <a href="#servicos">Serviços</a>
                <a href="#resultados">Resultados</a>
                <a href="#contato">Contato</a>
            </nav>

            <button>Solicitar orçamento</button>
        </header>
    )
}

export default Header