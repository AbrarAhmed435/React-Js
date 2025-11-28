import { useState } from "react";
import { currencyConverter } from "./api/postapi";

function App() {
  const [amount, setAmount] = useState(1);
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("INR");

  const [convertedAmount, setConvertedAmount] = useState(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleConvertCurrency=async ()=>{
    setLoading(true);
    setError(null);
    try{
     const res=await currencyConverter(fromCurrency,toCurrency,amount);
     const data=await res.data;
     setConvertedAmount(data);
     console.log(data);
    }catch(err){
      console.log(err);
    }
    setLoading(false);
  }

  return (
    <div>
      <h1>Currency converter</h1>
      <div>
        <label htmlFor="currency_amount">
          Amount
          <input
            type="number"
            id="currency_amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </label>
      </div>

      <div>
        <label>
          From:
          <select
            value={fromCurrency}
            onChange={(e) => setFromCurrency(e.target.value)}
          >
            <option value="USD">USD</option>
            <option value="EUR">EUR</option>
            <option value="INR">INR</option>
            <option value="GBP">GBP</option>
            <option value="AUD">AUD</option>
          </select>
        </label>
        <label>
          TO:
          <select
            value={toCurrency}
            onChange={(e) => setToCurrency(e.target.value)}
          >
            <option value="USD">USD</option>
            <option value="EUR">EUR</option>
            <option value="INR">INR</option>
            <option value="GBP">GBP</option>
            <option value="AUD">AUD</option>
          </select>
        </label>
      </div>
      <button disabled={loading || amount <= 0} 
      onClick={handleConvertCurrency}
      >
        {loading ? "converting..." : "convert"}
      </button>
      <br />
      <br />
      <hr />
      {convertedAmount && (
        <p>
          {amount} {fromCurrency} = {convertedAmount.toFixed(2)} {toCurrency}
        </p>
      )}
    </div>
  );
}

export default App;
