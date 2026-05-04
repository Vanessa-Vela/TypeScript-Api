import { useState } from "react";

interface CalculatorProps {
  goBack: () => void;
}

function Calculator({ goBack }: CalculatorProps) {
  const [value, setValue] = useState<string>("");

  const appendValue = (newValue: string) => {
    // Corrección: Antes tenías (valor2 + valor), lo que escribía los números al revés.
    // Lo correcto es el valor actual + el nuevo valor.
    setValue(value + newValue);
  };

  const calculateResult = () => {
    try {
      // eval() ejecuta el string como código. Se envuelve en try/catch por si el usuario pone algo como "5++"
      setValue(String(eval(value)));
    } catch (error) {
      setValue("Error");
    }
  };

  const clearAll = () => {
    setValue("");
  };

  return (
    <div>
      <h1>Calculator</h1>
      <input type="text" value={value} readOnly />
      <div>
        <button onClick={() => appendValue("1")}>1</button>
        <button onClick={() => appendValue("2")}>2</button>
        <button onClick={() => appendValue("3")}>3</button>
        <br />
        <button onClick={() => appendValue("4")}>4</button>
        <button onClick={() => appendValue("5")}>5</button>
        <button onClick={() => appendValue("6")}>6</button>
        <br />
        <button onClick={() => appendValue("7")}>7</button>
        <button onClick={() => appendValue("8")}>8</button>
        <button onClick={() => appendValue("9")}>9</button>
        <br />
        <button onClick={() => appendValue("0")}>0</button>
        <button onClick={() => appendValue("+")}>+</button>
        <button onClick={() => appendValue("-")}>-</button>
        <br />
        <button onClick={() => appendValue("*")}>*</button>
        <button onClick={() => appendValue("/")}>/</button>
        <button onClick={calculateResult}>=</button>
        <button onClick={clearAll}>C</button>
      </div>
      <br />
      <button onClick={goBack}>Go back</button>
    </div>
  );
}

export default Calculator;