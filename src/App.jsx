
import Login from './compo/login'
import './App.css'
import Usercontpro from './context/Usercontpro'

function App() {


  return (
    <>
    <Usercontpro>
      <h2 className='text-3xl bg-yellow-700'>React context switch</h2>
      <Login/>
    </Usercontpro>
    </>
  )
}

export default App
