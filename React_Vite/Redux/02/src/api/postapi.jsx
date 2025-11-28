import axios from 'axios';

const api=axios.create({
    baseURL:"https://v6.exchangerate-api.com/v6/180d56abc0f36abd178cf329/latest/USD",
});


export const currencyConverter=(fromCurrency,toCurrency,amount)=>{
    return api.get(`/pair/${fromCurrency}/${toCurrency}/${amount}`)
};