import styles from "../Styles/HomeMain.module.css"
import Product from "./Product";
import productsList from "../data/products.json"

function HomeMain({addToCart , removeFromCart , cart , addedItems}) {




    return ( 
        <div className={styles.Container}>
            
                {productsList.map(product => (
                    <div className={styles.Product}>
                    <Product addedItems={addedItems} cart={cart} removeFromCart={removeFromCart} addToCart={addToCart} key={product.id} product={product}/>
                    </div>
                ))}

        </div>
     );
}

export default HomeMain;