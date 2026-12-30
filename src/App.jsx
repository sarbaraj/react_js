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

  let fruits = ["Kiwi", "Banana", "Apple", "Orange"];

    const products = [
        {
          id: 1,
          name: "Product 1",
          price: 1000,
          category: "cat 1",
        },
         {
          id: 2,
          name: "Product 2",
          price: 2000,
          category: "cat 2",
        },
         {
          id: 3,
          name: "Product 3",
          price: 3000,
          category: "cat 3",
        }
    ]
  return (
    <main>
      <h1>hello world</h1>
      {/* <p>{x}</p>
      <p>{123 + 23}</p> 
      <p>123 + 23</p> */}

<Counter />
  <br />
      {/* <hr />
       <br />
      <RegistrationForm /> */}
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
      {/* <ProductCard
        // name={"milk"}
        // price={50}
        // category={"category 1"}
        // // isFeatured={true}
         isFeatured
        product={product}
      />
      <br />
      <ProductCard product={{name: "product 2", price: 2000}} /> */}


    

      <hr />
      <h1>List</h1>
      <br />
      <ul>
      <li>Rohan</li>
      <li>Ram</li>
      <li>rabin</li>
      </ul>

      <ol>
        <li>kiwi</li>
      </ol>

      <ol>
        {fruits.map((fruit)=> {
          return <li key={fruit}>{fruit}</li>;
        })}
      </ol>

       <ol>
        <h2>product list</h2>
        {products.map((product)=> {
          return <ProductCard key={product.id} product={product}/>
        })}
      </ol>


      <hr />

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

//* hooks

//? useState() -> manage components local state
//? useEffect() -> side effects: api call , dom event listener , socket , timers , storage 
//? useRef() -> dom ele ref , state
//?useContext() -> to share data across components
//! performance optimization
//? useMemo() -> memorized result
//? useCallback() -> memorize function reference


//* html tags
//todo: semantic & non-semantic tags

//todo: inline, block , inline-block element

//* heading -> h1 - h6
//*text formatting -> span , i, em , strong , bold , code , mark
//* layout -> main , section , heading , artical , aside , div , footer , nav
//* paragraph -> p
//* list -> ol , ul , li
//* hyperlink -> a 
//* multimedia -> img , vedio , audio
//* table -> table , thead , tbody , tr ,td , tfoot


//todo: DOM
//todo: CSR & SSR (client and server side )
//todo: SPA & MPA (single and multi phase )