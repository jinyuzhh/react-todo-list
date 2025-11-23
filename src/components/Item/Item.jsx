import { useContext } from "react"
import todoContext from "../../context"
const Item =(props)=>{
    const {todoObj} = props
    const {deleteTodo,changeCheck} = useContext(todoContext)

    const handleDelete = ()=>{
        deleteTodo(todoObj.id)
    }
    const handleCheck = (e)=>{
        changeCheck(todoObj.id,e.target.checked)
    }


    return (
            <li>
                <span style={{textDecoration:todoObj.completed?'line-through':'none'}} >{todoObj.text}</span>
                <input type="checkbox" checked={todoObj.completed} onChange={handleCheck} />
                <button onClick={handleDelete}>删除</button>
            </li>

    )
}

export default Item