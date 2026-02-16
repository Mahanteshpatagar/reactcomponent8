import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Sidebar } from 'lucide-react'
import Header from './component/Header'
import Menu from './component/Menu'


function App() {
  const [count, setCount] = useState(0)

  return (
    
      <div className='main'>
        <Header/>
        <Menu/>
      </div>
      
    
  )
}

export default App
