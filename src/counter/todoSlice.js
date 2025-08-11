// todoSlice.js
import { createSlice } from "@reduxjs/toolkit";

const todoSlice = createSlice({
  name: "todo",
  initialState: { todos: [] },
  reducers: {
    addTodo: (state, action) => {
      state.todos.push(action.payload.text);
      console.log("Todo added:", action.payload.info ?? "No additional info");
    },
    removeTodo: (state, action) => {
      state.todos = state.todos.filter((_, i) => i !== action.payload);
    },
  },
});

export const { addTodo, removeTodo } = todoSlice.actions;
export default todoSlice.reducer;
