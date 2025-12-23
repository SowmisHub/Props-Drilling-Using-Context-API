import { AppContext } from "../context/AppContext";
import Component2 from "./Component2";

function Component1() {
  const values = {
    a: "Apple",
    b: "Ball",
    c: "Cat",
    d: "Dog",
    e: "Elephant",
    f: "Fish",
  };

  return (
    <AppContext.Provider value={values}>
      <div>
        <h3>Component 1</h3>
        <Component2 />
      </div>
    </AppContext.Provider>
  );
}

export default Component1;
