import { Link } from "react-router-dom";
import Styles from "../css/header.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHouse , faCircleUser ,faCartShopping} from "@fortawesome/free-solid-svg-icons";
export default function Header() {
  return (
    <header >
        <div className={Styles.divImg}>
          <img src="../img/WhatsApp Image 2026-10-02 at 6.18.5.jpeg" alt="" />
        </div>
        <div>
        <ul className={` ${Styles.ul}`}>
          <li>
            <Link to={"/"}><FontAwesomeIcon icon={faHouse} style={{color: "goldenrod",}} /></Link>
          </li>
          <li>
            <Link to={"/Cart"}><FontAwesomeIcon icon={faCartShopping} style={{color: "goldenrod",}} /></Link>
          </li>
          <li>
            <Link to={"/Forms"}><FontAwesomeIcon icon={faCircleUser } style={{color: "goldenrod",}} /></Link>
          </li>
        </ul>
        </div>
      
    </header>
  );
}
