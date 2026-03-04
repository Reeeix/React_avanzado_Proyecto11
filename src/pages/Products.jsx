import ProductCard from '../components/ProductCard'
import useProducts from '../hooks/useProducts'

function Products() {
	const { state } = useProducts()

	return (
		<section className='products-section'>
			<div className='products-grid'>
				{state.products.map((product) => (
					<ProductCard key={product.id} product={product} />
				))}
			</div>
		</section>
	)
}

export default Products
