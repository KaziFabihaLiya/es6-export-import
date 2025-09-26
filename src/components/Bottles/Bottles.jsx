import React, { use, useEffect, useState } from 'react';
import Bottle from '../Bottle/bottle';
import './bottles.css'
import { addItemToCartLocalStorage, getCartFromLocalStorage } from '../../utilities/localStorage';
const Bottles = ({bottlesPromise}) => {

    //state declare
    const [cart, setCart] = useState([])

    //promise use kore data fetch 
    const bottleData = use(bottlesPromise)
    //useEffect
    useEffect(()=> {
        const storedCartIds = getCartFromLocalStorage()
        //console.log(storedCartIds)
        const storedCart = []
        for(const id of storedCartIds){
            console.log(id)
            const cartBottle = bottleData.find(bottle => bottle.id === id);
            if (cartBottle){
                storedCart.push(cartBottle);
            }
        }
        setCart(storedCart)
    }, [bottleData])
//  state activities
    const handleAddToCart = (bottleData) => {
        console.log('cart a added', bottleData)
        //cart a push kore add kora jay nah. We will create new ref array and copy the previous existed array.
        const newCart = [...cart, bottleData]
        setCart(newCart)

        addItemToCartLocalStorage(bottleData.id)
    }

    console.log(bottleData)
    return (
        <div>
            
            <h2>Bottles: {bottleData.length}</h2>
            <h3>Added to Cart: {cart.length}</h3>
            <div className='bottle-container'>
                { //Bottle Data Bottle a pass hocche
                    bottleData.map( bottleData => <Bottle 
                        key={bottleData.id} 
                        bottleData={bottleData}
                        handleAddToCart={handleAddToCart}
                        ></Bottle>) //handleAddToCart function ta basically bottle a pass hoye jacche
                }
            </div>
        </div>
    );
};

export default Bottles;