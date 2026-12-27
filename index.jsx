import { createRoot } from "react-dom/client";
import "./node_modules/bootstrap/dist/css/bootstrap.min.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import pordectDate from "./pordect.js";
import { useState } from "react";
import Forms from "./component/parntForm.jsx";
import Section from "./component/section.jsx";
import Header from "./component/header.jsx";
import Cart from "./component/cart.jsx";
import Pordect from "./component/pordect.jsx";
function App() {
  const [pordects, setpordect] = useState(pordectDate);
  const [Addcart, setAddcart] = useState([]);
  function UpdateCart(items) {
    setAddcart((old) => {
      const exists = old.find((e) => e.id == items.id);
      if (exists) {
        return old.map((el) =>
          el.id === items.id ? { ...el, count: el.count + 1 } : el,
        );
      } else {
        return [...old, { ...items, count: 1 }];
      }
    });
    setpordect((oldest) => {
      return oldest.map((el) => {
        if (el.id === items.id) {
          return { ...el, count: el.count + 1, stock: el.stock - 1 };
        } else {
          return el;
        }
      });
    });
  }

  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Section UpdateCart={UpdateCart} pordects={pordects} />}/>
        <Route path="/Cart" element={<Cart Addcart={Addcart} />} />
        <Route path="/Pordect/:id" element={<Pordect UpdateCart={UpdateCart} pordects={pordects} />} />
        <Route path="/Forms" element={<Forms  />} />
      </Routes>
    </BrowserRouter>
  );
}
let root = createRoot(document.getElementById("root"));
root.render(<App />);
