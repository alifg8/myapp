import { Routes , Route , Navigate } from 'react-router';
import './App.css';
import HomePage from './Pages/HomePage';
import Orders from './Pages/Orders';
import LogIn from './Pages/LogIn';
import { useEffect, useState } from 'react';
import Swal from 'sweetalert2';




function App() {

  function purchaseHandler(){
    if (count != 0){
      setCart([]);
      setCount(0);
      setAddedItems([]);
      localStorage.clear();
            Swal.fire({
            icon: "success",
            title: "Purchase succed!",
            showConfirmButton:false,
            timer:1500,
            timerProgressBar:true
        })
    }
    else {
            Swal.fire({
            icon: "error",
            title: "Oops",
            text: "You have nothing in your cart!",
            showConfirmButton:false,
            timer:1500,
            timerProgressBar:true
        })
    }

  }

  let [ addedItems , setAddedItems] = useState(() => {
    let sAddedItems = localStorage.getItem('addedItems');
    return sAddedItems ? JSON.parse(sAddedItems) : {} ;
  })


  let [cart , setCart] = useState( ()=> {
    let sCart = localStorage.getItem("cart");
    return sCart ? JSON.parse(sCart) : [];
  } )
  let [count , setCount] = useState(()=> {
    let sCount = localStorage.getItem("count");
    return sCount ? JSON.parse(sCount) : 0 ;
  })

  useEffect ( ()=> {
    localStorage.setItem("cart" , JSON.stringify(cart));
    localStorage.setItem("count" , JSON.stringify(count));
    localStorage.setItem("addedItems" , JSON.stringify(addedItems));
  } , [cart , count , addedItems])

  function addToCart (product) {
    setCart([...cart,product]);
    setCount(prev => prev+1);
    setAddedItems(prev => ({...prev , [product.id]: true}))
    
  }
  function removeFromCart (id) {
    
    let updatedCart = cart.filter(item => item.id !== id);
    
    setCart(updatedCart);
    setCount(prev => prev-1);
    setAddedItems(prev => {
      const updatedItems = {...prev};
      delete updatedItems[id];
      return updatedItems;
    })
  }

  return (
    <Routes>
      <Route path='Homepage' element={<HomePage addedItems={addedItems}  cart={cart} count={count} addToCart={addToCart} removeFromCart={removeFromCart}/>}/>
      <Route path='Orders' element={<Orders purchaseHandler={purchaseHandler} addedItems={addedItems}  count={count} cart={cart} removeFromCart={removeFromCart}/>}/>
      <Route index path='/' element={ <Navigate to="/LogIn"/> }/>
      <Route path="/LogIn" element={<LogIn />} />

    </Routes>
  );
}

export default App;
