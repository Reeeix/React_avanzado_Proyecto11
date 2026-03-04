import { NavLink } from 'react-router-dom'

function Navbar() {
	return (
		<nav className='navbar'>
			<input id='menu-toggle' type='checkbox' className='navbar-toggle' />
			<label htmlFor='menu-toggle' className='navbar-menu-button'>
				Menú
			</label>

			<ul className='navbar-list'>
				<li>
					<NavLink to='/' end className={({ isActive }) => (isActive ? 'active' : '')}>
						Home
					</NavLink>
				</li>
				<li>
					<NavLink to='/products' className={({ isActive }) => (isActive ? 'active' : '')}>
						Products
					</NavLink>
				</li>
				<li>
					<NavLink to='/favorites' className={({ isActive }) => (isActive ? 'active' : '')}>
						Favorites
					</NavLink>
				</li>
				<li>
					<NavLink to='/form' className={({ isActive }) => (isActive ? 'active' : '')}>
						Form
					</NavLink>
				</li>
			</ul>
		</nav>
	)
}

export default Navbar
