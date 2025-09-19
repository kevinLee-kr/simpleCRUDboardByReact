
import './App.css'
import Test from './views/Test'
import Hello from './views/Hello'
import { BrowserRouter, Link, Route, Router, Routes } from 'react-router-dom'

import ttest from './views/ttest'

function App() {

  return (

     // <Hello/>
    <BrowserRouter>
    {/* <Link to='/'>Hello</Link> /
    <Link to='/test'>Test</Link> */}
      <Routes>
          <Route Component={Hello} path='/' /> 
          <Route Component={Test} path='/test' />
          <Route Component={ttest} path='/ttest' />
          
          <Route Component={BoardTable} path='/BoardTable' />
          
      </Routes>
    </BrowserRouter>
  )
}

export default App
