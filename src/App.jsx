import Router from "./Router"
import GlavPage from "./pages/GlavPage"
import ProNas from "./pages/ProNasPage/ProNas"
import NotFound from "./pages/NotFound"
import contats from "./pages/Contats"
import CabinetPage from "./pages/CabinetPage/RenderCabinetPage"
import Registration from "#auth/Registration"
import { RegistrationProvider } from "#auth/RegistrationToggle.jsx"

function App() {
    const routes = {
        "/": GlavPage,
        "/about": ProNas,
        "/contats": contats,
        "/Cabinet": CabinetPage,
        "*": NotFound,
    }

    return (
        <div className="wrapper">
            <RegistrationProvider>
                <Registration/>
                <Router routes={routes} />
            </RegistrationProvider>
        </div>
    )
}

export default App