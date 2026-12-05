import {
    useEffect,
    useState
} from "react"

import Header from "#general/Header"

import Footer from "#general/Footer"

import Items from "#general/Items"

import Sale from "#general/Sale"

import AddItem from "#general/AddItem"

import Registration from "#auth/Registration"

import {
    RegistrationProvider
} from "#auth/RegistrationToggle"


function General() {
    const [items, setItems] = useState([])

    useEffect(() => {
        fetch("http://127.0.0.1:3000/items")
            .then(res => res.json())
            .then(data => setItems(data))
            .catch(console.error)
    }, [])

    return (
        <>
            <img
                className="general"
                src="/bed.jpg"
                alt="Photo bed"
            />
            <RegistrationProvider>
                <Registration/>
                <Header/>
            </RegistrationProvider>
            <Sale/>
            <Items items={items}/>
            <Footer/>
        </>
    )
}

export default General
