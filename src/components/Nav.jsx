import React from 'react'

import Navitem from './Navitem';
import logo from './../assets/image.png'
import Users from './Users';

const Nav = () => {
  
    return (
        <div className='w-full bg-[#111] flex px-2 md:px-6 items-center justify-between lg:px-8'>

            <img src={logo} alt="" className='w-16 object-cover lg:w-20' />
           <Navitem/>
          <Users/>
        </div>
    )
}

export default Nav