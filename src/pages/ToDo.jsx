import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addTodo, removeTodo } from "../counter/todoSlice";

const ToDo = () => {
    const [count, setCount] = useState<number>(0);
    const [text, setText] = useState("");
    const todos = useSelector((state) => state.todo.todos);
    const dispatch = useDispatch();
    return (
        <div>
            <input value={text} onChange={(e) => setText(e.target.value)} />
            <button onClick={() => dispatch(addTodo({text: text,info: 'additional info'}))}>Add</button>

            <ul>
                {todos.map((todo, i) => (
                    <li key={i}>
                        {todo}{" "}
                        <button onClick={() => dispatch(removeTodo(i))}>Remove</button>
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default ToDo
