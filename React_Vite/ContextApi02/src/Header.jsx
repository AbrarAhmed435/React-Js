import {FaLaptop,FaTabletAlt,FaMobileAlt} from 'react-icons/fa'
import { useContext } from 'react';
import DataContext from './Context/DataContext';

export default function Header(){
    const {width} = useContext(DataContext);
    return (
        <div className='header'>
            <h1>React js Blog</h1>
            {width < 768 ? <FaMobileAlt/>:width<992?<FaTabletAlt/>:<FaLaptop/>}
        </div>
    )
}