import styles from "../Styles/Footer.module.css"
import image1 from "../media/Footer/1.png"
import image2 from "../media/Footer/2.png"
import image3 from "../media/Footer/3.png"




function Footer() {
    return ( 
        <div className={styles.Container}>
          <div className={styles.Box1}>
            <h2>Social Media</h2>
            <p>Telegram</p>
            <p>Instagram</p>
            <p>Twitter</p>
          </div>
          <div className={styles.Box2}>
            <h2>Customer Service</h2>
            <p>support 24/7</p>
            <p>Live Chat</p>
            <p>Email & Phone</p>
          </div>
          <div className={styles.Box3}>
            <h2>trust and payment</h2>
            <div className={styles.ImageContainer}>
                <div>
                    <img className={styles.Image} src={image1} alt="" />
                </div>
                <div>
                    <img className={styles.Image} src={image2} alt="" />
                </div>
                <div>
                    <img className={styles.Image} src={image3} alt="" />
                </div>
            

            
            </div>
            
          </div>
          <div className={styles.Box4}>
            <h2>Copyright</h2>
            <p>© 2025 CodeIran Shop. All rights reserved.</p>
          </div>
        </div>
     );
}

export default Footer;