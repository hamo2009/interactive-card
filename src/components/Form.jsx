
import { useState } from "react";
import Input from "./Input";
import cardData from "../data/cardData";
import "../styles/Form.css";

function Form({ values, setValues, onComplete }) {
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    let newValue = value;

    if (name === "number") {
      newValue = value
        .replace(/\D/g, "")
        .slice(0, 16)
        .replace(/(.{4})/g, "$1 ")
        .trim();
    }

    if (["month", "year", "cvc"].includes(name)) {
      newValue = value.replace(/\D/g, "");
    }

    if (name === "month" || name === "year") {
      newValue = newValue.slice(0, 2);
    }

    if (name === "cvc") {
      newValue = newValue.slice(0, 3);
    }

    setValues({
      ...values,
      [name]: newValue
    });

    setErrors({
      ...errors,
      [name]: ""
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = {};

    if (!values.name.trim()) {
      newErrors.name = "Can't be blank";
    }

    if (values.number.replace(/\s/g, "").length !== 16) {
      newErrors.number = "Wrong format, 16 digits required";
    }

    if (
      !values.month ||
      Number(values.month) < 1 ||
      Number(values.month) > 12
    ) {
      newErrors.month = "Invalid month";
    }

    if (!values.year || values.year.length !== 2) {
      newErrors.year = "Invalid year";
    }

    if (!values.cvc || values.cvc.length !== 3) {
      newErrors.cvc = "Invalid CVC";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      onComplete();
    }
  };

  return (
    <form className="form" onSubmit={handleSubmit}>

      {cardData.map((item) => (
        <Input
          key={item.id}
          {...item}
          value={values[item.name]}
          onChange={handleChange}
          error={errors[item.name]}
          maxLength={item.name === "number" ? 19 : 30}
        />
      ))}

      <div className="form-bottom">

        <div className="date-group">
          <label>EXP. DATE (MM/YY)</label>

          <div className="date-inputs">
            <Input
              name="month"
              placeholder="MM"
              value={values.month}
              onChange={handleChange}
              error={errors.month}
              maxLength={2}
            />

            <Input
              name="year"
              placeholder="YY"
              value={values.year}
              onChange={handleChange}
              error={errors.year}
              maxLength={2}
            />
          </div>
        </div>

        <Input
          label="CVC"
          name="cvc"
          placeholder="e.g. 123"
          value={values.cvc}
          onChange={handleChange}
          error={errors.cvc}
          maxLength={3}
        />

      </div>

      <button type="submit" className="confirm-btn">
        Confirm
      </button>

    </form>
  );
}

export default Form;
