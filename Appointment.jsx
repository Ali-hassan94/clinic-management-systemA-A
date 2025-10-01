import React from 'react'

export default function Appointment() {
  return (
          <div className='h-200 w-100% bg-purple-300 text-center  '>
                       <h1 className='font-bold text-[44px] pt-12'>Appointment Booking</h1>
                       <div className=' pl-[29rem] pt-17 space-y-12'>
                       <input type="text" placeholder='Enter' className='border border-2 flex w-80 h-9'/>
                        <input type="text" placeholder='..........' className='border border-2 flex w-80 h-9'/>
                         <input type="text" placeholder='.......' className='border border-2 flex w-80 h-9'/>
                       </div>
                       <div className='space-x-15 pt-16 pr-3'>
                             <button type='submit'  className='bg-green-400 text-white border border-2 rounded-[12px] hover:bg-yellow-400 py-1 px-2  hover:text-red-400 shadow-[4px_8px_8px_purple]'>
                                         Confirm
                             </button>
                             <button   className='bg-white-400 text-back border border-2 rounded-[12px] hover:bg-orange-200 py-1 px-3  hover:text-red-400 shadow-[4px_8px_8px_purple] mt-9'>
                                         Cancel
                             </button>
                       </div>
          </div>
  )
}
