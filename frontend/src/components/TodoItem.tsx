import type {Todo} from "../types/todo";

interface TodoItemProps{
    todo:Todo;
    toggleTodo:(id:string)=>void;
    deleteTodo:(id:string)=>void;

}

function TodoItem({todo,toggleTodo,deleteTodo}:TodoItemProps){
    return(
        <li className="todo-item">
            <span 
                className={`todo-text ${todo.isCompleted?"completed":""}`}
                onClick={()=>toggleTodo(todo.id)}
            >
                {todo.text}
            </span>
            <div className='todo-actions'>
               <button className='toggle-btn' onClick={()=>toggleTodo(todo.id)}>
                    {todo.isCompleted?"Undo":"Done"}    
               </button>
               <button className='delete-btn' onClick={()=>deleteTodo(todo.id)}>Delete</button>
            </div>
        </li>
    )
}

export default TodoItem