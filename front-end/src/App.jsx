import { useState } from 'react'
import './App.css'
import SignUpPage from './pages/signUp/signUp'
import HomePage from './pages/homepage/home'
import LogInPage from './pages/logIn/logIn'
import { BrowserRouter, Routes, Route, Link} from 'react-router-dom'

function Home() {
  return (
    <div className="container">
      <HomePage />
    </div>
  )
}
function Signup() {
  return (
    <div className="container">
      <SignUpPage />
    </div>
  )
}
function Login() {
  return (
    <div className="container">
      <LogInPage />
    </div>
  )
}

function App() {
  // const [count, setCount] = useState(0)

  return (
    <BrowserRouter>
      <nav>
        <Link to='/'>Home</Link>|{" "}
        <Link to='/signup'>Signup</Link>|{" "}
        <Link to='/login'>Login</Link>
      </nav>

      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/signup' element={<Signup />} />
        <Route path='/login' element={<Login />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
