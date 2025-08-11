import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav>
      <Link to="/">Home</Link> | 
      <Link to="/about">About</Link> | 
      <Link to="/contact">Contact</Link>|
      <Link to="/form">Form</Link>|
      <Link to="/userlist">User List</Link>|
      <Link to="/state">State Example</Link>
    </nav>
  );
}
