import { useState } from "react";

interface AdditionProps {
  goBack: () => void;
}

function Addition({ goBack }: AdditionProps) {
  const [num1, setNum1] = useState<string>("");
  const [num2, setNum2] = useState<string>("");

  const result: number = (parseInt(num1) || 0) + (parseInt(num2) || 0);

  return (
    <div>
      <h1>TWO DIGIT ADDITION</h1>
      <input
        type="number"
        value={num1}
        placeholder="Enter a number"
        onChange={(e) => setNum1(e.target.value)}
      />
      <br />
      <input
        type="number"
        value={num2}
        placeholder="Enter a number"
        onChange={(e) => setNum2(e.target.value)}
      />
      <br />
      <button
        style={{ border: "none", padding: "5px 20px", marginTop: "10px" }}
        onClick={() => alert("The result is: " + result)}
      >
        Add
      </button>
      <br /><br />
      <button onClick={goBack}>Go back</button>
    </div>
  );
}

export default Addition;