import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
const pizzaData = [
  {
    name: "Focaccia",
    ingredients: "Bread with italian olive oil and rosemary",
    price: 6,
    photoName: "pizzas/focaccia.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Margherita",
    ingredients: "Tomato and mozarella",
    price: 10,
    photoName: "pizzas/margherita.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Spinaci",
    ingredients: "Tomato, mozarella, spinach, and ricotta cheese",
    price: 12,
    photoName: "pizzas/spinaci.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Funghi",
    ingredients: "Tomato, mozarella, mushrooms, and onion",
    price: 12,
    photoName: "pizzas/funghi.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Salamino",
    ingredients: "Tomato, mozarella, and pepperoni",
    price: 15,
    photoName: "pizzas/salamino.jpg",
    soldOut: true,
  },
  {
    name: "Pizza Prosciutto",
    ingredients: "Tomato, mozarella, ham, aragula, and burrata cheese",
    price: 18,
    photoName: "pizzas/prosciutto.jpg",
    soldOut: false,
  },
];
function App() {
  return (
    <div className="">
      <Header />
      <Menu />
      <Footer />
    </div>
  );
}
function Header() {
  return (
    <h1 className="flex justify-center text-5xl max-lg:text-4xl font-extralight text-yellow-500 pb-8 mt-8">
      - Fast React Pizza Co. -
    </h1>
  );
}
function Menu() {
  const pizzas = pizzaData;
  const pizzasNum = pizzas.length;
  return (
    <>
      <h1 className="text-xl flex justify-center  border-b-4 border-t-4 border-yellow-500 mb-8 w-28 mx-auto">
        OUR MENU
      </h1>
      <p className="text-md mb-8 w-[600px] max-lg:w-[300px] mx-auto text-center text-gray-600">
        Authentic Italian cuisine. {pizzasNum} creative dishes to choose from.
        All from our stone oven, all organic, all delicious.
      </p>
      <Order pizzas={pizzas} pizzasNum={pizzasNum} />
    </>
  );
}
function Order({ pizzas, pizzasNum }) {
  return (
    <div className="grid grid-cols-2 gap-6 max-w-4xl mx-auto justify-items-center max-md:grid-cols-1">
      {pizzasNum > 0 ? (
        pizzas.map((pizza) => <Pizza pizzaObj={pizza} />)
      ) : (
        <p className="text-6xl font-bold mx-auto text-center text-gray-500 col-span-3 py-20">
          No Pizza Yet_
        </p>
      )}
    </div>
  );
}
function Pizza({ pizzaObj }) {
  return (
    <div
      className={`w-[350px] flex gap-4 p-3 rounded-xl border 
    ${pizzaObj.soldOut ? "opacity-50 grayscale cursor-not-allowed" : ""}`}
    >
      <img
        src={pizzaObj.photoName}
        className="w-32 h-32 object-cover rounded-lg"
        alt={pizzaObj.name}
      />

      <div className="flex flex-col gap-2">
        <h1 className="font-extralight text-xl">{pizzaObj.name}</h1>

        <h4 className="text-sm">{pizzaObj.ingredients}</h4>

        <h5 className="text-lg font-semibold">
          {pizzaObj.soldOut ? (
            <span className="text-red-600 font-bold">Sold Out</span>
          ) : (
            `${pizzaObj.price}$`
          )}
        </h5>
      </div>
    </div>
  );
}
function Footer() {
  const hourNow = new Date().getHours();
  const openHour = 12;
  const closeHour = 22;
  const isOpen = hourNow >= openHour && hourNow <= closeHour;
  return (
    <footer>
      {isOpen ? (
        <Isor openHour={openHour} closeHour={closeHour} />
      ) : (
        <p className="text-md mb-8 w-[600px] max-lg:w-[300px] mx-auto text-center text-gray-600 mt-8">
          We're happy to welcome you between {openHour}:00 and {closeHour}:00.
        </p>
      )}
    </footer>
  );
}
function Isor({ openHour, closeHour }) {
  return (
    <div className="border-b-8 border-yellow-500">
      <p className="text-md mb-8 w-[600px] max-lg:w-[300px] mx-auto text-center text-gray-600 mt-8">
        We're open from {openHour}:00 to {closeHour}:00. Come visit us or order
        online.
      </p>
      <button className="text-xl px-4 py-2 bg-yellow-400 mx-auto flex justify-center mb-4">
        Order
      </button>
    </div>
  );
}
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
