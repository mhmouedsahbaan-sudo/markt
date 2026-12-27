import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import Styles from "../css/pordect.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCartShopping } from "@fortawesome/free-solid-svg-icons";
export default function Pordect({ UpdateCart, pordects }) {
  const { id } = useParams();
  const [pro, setpro] = useState(null);
  const [prodectsdate, setprodectsdate] = useState([]);
  useEffect(
    function () {
      let findpro = pordects.find(function (items) {
        return items.id === Number(id);
      });
      setpro(findpro);
    },
    [id, pordects],
  );
  useEffect(
    function () {
      let filterd = pordects.filter(function (items) {
        return items.id !== Number(id);
      });
      let sorting = [...filterd].sort(function () {
        return 0.5 - Math.random();
      });
      setprodectsdate(sorting.slice(0, 8).map((items) => items.id));
    },
    [id],
  );
  if (!pro) {
    return <h2>المنتج غير متوفر</h2>;
  }
  return (
    <>
      <div className="container  mt-2 mb-1">
        <div className={`${Styles.cd}`} key={pro.id}>
          <img src={pro.img} alt="" />
          <div className={Styles.divppro}>
            <p>{pro.category}</p>
            <p>{pro.name}</p>
            <p>السعر:{pro.price}</p>
            <p>المخزون:{pro.stock}</p>
            <div className="d-flex justify-content-center">
              <button
                className="btn btn-praimary"
                onClick={() => UpdateCart(pro)}
                disabled={pro.stock <= 0}
              >
                <FontAwesomeIcon icon={faCartShopping} style={{ color: "goldenrod" }}/>
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className={Styles.continer}>
        <div className={Styles.ro}>
          {prodectsdate.map(function (item) {
            let items = pordects.find((p) => p.id === item);
            if (!items) return null;
            return (
              <div className={Styles.crd} key={items.id}>
                <img src={items.img} alt="" />
                <p className="text-center">{items.name}</p>
                <div className={Styles.divp}>
                  <p>السعر:{items.price}</p>
                  <p>المخزون: {items.stock}</p>
                </div>
                <div className="d-flex justify-content-center">
                  <Link to={`/Pordect/${items.id}`}>المزيد من التفاصيل</Link>
                </div>
                <div className="d-flex justify-content-center">
                  <button
                    className="btn btn-praimary"
                    onClick={() => UpdateCart(items)}
                    disabled={items.stock <= 0}
                  >
                    <FontAwesomeIcon
                      icon={faCartShopping}
                      style={{ color: "goldenrod" }}
                    />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
