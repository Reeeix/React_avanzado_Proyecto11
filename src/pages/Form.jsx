import { useState } from 'react'
import useProducts from '../hooks/useProducts'

function Form() {
	const [name, setName] = useState('')
	const { dispatch } = useProducts()

	const handleSubmit = (event) => {
		event.preventDefault()

		const newProduct = {
			id: Date.now(),
			name,
			rating: 0,
			isFavorite: false,
		}

		dispatch({
			type: 'ADD_PRODUCT',
			payload: newProduct,
		})

		setName('')
	}

	return (
		<section>
			<h1>Form</h1>
			<form onSubmit={handleSubmit}>
				<label htmlFor='product-name'>Nombre del producto</label>
				<input
					id='product-name'
					type='text'
					value={name}
					onChange={(event) => setName(event.target.value)}
				/>
				<button type='submit'>Agregar producto</button>
			</form>
		</section>
	)
}

export default Form
