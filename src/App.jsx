
import './App.css'

import { AllRoutes } from './routes/AllRoutes';
import { Header, Footer } from './components';




function App() {
 
  return (
    <div className='App dark:bg-gray-900 bg-white'>
      <Header/>
    <AllRoutes/>
    <Footer/>
</div>

  )
}

export default App
