import {
    StrictMode
} from "react"

import {
    createRoot
} from "react-dom/client"

import {
    BrowserRouter
} from "react-router"

import App from "./App"

import "bootstrap-icons/font/bootstrap-icons.css"

createRoot(document.body!).render(
    <>
        <BrowserRouter>
            <App />
        </BrowserRouter>
    </>
)
