import { useState } from "react";

export default function Password() {
  const [butt, setBut] = useState("👁️");
  const [show, setShow] = useState(false);
  const handleShow=()=>{
    if(butt=="👁️")
    setShow(true);
else
setShow(false)
  }
  const handleButt = () => {
    if (butt == "👁️") {
      setBut("hide");
    } else setBut("👁️");
  };
  return (
    <div>
      <input type={show ? "text" : "password"} placeholder="Enter Something" />
      <button
        onClick={() => {
          handleButt();
          handleShow();

        }}
      >
        {butt}
      </button>
    </div>
  );
}
