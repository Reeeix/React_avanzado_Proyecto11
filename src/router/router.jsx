import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from '../pages/Home'
import Products from '../pages/Products'
import Favorites from '../pages/Favorites'
import Form from '../pages/Form'
import Navbar from '../components/NavBar'

function Router() {
	return (
		<BrowserRouter>
			<Navbar />
			<Routes>
				<Route path='/' element={<Home />} />
				<Route path='/products' element={<Products />} />
				<Route path='/favorites' element={<Favorites />} />
				<Route path='/form' element={<Form />} />
			</Routes>
		</BrowserRouter>
	)
}

export default Router
