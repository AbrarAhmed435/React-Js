import { useEffect } from "react";

export default function Counter({ count }) {
  const handleCounter = () => {
    console.log("handleCounter called");
  };

  useEffect(() => {
    handleCounter();
  }, [count]);

  return (
    <div>
      <h1>counter component</h1>
    </div>
  );
}
