import Footer from '../Components/Footer';
import Header from '../Components/Header';
import HomeMain from '../Components/HomeMain';
import styles from '../Styles/HomePage.module.css';
function HomePage({addToCart , removeFromCart , count , cart,addedItems}) {
    return ( 
    <div className={styles.Container}>
        <Header count={count}></Header>

        <main className={styles.Main}>
        <HomeMain addedItems={addedItems} cart={cart} addToCart={addToCart} removeFromCart={removeFromCart}/>
        </main>
        
        
        
        <Footer></Footer>
        
    </div>


     );
}

export default HomePage;