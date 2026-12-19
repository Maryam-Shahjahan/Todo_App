import {useState, useEffect} from "react";
import {v4 as uuidv4} from 'uuid';


export default function Todo(){
  let[todos,setTodos] = useState(()=>{
    let savedTodos = localStorage.getItem("todos");

    
    return savedTodos
    ? JSON.parse(savedTodos)
    : [{task:"sample task", id:uuidv4(), isDone:false}];
  });

  let[newTodo, addNewTodo] = useState("");


  //saved todos in local storage
  useEffect(()=>{
    localStorage.setItem("todos", JSON.stringify(todos));
  },[todos]);

  let updateTask = (event)=>{
    addNewTodo(event.target.value);
  }
  let addNewTask = ()=>{
    setTodos((prevTodos)=>{
       return [...prevTodos, {task: newTodo, id:uuidv4(),isDone:false}];
    });
    addNewTodo("");
  }

  let deleteTodo = (id)=>{
    // console.log(id);
    setTodos(todos.filter((todo)=> todo.id != id));
  }

  let updateAllUpperCase = ()=>{
    setTodos(todos.map((todo)=>{
      return{
        ...todo,task: todo.task.toUpperCase(),
      }
    })
  );
  }

  //Updating one element in Array
  let markAsDone = (id)=>{
    setTodos(todos.map((todo)=>{
      if(todo.id === id){
         return{
        ...todo,
        isDone:true,
      }
      }else{
        return todo;
      }
    })
  );
       
  }

  return(
  <div className="container">
    <h3 style={{color:"white"}}>Todo App Through React</h3>
    <input type="text" placeholder="Enter task" value={newTodo}
    onChange={updateTask}/>
    <br></br><br></br>
    <button onClick={addNewTask}>Submit</button>
    <br></br><br></br>
    <ul>
      {
        todos.map((todo)=>{
          return <li key={todo.id}>
            <span style={todo.isDone ? {textDecorationLine:"line-through"} :{}}>{todo.task}</span>
            &nbsp;&nbsp;&nbsp;&nbsp;
            <button onClick={()=>deleteTodo(todo.id)}>Delete</button>
            <button onClick={()=>markAsDone(todo.id)}>markAsDone</button>
            </li>
        })
      }
    </ul>
    <button onClick={updateAllUpperCase}>UpperCase All</button>
    </div>

    )
}
