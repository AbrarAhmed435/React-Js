import {FaLaptop,FaTabletAlt,FaMobileAlt} from 'react-icons/fa'

export default function Header({width}){
    return (
        <div className='header'>
            <h1>React js Blog</h1>
            {width < 768 ? <FaMobileAlt/>:width<992?<FaTabletAlt/>:<FaLaptop/>}
        </div>
    )
}