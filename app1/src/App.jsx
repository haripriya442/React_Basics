
import './App.css'
import Reg from './components/Reg'
import Datatable from './components/Datatable'
import DataCard from './components/DataCard'
import Navbar from './components/Navbar'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Login from './components/login'

function App() {


  return (
    <>
  <BrowserRouter>
  <Navbar/>
    <Routes>
      <Route path='/' element={<Login/>}/>
      <Route path='/r' element={<Reg/>}/>
      <Route path='/t' element={<Datatable/>}/>
      <Route path='/c' element={<DataCard/>}/>
    </Routes>
  
  </BrowserRouter>
    </>
  )
}

export default App
