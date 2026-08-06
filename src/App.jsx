import Navbar from './components/Navbar'
import Home from './pages/Home'
import Listings from './pages/Listings'
import Contact from './pages/Contact'
import Footer from './components/Footer'
import Agents from './pages/Agents'
import Services from './pages/Services'
import './index.css'

function App () {
  return (

    <div>
      <Navbar/>
      <Home />
      <Services />
      <Listings />
      <Agents />
      <Contact/>
      <Footer />
    </div>
  )
}

export default App;