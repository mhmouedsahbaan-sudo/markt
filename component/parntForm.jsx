import { useState } from "react";
import Styles from "../css/forms.module.css";
import Singin from "./singin.jsx";
import Signup from "./singup.jsx";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUserPlus,faRightToBracket } from '@fortawesome/free-solid-svg-icons';
export default function Forms() {
  const [sign, setsign] = useState("sign in");
  return (
    <div className={Styles.parnt}>
      <div className={Styles.btn}>
        <button onClick={()=>setsign("sign in")}> <FontAwesomeIcon icon={faUserPlus} /></button>
        <button onClick={()=>setsign("sign up")}><FontAwesomeIcon icon={faRightToBracket} /></button>
      </div>
     {sign==="sign in" && <Singin />}
     {sign==="sign up" &&<Signup />}
    </div>
  );
}
