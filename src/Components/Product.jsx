import styles from "../Styles/Products.module.css"
import { useEffect, useState } from "react";

function Product({product , addToCart , removeFromCart , addedItems}) {
    
    let Added = addedItems[product.id] || false;




   function clickHandler () {
        if (Added) {
            removeFromCart(product.id)
        } else {
            addToCart(product)
        }
    }



    return ( 
        <div className={styles.Container}>

            <div className={styles.textContainer}>
                <div>
                    <div className={styles.Title}>{product.title}</div>
                    <div className={styles.Caption}>{product.caption}</div>
                </div>

                <div className={styles.Details}>
                    <div className={styles.Price}>{product.price / 100}$</div>
                    <div className={styles.Rating}>⭐{product.rating}/5</div>
                </div>
                <div className={styles.buttonContainer}>
                    <button onClick={clickHandler} className={`${styles.Button} ${Added ? styles.Added : styles.notAdded}`} > {Added ? "Delete" : "Add" }</button>
                </div>
            </div>



            <div className={styles.imageContainer}>
                <a href={product.imageSource}>
                    <img className={styles.Images} src={product.imageSource} alt="this is a picture!"/>
                </a>
            </div>
        </div>
     );
}

export default Product;