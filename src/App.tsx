import {
    useRoutes
} from "react-router"

import General from "#general/General"

import About from "#about/About"

import NotFound from "#error/NotFound"

import Acount from "#acount/Acount"

import "./App.css"


function App() {
    return useRoutes([
        { path: '/', element: <General/> },
        { path: '/about', element: <About/> },
        { path: '/acount', element: <Acount/> },
        { path: '*', element: <NotFound/> }
    ])
}

export default App
