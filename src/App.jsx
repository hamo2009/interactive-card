
import { useState } from "react";
import Cards from "./components/Cards";
import Form from "./components/Form";

function App() {
  const [values, setValues] = useState({
    name: "",
    number: "",
    month: "",
    year: "",
    cvc: ""
  });

  const [completed, setCompleted] = useState(false);

  const handleContinue = () => {
    setValues({
      name: "",
      number: "",
      month: "",
      year: "",
      cvc: ""
    });

    setCompleted(false);
  };

  return (
    <main className="app">
      <Cards values={values} />

      <section className="form-container">
        {completed ? (
          <div className="success">
            <div className="success-icon">✓</div>
            <h1>THANK YOU!</h1>
            <p>We've added your card details</p>
            <button onClick={handleContinue}>Continue</button>
          </div>
        ) : (
          <Form
            values={values}
            setValues={setValues}
            onComplete={() => setCompleted(true)}
          />
        )}
      </section>
    </main>
  );
}

export default App;
