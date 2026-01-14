import { useState } from "react";
import "./Calculator.css";
export function Calculator() {
  const [display, setDisplay] = useState("");
  const [firstNumber, setFirstNumber] = useState(null);
  const [operator, setOperator] = useState(null);

  const handleClick = (e) => {
    const value = e.target.value;
    const operators = ["+", "-", "*", "/"];

    if (value === "=") {
      const secondNumber = Number(display);
      let result;

      if (operator === "+") {
        result = Number(firstNumber) + Number(secondNumber);
      } else if (operator === "-") {
        result = firstNumber - secondNumber;
      } else if (operator === "*") {
        result = firstNumber * secondNumber;
      } else if (operator === "/") {
        if (operator === "/" && secondNumber === 0) {
          setDisplay("error");
          setFirstNumber(null);
          setOperator(null);
          return;
        }
        result = firstNumber / secondNumber;
      }

      setDisplay(String(result));
      setFirstNumber(null);
      setOperator(null);
      return;
    }

    if (value === "." && display.includes(".")) return;

    if (value === "AC") {
      setFirstNumber(null);
      setOperator(null);
      setDisplay("");
      return;
    }

    if (operators.includes(value)) {
      if (display === "") return;
      setFirstNumber(Number(display));
      setOperator(value);
      setDisplay("");
      return;
    }

    // setDisplay(prevNum => prevNum + value);
    setDisplay((prev) => (prev === "0" ? value : prev + value));
  };

  return (
    <div className="container">
      <div className="calculator">
        <div className="calculator__row">
          <input className="calculator__input" value={display} readOnly />
        </div>
        <div className="calculator__row">
          <button className="calculator__item" value="AC" onClick={handleClick}>
            AC
          </button>
        </div>
        <div className="calculator__row">
          <button className="calculator__item" value="7" onClick={handleClick}>
            7
          </button>
          <button className="calculator__item" value="8" onClick={handleClick}>
            8
          </button>
          <button className="calculator__item" value="9" onClick={handleClick}>
            9
          </button>
          <button
            className="calculator__item operator"
            value="/"
            onClick={handleClick}
          >
            /
          </button>
        </div>
        <div className="calculator__row">
          <button className="calculator__item" value="4" onClick={handleClick}>
            4
          </button>
          <button className="calculator__item" value="5" onClick={handleClick}>
            5
          </button>
          <button className="calculator__item" value="6" onClick={handleClick}>
            6
          </button>
          <button
            className="calculator__item operator"
            value="*"
            onClick={handleClick}
          >
            *
          </button>
        </div>
        <div className="calculator__row">
          <button className="calculator__item" value="1" onClick={handleClick}>
            1
          </button>
          <button className="calculator__item" value="2" onClick={handleClick}>
            2
          </button>
          <button className="calculator__item" value="3" onClick={handleClick}>
            3
          </button>
          <button
            className="calculator__item operator"
            value="-"
            onClick={handleClick}
          >
            -
          </button>
        </div>
        <div className="calculator__row">
          <button className="calculator__item" value="0" onClick={handleClick}>
            0
          </button>
          <button className="calculator__item" value="." onClick={handleClick}>
            .
          </button>
          <button className="calculator__item" value="+" onClick={handleClick}>
            +
          </button>
          <button
            className="calculator__item operator"
            value="="
            onClick={handleClick}
          >
            =
          </button>
        </div>
      </div>
    </div>
  );
}
