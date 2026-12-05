import { Component } from "react"
import Item from "#general/Item"


function Items({ items }) {
    return (
        <>
            <div className="items">
                {
                    items.map((el) => (
                        <Item
                            key={el.id}
                            item={el}
                        />
                    ))
                }
            </div>
        </>
    )
}

export default Items
