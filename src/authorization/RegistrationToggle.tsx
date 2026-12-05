import {
    useMemo,
    useState,
    useContext,
    useCallback,
    createContext
} from "react"


const RegistrationContext = createContext(null)

function useRegistrarion() {
    return useContext(RegistrationContext).visiable
}

function useRegistrationShow() {
    return useContext(RegistrationContext).show
}

function useRegistrationHide() {
    return useContext(RegistrationContext).hide
}

function RegistrationProvider({children}) { 
    const [visiable, setVisiable] = useState(false)
    const show = useCallback(() => setVisiable(true), [])
    const hide = useCallback(() => setVisiable(false), [])

    const value = useMemo(() => ({
        visiable,
        show,
        hide
    }), [visiable, show, hide])
    
    return (
        <RegistrationContext.Provider
            value={ value }
        >
            {children}
        </RegistrationContext.Provider>
    )
}

export default {
    RegistrationProvider,
    useRegistrarion,
    useRegistrationShow,
    useRegistrationHide
}

export {
    RegistrationProvider,
    useRegistrarion,
    useRegistrationShow,
    useRegistrationHide
}
