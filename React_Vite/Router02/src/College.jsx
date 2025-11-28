import {Link,NavLink, Outlet} from 'react-router'
import CollegeNav from './CollegeNav'

export default function College(){
    return (
        <div>
       
            <h3>College Page</h3>
            <Link className='Link' to='/'>Home</Link>
            <NavLink style=  {{margin:'10px'}} className='Link' to ='student'>Student</NavLink>
            <NavLink style= {{margin:'10px'}} className='Link' to ='department'>Department</NavLink>
            <NavLink style= {{margin:'10px'}} className='Link' to ='more'>More</NavLink>
            <Outlet />
        </div>
    )
}