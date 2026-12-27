import { Link } from "react-router-dom";
import Styles from "../css/section.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCartShopping} from "@fortawesome/free-solid-svg-icons";
export default function Section({ UpdateCart, pordects }) {
  console.log(pordects);
  
    return(
  <section>
    <div className= {Styles.continer}>
      <div className={Styles.ro}>
        {pordects&&pordects.map(function (items) {
            return(
          <div className={Styles.crd} key={items.id}>
            <img src={items.img} alt="" />
            <p className="text-center">{items.name}</p>
            <div className={Styles.divp}>
            <p>السعر:{items.price}</p>
            <p>المخزون:{items.stock}</p>
            </div>
            <div className="d-flex justify-content-center"><Link to={`/Pordect/${items.id}`}>  المزيد من التفاصيل</Link></div>
            <div className="d-flex justify-content-center"><button  onClick={()=>UpdateCart(items)} disabled={items.stock<=0}><FontAwesomeIcon icon={faCartShopping} style={{color: "goldenrod",}} /></button></div>
          </div>)
        })}
      </div>
      <div></div>
    </div>
  </section>)
}
