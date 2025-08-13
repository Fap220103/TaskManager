
import './App.css';
import Home from './pages/Home';
import About from './pages/About';
import Navbar from './components/Navbar';
import RegisterForm from './pages/Form';
import UserList from './pages/UserList';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { StateExample } from './pages/StateExample';
import { EffectExample } from './pages/EffectExample';
import { ContextExample } from './pages/ContextExample';
import LayoutEffect from './pages/LayoutEffect';
import SearchComparison from './pages/Transition';
import Antd from './pages/Antd';
import ToDo from './pages/ToDo';
import Practice1 from './pages/Practice1';
import SelectOption from './pages/SelectOption';
function App() {
  return (

    <div className="App">
      {/* <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/form" element={<RegisterForm />} />
          <Route path="/userlist" element={<UserList />} />
          <Route path="/state" element={<StateExample />} />
        </Routes>
      </Router> */}
      
      {/* <StateExample /> */}
      {/* <EffectExample></EffectExample> */}
      {/* <ContextExample></ContextExample> */}
      {/* <LayoutEffect></LayoutEffect> */}
      {/* <SearchComparison></SearchComparison> */}
      {/* <Antd></Antd> */}
      {/* <ToDo></ToDo> */}
      <Practice1></Practice1>
      {/* <SelectOption></SelectOption> */}
    </div>
  );
}

export default App;
