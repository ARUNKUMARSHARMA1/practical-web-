import Child from "./Child";

function Parrent() {
  const name = "Arun";
  const age = 20;

  return <Child name={name} age={age} />;
}

export default Parrent;