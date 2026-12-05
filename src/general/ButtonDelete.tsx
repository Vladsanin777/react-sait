import {
    useState
} from "react"


async function deleteItem(id: string) {
    event.preventDefault()

    const res = await fetch(
        `http://127.0.0.1:3000/items/${id}`,
        {
            method: "DELETE"
        }
    )
}

function ButtonDelete(
    {
        id
    }: {
        id: string
    }) {
    return (
        <>
            <button
                type="submit"
                className="delete"
                onClick={() => deleteItem(id)}
            >
                <i className="bi bi-trash3"/>
            </button>
        </>
    )
}

export default ButtonDelete
