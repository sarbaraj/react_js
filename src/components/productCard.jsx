// const ProductCard = (props) => {
//   console.log(props);
//   return (
//     <div>
//       <p>Name: {props.product.name}</p>
//       <p>Price: {props.product.price}</p>
//       <p>category: {props.product.category}</p>
//     </div>
//   );
// };

const ProductCard =({product: {id, name, price, category ="Not Found"}, isFeatured}) => {
 // console.log(props);
 console.log(isFeatured);
  return (
    <div>
      <p>id: {id}</p>
      <p>Name: {name}</p>
      <p>Price: {price}</p>
      <p>category: {category}</p>
    </div>
  );
};

export default ProductCard;
