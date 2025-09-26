const getCartFromLocalStorage = () => {
    const storedCartStorage = localStorage.getItem('cart')
    if(storedCartStorage){
        const storedCart = JSON.parse(storedCartStorage)
        return storedCart
    }
    return [];// Null jhamela kore, tai empty array declared
}
const saveCartToLocalStorage = cart => {
    const cartStringify = JSON.stringify(cart);
    localStorage.setItem('cart', cartStringify)
}
const addItemToCartLocalStorage = id => {
    const cart = getCartFromLocalStorage();
    cart.push(id);

    //save new cart to the local storage
    saveCartToLocalStorage(cart);
}

//Local Storage theke data niye ashbo
// save korbo, save korar agge add

export {getCartFromLocalStorage, addItemToCartLocalStorage}