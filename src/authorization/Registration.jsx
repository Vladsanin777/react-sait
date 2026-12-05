import {
    useRegistrarion, useRegistrationHide 
} from "./RegistrationToggle"
import "#auth/style.css"

function Registration() {
    const visible = useRegistrarion()
    const hide = useRegistrationHide()
    if (!visible) return(<></>)

    return (
        <form onBlur={hide} className="registration">
            <h2>
               РЕГИСТРАЦИЯ 
            </h2>
            <div>
                <label>
                    Имя
                </label>
                <input placeholder="Введите имя"/>
                <label>
                    Логин
                </label>
                <input placeholder="Введите Логин"/>
                <label>
                    Пароль
                </label>
                <input type="password" placeholder="Введите Пароль"/>
            </div>
            <button type="button" onClick={hide}>
                Отмена
            </button>  
            <button type="submit">
                Подтвердить
            </button>         
        </form>
    )
}

export default Registration