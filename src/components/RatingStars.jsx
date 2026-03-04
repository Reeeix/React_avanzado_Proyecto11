import React from 'react'

function RatingStars({ rating, onRate }) {
	return (
		<div className='rating-actions'>
			<button
				className={`rate-button rate-1 ${rating === 1 ? 'active' : ''}`}
				onClick={() => onRate(1)}
			>
				1
			</button>
			<button
				className={`rate-button rate-2 ${rating === 2 ? 'active' : ''}`}
				onClick={() => onRate(2)}
			>
				2
			</button>
			<button
				className={`rate-button rate-3 ${rating === 3 ? 'active' : ''}`}
				onClick={() => onRate(3)}
			>
				3
			</button>
			<button
				className={`rate-button rate-4 ${rating === 4 ? 'active' : ''}`}
				onClick={() => onRate(4)}
			>
				4
			</button>
			<button
				className={`rate-button rate-5 ${rating === 5 ? 'active' : ''}`}
				onClick={() => onRate(5)}
			>
				5
			</button>
		</div>
	)
}

export default React.memo(RatingStars)
