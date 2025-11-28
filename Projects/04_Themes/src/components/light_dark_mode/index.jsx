import { useState } from "react";
import "./style.css";

export default function LightDarkMode() {
  const [color, setColor] = useState("#000000");
  const [state, setState] = useState(0);
  const handleleaving = () => {
    setColor("#345AAA");
  };
  const handleOver = () => {
    console.log("Over");
    setColor("#B00111");
  };
  const handleColorChange = () => {
    if (state == 0) {
      setColor("#ABCDEF");
      setState(1);
    } else {
      setColor("#000000");
      setState(0);
    }
  };
  return (
    <div className="light-dark-mode">
      <div
        className="container"
        style={{ background: color, color: "#FFFFFF" }}
      >
        <p>Hello Word</p>
        <button
          onClick={() => handleColorChange()}
          onMouseOver={() => handleOver()}
          onMouseLeave={() => handleleaving()}
        >
          Change Theme
        </button>
      </div>
    </div>
  );
}
