import { Link } from 'react-router-dom'

function Home() {
	return (
		<section className='home-section'>
			<div className='home-hero'>
				<p className='home-badge'>React Avanzado</p>
				<h1>Gestiona tus productos de forma visual y rápida</h1>
				<p className='home-description'>
					Valora con estrellas, marca favoritos y añade nuevos productos desde el formulario.
				</p>
				<div className='home-actions'>
					<Link to='/products' className='home-link primary'>
						Ver productos
					</Link>
					<Link to='/form' className='home-link'>
						Añadir producto
					</Link>
				</div>
			</div>

			<div className='home-features'>
				<article className='home-feature'>
					<h2>Rating</h2>
					<p>Puntúa del 1 al 5 cada producto con un solo click.</p>
				</article>
				<article className='home-feature'>
					<h2>Favoritos</h2>
					<p>Guarda productos en favoritos y revísalos en su página.</p>
				</article>
				<article className='home-feature'>
					<h2>Formulario</h2>
					<p>Crea productos nuevos con un formulario nativo en React.</p>
				</article>
			</div>
		</section>
	)
}

export default Home
