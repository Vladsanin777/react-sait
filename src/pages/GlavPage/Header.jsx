import { useRegistrationShow } from "#auth/RegistrationToggle.jsx"

export default function Header() {
    const show = useRegistrationShow()
    return (
        <header>
            <div>
                <span className='logo'>🛋Furniture Store</span>
                <ul className="nav">
                    <li>
                        <a href="/about" className="nav-click">
                            👥Про наc
                        </a>
                    </li>
                    <a href="/contats" className="nav-click">
                        📞Контакты
                    </a>
                    <li>
                        <a href="Cabinet" className="nav-click">
                            👤Кабинет
                        </a>
                    </li>
                    <li>
                        <a href="/" className="nav-click">
                            🌎Главная страница
                        </a>
                    </li>
                    <li>
                        <button onClick={show}> Авторизация </button>
                    </li>
                </ul>
            </div>
            <div className='Presentation'></div>
        </header>
    )
}