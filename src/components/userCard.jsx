// const UserCard = (props) => {
  const UserCard = ({ name, email, phone, role ="Guest" }) => {
  // console.log(props);
  // props.name  "abc"; // not allowed as UserCard here is the child and UserCard in app.jsx is the parent and child can only access not modify the props 
  // let { name, email, phone, role } = props;
  // name = "abc";
  return (
      <div>
      <p>Name: {name}</p>
      <p>Email: {email}</p>
      <p>Phone: {phone}</p>
      <p>Role: {role}</p>
    </div>
    // <div>
    //   <p>Name: {props.name}</p>
    //   <p>Email: {props.email}</p>
    //   <p>Phone: {props.phone}</p>
    //   <p>Role: {props.role}</p>
    // </div>
  );
};

export const UserCard1 = (props) => {
  console.log(props);
  return (
    <main>
      <div>
        <p>Name: {props.name}</p>
        <p>Email: {props.email}</p>
        <p>Phone: {props.phone}</p>
        <p>Role: {props.role}</p>
      </div>
      <main></main>
    </main>
  );
};

export default UserCard;
