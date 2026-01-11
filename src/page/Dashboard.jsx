import React from 'react'
import notifi from "../img/notification.svg"

const Dashboard = () => {
  return (
    <div className='p-6 pr-20 w-full'>
        <div className='flex items-center justify-end gap-8 w-full'>
            <div><img src={notifi} alt="" /></div>
            <div><button className='pl-2 pr-2 rounded-[5px] hover:bg-[#ffbb00] hover:text-[white] cursor-pointer'>Log out</button></div>
        </div>
        dashboard
    </div>
  )
}

export default Dashboard