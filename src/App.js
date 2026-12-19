import './App.css';
import Register from './Components/Register/Register';
import Login from './Components/Auth/Auth';
import Profile from './Components/Profile/Profile';

function App() {
  return (
    <div>
      <Login />
      <Register/>
      <Profile/>
    </div>
  );
}

export default App;
