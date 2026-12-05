import { useRegistrationShow } from "#auth/RegistrationToggle"

export default function Header() {
    const show = useRegistrationShow()

    return (
        <>
            <header
                className="general"
            >
                <a
                    href="/"
                    className="general logo"
                >
                    <i className="bi bi-yin-yang general"/>
                    Furniture Store
                </a>

                <a
                    href="#about"
                    className="general about"
                >
                    <i className="bi bi-people general"/>
                    О наc
                </a>

                <button
                    type="button"
                    className="general acount"
                    onClick={show}
                >
                    <i className="bi bi-person general"/>
                    Авторизация
                </button>
            </header>
        </>
    )
}
