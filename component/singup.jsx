import Styles from "../css/singin.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUser, faLock ,faPaperPlane,faEnvelope,faPhone} from "@fortawesome/free-solid-svg-icons";

export default function Signup(){
    return(
         <div className={Styles.signup}>
      <h1>sign up</h1>
      <p className={Styles.p1}>
        welcome Please create an account
      </p>
      <div className={Styles.imgD}>
        <img src="../img/mwqa-tajmas-lltswq-almnzly--1786403497231.webp" alt=""/>
      </div>
        <form action="">
           <div className={Styles.iconinp}>
             <p><FontAwesomeIcon icon={faUser} /></p>
             <input placeholder="enter your  name" type="text" />
           </div>
           <div className={Styles.iconinp}>
             <p><FontAwesomeIcon icon={faEnvelope} /></p>
             <input placeholder="enter your Email" type="email" />
           </div>
           <div className={Styles.iconinp}>
             <p><FontAwesomeIcon icon={faPhone } /></p>
             <input placeholder="enter your phone" type="email" />
           </div>
           <div className={Styles.iconinp}>
               <p><FontAwesomeIcon icon={faLock} /></p>
             <input placeholder="enter your password" type="password" />
           </div>
           <button style={{marginTop:"20px"}} type="submit"><FontAwesomeIcon icon={faPaperPlane} /></button>
         </form>
    </div>  
     )
}