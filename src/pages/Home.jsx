import { useState } from "react";


function Home(){
  const [todos, setTodos] = useState('initial todo');
  const [listTodos, setListTodos] = useState([
    { id: 1, title: 'Learn React' },
    { id: 2, title: 'Learn Redux' },
    { id: 3, title: 'Learn React Router' },
    { id: 4, title: 'Learn React Hooks' },
    { id: 5, title: 'Learn React Context' }
  ]);
  const handleAddTodo = () => {
    console.log('Add todo clicked');
    var newToDo = [...listTodos, { id: listTodos.length + 1, title: todos }];
    setListTodos(newToDo);
  }
  const handleOnChangeInput = (event) => {
    console.log('event: ', event.target.value);
    setTodos(event.target.value);
  }
  const handleDeleteItem = (todoId) => {
    var newToDo = listTodos.filter(item => item.id !== todoId);
    setListTodos(newToDo);
  }
    return <div>this is text render from home page
        <header className="App-header">
     
        <p>
          Edit <code>src/App.js</code> and save to <span className='subTitle'>{todos}</span>.
        </p>
        <div>
          {listTodos.map((item, index) => {
            return (
              <div key={item.id}>
                {index + 1} - {item.title}
                <button onClick={() => handleDeleteItem(item.id)}>Delete</button>
              </div>
            )
          })}
        </div>
        <input type="text" placeholder="Type something here..." onChange={(event) => handleOnChangeInput(event)} />
        <button onClick={() => handleAddTodo()}>Add todo</button>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
        <h1>Hello world</h1>
      </header>

    </div>
}

export default Home;