import React, { useCallback } from 'react'
import useProducts from '../hooks/useProducts'
import RatingStars from './RatingStars'

const PRODUCT_IMAGES = {
	Laptop: 'https://m.media-amazon.com/images/I/71QIdMA8qqL.jpg',
	Mouse: 'https://m.media-amazon.com/images/I/61hzuoXwjqL.jpg',
	Keyboard:
		'https://resource.logitech.com/w_416,h_312,ar_4:3,c_pad,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/gaming/en/products/pro-x60-wireless-keyboard/layouts/pro-x-60-top-hero-gallery-black-deu.png',
	Headphones: 'https://m.media-amazon.com/images/I/610ub5kytVL._AC_UF894,1000_QL80_.jpg',
}

function ProductCard({ product }) {
	const { dispatch } = useProducts()

	const imageUrl = PRODUCT_IMAGES[product.name] || `https://picsum.photos/seed/${product.id}/320/180`

	const handleToggleFavorite = useCallback(() => {
		dispatch({
			type: 'TOGGLE_FAVORITE',
			payload: { id: product.id },
		})
	}, [dispatch, product.id])

	const handleRateProduct = useCallback((rating) => {
		dispatch({
			type: 'RATE_PRODUCT',
			payload: { id: product.id, rating },
		})
	}, [dispatch, product.id])
       
	return (
		<article className='product-card'>
			<div className='product-image-box'>
				<img src={imageUrl} alt={product.name} className='product-image' />
			</div>
			<h3>{product.name}</h3>
			<p>Rating: {product.rating}</p>
			<button onClick={handleToggleFavorite}>
				{product.isFavorite ? 'Quitar de favoritos' : 'Añadir a favoritos'}
			</button>
			<RatingStars rating={product.rating} onRate={handleRateProduct} />
		</article>
        
	)
}

export default React.memo(ProductCard)
