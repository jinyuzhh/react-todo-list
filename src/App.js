import Head from './components/Head/Head'
import Item from './components/Item/Item'
import todoContext from './context'
import useTodos from './useTodos'

const App = ()=>{
    const {todos,addTodo,deleteTodo,changeCheck} = useTodos()

    return (
        <todoContext.Provider value={{addTodo,deleteTodo,changeCheck,todos}}>
            <Head></Head>
            <ul>
            {
                todos.map((todoObj)=>{
                    return <Item key={todoObj.id} todoObj={todoObj}></Item>
                })
            }
            </ul>
        </todoContext.Provider>
    )
}

export default App
