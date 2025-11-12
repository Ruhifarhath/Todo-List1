
import type {Todo} from "../types/todo"
import TodoItem from './TodoItem';
interface TodoListProps{
    todos:Todo[];
    toggleTodo:(id:string)=>void;
    deleteTodo:(id:string)=>void;
}
function TodoList({todos,toggleTodo,deleteTodo}:TodoListProps){
    if(todos.length===0){
        return <p className="empty-text">No tasks yet.</p>
    }

    return(
        <ul className='todo-list'>
            {todos.map((todo)=>(
                <TodoItem
                    key={todo.id}
                    todo={todo}
                    toggleTodo={toggleTodo}
                    deleteTodo={deleteTodo}
                />
            ))}
        </ul>
    )
}

export default TodoList