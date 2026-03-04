import { createContext, useReducer } from 'react'

const initialState = {
	products: [
		{ id: 1, name: 'Laptop', rating: 0, isFavorite: false },
		{ id: 2, name: 'Mouse', rating: 0, isFavorite: false },
		{ id: 3, name: 'Keyboard', rating: 0, isFavorite: false },
		{ id: 4, name: 'Headphones', rating: 0, isFavorite: false },
	],
}

function productsReducer(state, action) {
	switch (action.type) {
		case 'TOGGLE_FAVORITE':
				return {
					...state,
					products: state.products.map((product) =>
						product.id === action.payload.id
							? { ...product, isFavorite: !product.isFavorite }
							: product,
					),
				}

		case 'RATE_PRODUCT':
			return {
				...state,
				products: state.products.map((product) =>
					product.id === action.payload.id
						? { ...product, rating: action.payload.rating }
						: product,
				),
			}

		case 'ADD_PRODUCT':
			return {
				...state,
				products: [...state.products, action.payload],
			}

		default:
			return state
	}
}

const ProductsContext = createContext()

function ProductsProvider({ children }) {
	const [state, dispatch] = useReducer(productsReducer, initialState)

	return (
		<ProductsContext.Provider value={{ state, dispatch }}>
			{children}
		</ProductsContext.Provider>
	)
}

export { ProductsContext, ProductsProvider }
