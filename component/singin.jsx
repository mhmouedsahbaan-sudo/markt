import Styles from "../css/singin.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import { faUser, faLock ,faPaperPlane } from "@fortawesome/free-solid-svg-icons";

export default function Singin() {
  return (
    <div className={Styles.signIn}>
      <h1>sign in</h1>
      <p className={Styles.p1}>
        welcome back to your account please sign in agin
      </p>
      <div className={Styles.imgD}>
        <img
          src="../img/mwqa-tajmas-lltswq-almnzly--1786403497231.webp"
          alt=""
        />
      </div>
      <form action="">
        <div className={Styles.iconinp}>
          <p><FontAwesomeIcon icon={faUser} /></p>
          <input placeholder="enter your Email or number" type="text" />
        </div>
        <div className={Styles.iconinp}>
            <p><FontAwesomeIcon icon={faLock} /></p>
          <input placeholder="enter your password" type="password" />
        </div>
        <button style={{marginTop:"20px"}} type="submit"><FontAwesomeIcon icon={faPaperPlane} /></button>
      </form>
    </div>
  );
}
