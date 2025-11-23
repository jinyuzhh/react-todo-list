import { useState,useEffect } from "react"
export default function useTodos(){
    const initTodos = [
        {id:1,text:'起床',completed:true},
        {id:2,text:'去学校',completed:false},
        {id:3,text:'学习React',completed:false}
    ]
    const [todos,setTodos] = useState(()=>{
        const saveTodos = localStorage.getItem('myTodos')

        if(saveTodos){
            const parsedTodos = JSON.parse(saveTodos)
            return parsedTodos
        }else{
            return initTodos
        }  
    })
    useEffect(()=>{
        localStorage.setItem('myTodos',JSON.stringify(todos))
    },[todos])

    const addTodo = (newTodoObj)=>{
        setTodos((preState)=>{
            return [...preState,newTodoObj]
        })
    }

    const deleteTodo = (id)=>{
        setTodos((preState)=>{
            return preState.filter((todoObj)=>{
                return todoObj.id !== id
            })
        })
    }

    const changeCheck = (id,flag)=>{
        setTodos((preState)=>{
            return preState.map((todoObj)=>{
                if(todoObj.id === id){
                    return {...todoObj,completed:flag}   
                }
                return todoObj
            })
        })
    }
    return {
        todos,addTodo,deleteTodo,changeCheck
    }
}
