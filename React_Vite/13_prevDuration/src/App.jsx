import { useEffect, useState } from "react";

function App() {
  const [text, setText] = useState("");
  const [duration, setDuration] = useState(0);
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    let timer;

    if (isTyping) {
      timer = setInterval(() => {
        setDuration((prevDuration) => prevDuration + 1); // use previous value
      }, 1000);
    }

    // Clear interval when component unmounts or when isTyping changes
    return () => clearInterval(timer);
  }, [isTyping]);

  const handleChange = (e) => {
    setText(e.target.value);
    if (!isTyping) setIsTyping(true);
  };

  /*  const speed=time>0?(text.length/time).toFixed(2):0; */
  console.log("Hellow");

  return (
    <div>
      <h1>Typing Test</h1>
      <textarea
        placeholder="type here..."
        value={text}
        onChange={handleChange}
      />
      <h3>Characters:{text.length}</h3>
      <h3>time:{duration}</h3>
    </div>
  );
}

export default App;
