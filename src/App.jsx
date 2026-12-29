import React from "react";
import "./App.css";
import UserCard, { UserCard1 } from "./components/userCard";
import ProductCard from "./components/productCard";
import Counter from "./components/counter";
import LoginForm from "./components/login-form";

function App() {
  // let x = 23;
  let product = {
    name: "product 1",
    price: 1000,
    category: "cat 1",
  };
  return (
    <main>
      <h1>hello world</h1>
      {/* <p>{x}</p>
      <p>{123 + 23}</p> 
      <p>123 + 23</p> */}

<Counter />
  <br />
      <hr />
      <br />
      <LoginForm />

      {/* <div>
        <p>Name: John Doe</p>
        <p>Email: john@gmail.com</p>
        <p>Phone: +977-9861012015</p>
        <p>Role: Admin</p>
      </div>
       <div>
        <p>Name: John Doe</p>
        <p>Email: john@gmail.com</p>
        <p>Phone: +977-9861012015</p>
        <p>Role: Admin</p>
      </div>
       <div>
        <p>Name: John Doe</p>
        <p>Email: john@gmail.com</p>
        <p>Phone: +977-9861012015</p>
        <p>Role: Admin</p>
      </div> */}
      {/* UserCard */}
      <br />
      {/* */}
      <UserCard
        name={"john doe"}
        email={"john@gmail.com"}
        phone={"9861012015"}
        role={"Admin"}
      />
      <br />
      <UserCard
        name={"doe"}
        email={"doe@gmail.com"}
        phone={"9855012015"}
      />
      <br />
      {/* {UserCard()} */}
      <br />
      <UserCard1
        name={"sarba"}
        email={"sarba@gmail.com"}
        phone={"9861012000"}
        role={"Admin"}
      />
      <br />
      <ProductCard
        // name={"milk"}
        // price={50}
        // category={"category 1"}
        // // isFeatured={true}
         isFeatured
        product={product}
      />
      <br />
      <ProductCard product={{name: "product 2", price: 2000}} />
      <li>state</li>
    </main>
  );

  // or

  // return React.createElement(
  // "main",
  // null,
  // React.createElement("h1", null, "hello world"),
  // );
}

export default App;

//* jsx
//* component
//? function -> returns jsx
//? props: properties -> object
