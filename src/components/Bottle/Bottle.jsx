import React from 'react';
import './bottle.css'
const Bottle = ({bottleData, handleAddToCart}) => {
    const { brand, color, stock } = bottleData;
    return (
        <div className='card'>
            <h3>Color: {color}</h3>
            <p>Brand: {brand}</p>
            <p>Stock: {stock}</p>
            <button onClick={() => handleAddToCart(bottleData)}>Buy Now</button>
            {/* Arrow function disi otherwise auto page load holei function auto call hoye jay ami sheta chacchi nah, borong When I will click it, it will execute */}
            {/* so bracket a bottleData disi > kon object er btn click hocche eta nahole bujha jabe nah */}
        </div>
    );
};

export default Bottle;