import ProductCard from '../components/ProductCard'
import useProducts from '../hooks/useProducts'

function Favorites() {
	const { state } = useProducts()
	const favoriteProducts = state.products.filter((product) => product.isFavorite)

	return (
		<section className='products-section'>
			<div className='products-grid'>
				{favoriteProducts.map((product) => (
					<ProductCard key={product.id} product={product} />
				))}
			</div>
		</section>
	)
}

export default Favorites
