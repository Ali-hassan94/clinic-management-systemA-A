import React from "react"



export default function Contact(){

return(


  <div className="bg-fuchsia-500 h-200 w-full">
      
      <div className="text-center ">
        <h1 className="text-[54px] font-bold pt-15">Contact Us</h1>
         <h1 className="text-[30px] font-bold pt-5">Any question pr remarks ? just write a message</h1>
         <form action="" className="ml-[26rem] mt-15 space-y-12">
                 <input type="email" placeholder="Eneter valid email " className="flex h-10 w-94 border-2 bg-sky-500  rounded-14 shadow-[5px_9px_10px_green] hover:bg-purple-600 text-white font-bold" />
                 <input    type="name" placeholder="Eneter your name" className="flex h-10 w-94 border-2 bg-sky-500  rounded-14 shadow-[5px_9px_10px_green] hover:bg-purple-600 text-white font-bold" />
                 <button className="bg-emerald-200 h-12 w-95 border-2  mr-[220rem] rounded-[50px] hover:shadow-[5px_8px_12px_red] hover:bg-amber-300">Submit</button>

         </form>
       

      </div>

  </div>

)



}