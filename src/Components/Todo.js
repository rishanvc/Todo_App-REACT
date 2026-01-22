import React, { useEffect, useRef, useState } from "react";
import "./Todo.css";
import { MdDelete } from "react-icons/md";
import { FaEdit } from "react-icons/fa";
import { MdDone } from "react-icons/md";

const Todo = () => {
  const [todo, setTodo] = useState("");
  const [todos, setTodos] = useState([]);
  const [editId,setEditId]=useState(0);

  const inputRef = useRef("");

 const addTodo = () => {
  if (todo.trim() !== '') {
    // If not editing → add new todo
    if (!editId) {
      setTodos([...todos, { list: todo.trim(), id: Date.now(), status: false }]);
      setTodo('');
    } else {
      // If editing → update todo
      const editTodo = todos.find((t) => t.id === editId);
      const updatedTodos = todos.map((to) =>
        to.id === editTodo.id ? { ...to, list: todo.trim() } : to
      );
      setTodos(updatedTodos);
      setEditId(0);
      setTodo('');
    }
  } else {
    alert("Please enter a valid todo!");
  }
};


  const handleSubmit = (e) => {
    e.preventDefault();
  };

 const onDelete = (id) => {
  const confirmDelete = window.confirm("Are you sure you want to delete this todo?");
  if (confirmDelete) {
    setTodos(todos.filter((to) => to.id !== id));
  }
};



  const onComplete=(id)=>{
    let complete=todos.map((list)=>{
      if(list.id ===id){
        return {...list,status: !list.status};
      }
      return list;
    });
    setTodos(complete);
  }

  const onEdit=(id)=>{
    const editTodo=todos.find((to)=>to.id===id)
    setTodo(editTodo.list)
    setEditId(editTodo.id)

  }

  useEffect(() => {
    inputRef.current.focus();
  });


  return (
    <div className="container">
      <h2>TODO APP</h2>
      <form className="form-group" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="enter your todo here"
          ref={inputRef}
          className="form-control"
          value={todo}
          onChange={(event) => setTodo(event.target.value)}
        />
        <button onClick={addTodo}>{editId ? 'EDIT':'ADD'}</button>
      </form>
      <div className="list">
        <ul>
          {todos.map((to) => (
            <li className="list-items">
              <div className="list-item-list" id={to.status ?'list-item':''} >{to.list}</div>
              <span>
                <MdDone
                  className="list-item-icons"
                  id="complete"
                  title="Complete"
                  onClick={()=>onComplete(to.id)}
                />
                <FaEdit className="list-item-icons" 
                id="edit" 
                title="Edit"
                onClick={()=>onEdit(to.id)} 
                />
                <MdDelete
                  className="list-item-icons"
                  id="delete"
                  title="Delete"
                  onClick={()=>onDelete(to.id)}
                />
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Todo;
