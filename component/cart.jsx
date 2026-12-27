import Syles from "../css/cart.module.css"
export default function Cart({ Addcart }) {
  return (
    <div className="container d-flex justify-content-center mt-1">
      <table>
        <thead>
          <tr>
            <td>المنتج</td>
            <td>الفئة</td>
            <td>السعر</td>
            <td>الكمية</td>
            <td>صورة المنتج</td>
            <td>الأجمالي</td>
          </tr>
        </thead>
        <tbody>
          {Addcart.map(function (items) {
            return(
            <tr key={items.id}>
            <td>{items.name}</td>
            <td>{items.category}</td>
            <td>{"$"+items.price}</td>
            <td>{items.count}</td>
            <td><img src={items.img} alt="" /></td>
            <td>{"$"+items.price*items.count}</td>
            </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  );
}
