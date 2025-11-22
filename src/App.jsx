import './App.css'
import Signin from './Signin'
import { BrowserRouter, Routes,Route } from 'react-router-dom'
import Home from './Home'
import Signup from './Signup'
import View from './View'
import Write from './Write'

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/signin" element={<Signin/>}/>
        <Route path="/Signup" element={<Signup/>}/>
        <Route path="/write" element={<Write/>}/>
        <Route path="/post/:postId" element={<View/>}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App
