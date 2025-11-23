import { useRef,useContext } from "react";
import { nanoid } from "nanoid";
import todoContext from "../../context"

const Head = ()=>{
    const inputElement = useRef()
    const todos = useContext(todoContext)
    const {addTodo} = todos

    const handleAdd =()=>{
        const newTodo = {
                    id:nanoid(),
                    text:inputElement.current.value,
                    completed:false
                }
        addTodo(newTodo)
        inputElement.current.value = ''
    }


    return (
        <div>
            <input ref={inputElement} type="text" placeholder="请输入待办事务"/>
            <button onClick={handleAdd}>添加</button>
        </div>
    )
}

export default Head