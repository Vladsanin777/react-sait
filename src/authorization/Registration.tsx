import {
    useCallback
} from "react"

import {
    useRegistrarion,
    useRegistrationHide 
} from "#auth/RegistrationToggle"

import "#auth/style.css"


function Registration() {
    const visible = useRegistrarion()
    const hide = useRegistrationHide()
    const handleBlur = useCallback((event) => {
        if (!event.currentTarget.contains(
            event.relatedTarget)) {
            hide()
        }
    }, [hide])

    if (!visible) {
        return (
            <>

            </>
        )
    }

    return (
        <form
            className="registration"
        >
            <h1
                className="registration"
            >
               РЕГИСТРАЦИЯ 
            </h1>

            <main
                className="registration"
            >
                <input
                    className="registration"
                    placeholder="Введите имя"
                />

                <input
                    className="registration"
                    placeholder="Введите Логин"
                />

                <input
                    type="password"
                    className="registration"
                    placeholder="Введите Пароль"
                />
            </main>

            <footer
                className="registration"
            >
                <button
                    className="registration"
                    type="button"
                    onClick={hide}
                >
                    Отмена
                </button>  

                <button
                    className="registration"
                    type="submit"
                >
                    Подтвердить
                </button>         
            </footer>
        </form>
    )
}

export default Registration
