import { useState, useContext, createContext } from "react"

const RegistrationContext = createContext()
const RegistrationShowContext = createContext()
const RegistrationHideContext = createContext()

function useRegistrarion() {
    return useContext(RegistrationContext)
}

function useRegistrationShow() {
    return useContext(RegistrationShowContext)
}

function useRegistrationHide() {
    return useContext(RegistrationHideContext)
}

function RegistrationProvider({children}) { 
    const [visiable, setVisiable] = useState(false)
    const show = () => setVisiable(true)
    const hide = () => setVisiable(false)
    
    return (
        <RegistrationContext
            value={visiable}>
            <RegistrationShowContext
                value={show}>
                <RegistrationHideContext
                    value={hide}> 
                    {children}
                </RegistrationHideContext>
            </RegistrationShowContext>
        </RegistrationContext> 
    )
}

export default {
    RegistrationProvider, useRegistrarion,
    useRegistrationShow, useRegistrationHide
}

export {
    RegistrationProvider, useRegistrarion,
    useRegistrationShow, useRegistrationHide
}