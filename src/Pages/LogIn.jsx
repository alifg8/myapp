import { useNavigate } from "react-router";
import styles from "../Styles/Login.module.css";
import { useState,useRef} from "react";
import Swal from 'sweetalert2';

function LogIn() {
    let u = useRef(0);
    let p = useRef(0);
    let [Uwarning , SetUwarning] = useState("");
    let [Pwarning , SetPwarning] = useState("");
    let [UserName , UserNameset] = useState("");
    let [PasswordCheck , PasswordCheckset] = useState("");
    const navigate = useNavigate();
    const Passwordref = useRef(null);
    const Usernameref = useRef(null);
    


    function UserNameChange (event) {
        UserNameset(
        event.target.value
        )

    }
    function PasswordChange (event){
        PasswordCheckset(
            event.target.value
        )

    }
    function LoginCheck(){
        if(UserName === "AliFooladgar" && PasswordCheck === "ali67890"){
            Swal.fire({
  position: "top-end",
  icon: "success",
  title: "Login succed!",
  showConfirmButton: false,
  timer: 1500,
  timerProgressBar:true
});
            navigate("/HomePage");
        }
        else{
        Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Wrong username or password!",
        confirmButtonColor:"red",
        showConfirmButton:false,
        timer:1500,
        timerProgressBar:true
    })
        }
        
        PasswordCheckset(PasswordCheck='');
        Usernameref.current.focus();

    }
    function UserHandler(event){
        if (event.key === "Enter"){
            Passwordref.current.focus();
        }
        if (event.key === "Backspace") {
            if (u.current != 0) u.current--;
                else SetUwarning("")
        } else if (event.key.length === 1) u.current++;


        if (u.current === 0) {
            SetUwarning("");
            return;
        }
        
        if (u.current < 6) SetUwarning("Must be at least 6 characters!");
            else SetUwarning("");
    }
    function PasswordHandler(event){
        if(event.key === "Enter") {
            LoginCheck();
        }
        if (event.key === "Backspace") {
            if (p.current != 0) p.current--;
        } else if (event.key.length === 1) p.current++;

        if (p.current === 0) {
            SetPwarning("");
            return;
        }
        
        if (p.current < 8) SetPwarning("Must be at least 8 characters!");
            else SetPwarning("");

        

    }






    return ( 
    <div className={styles.Container}>
        <div    className={styles.LoginBox}>
            <div>
                <input type="text" className={styles.Input1}  placeholder="User name" value={UserName} ref={Usernameref}  onChange={UserNameChange} onKeyDown={UserHandler}/>
                <p className={styles.Uwarning}>{Uwarning}</p>
            </div>
            <div>
                <input type="password" className={styles.Input2} placeholder="Password" value={PasswordCheck}
                onChange={PasswordChange} ref={Passwordref} onKeyDown={PasswordHandler}/>
                <p className={styles.Pwarning}>{Pwarning}</p>
            </div>
            <div>
                <button className={styles.Button} onClick={LoginCheck}>Log in</button>
            </div>
            
            


        </div>
    </div>
 );
}

export default LogIn;