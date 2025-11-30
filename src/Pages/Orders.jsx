import Footer from "../Components/Footer";
import Header from "../Components/Header";
import styles from "../Styles/Orders.module.css"

function Orders({cart , removeFromCart , count , purchaseHandler}) {

    let totalPrice = cart.reduce((total , item) => total + item.price ,0);
  
    return (
        <div className={styles.Container}>
             <Header count={count}/>
                <div className={styles.Main}>
                  <div>
                    <h1 className={styles.mainTitle}>Your shopping cart</h1>
                  </div>
                  

        {cart.length === 0 ? (
          <h2 className={styles.emptyStyle}>cart is empty</h2>
        ) : (
          cart.map((item) => (
            <div className={styles.itemContainer} key={item.id}>
              <div className={styles.imageContainer}>
                <a href={item.imageSource}>
                  <img className={styles.Image} src={item.imageSource} alt="This is a picture!" />
                </a>

              </div>
              <div className={styles.textContainer}>
                <div className={styles.titleContainer}>
                  <h2>{item.title}</h2>
                  <h3 className={styles.priceStyle}>{item.price /100}$</h3>
                  
                </div>

                <div className={styles.buttonContainer}>
                  <button className={styles.deleteButton} onClick={() =>          removeFromCart(item.id)}>
                      <svg className={styles.deleteIcon} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M320 112C434.9 112 528 205.1 528 320C528 434.9 434.9 528 320 528C205.1 528 112 434.9 112 320C112 205.1 205.1 112 320 112zM320 576C461.4 576 576 461.4 576 320C576 178.6 461.4 64 320 64C178.6 64 64 178.6 64 320C64 461.4 178.6 576 320 576zM231 231C221.6 240.4 221.6 255.6 231 264.9L286 319.9L231 374.9C221.6 384.3 221.6 399.5 231 408.8C240.4 418.1 255.6 418.2 264.9 408.8L319.9 353.8L374.9 408.8C384.3 418.2 399.5 418.2 408.8 408.8C418.1 399.4 418.2 384.2 408.8 374.9L353.8 319.9L408.8 264.9C418.2 255.5 418.2 240.3 408.8 231C399.4 221.7 384.2 221.6 374.9 231L319.9 286L264.9 231C255.5 221.6 240.3 221.6 231 231z"/></svg>
                  </button>
                </div>


              </div>


              
            </div>
          ))
          
        )}
        <div className={styles.finalContainer}>
          <div className={styles.totalPriceStyle}>
            {totalPrice /100}$
          </div>
          <div>
            <button onClick={purchaseHandler} className={styles.purchaseButtonStyle}>
              Purchase
            </button>
          </div>
        </div>
                </div>
               
            
            
            <Footer></Footer>
        </div>
        
    );
}

export default Orders;