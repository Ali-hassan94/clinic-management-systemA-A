import React from "react"
import { Link } from "react-router-dom"
export default function SucccessPass(){
    return(



  <div className="bg-green-300 h-200 w-full">
         <div className="bg-amber-400  h-200 w-140 ml-84">
            <h1  className="text-[50px] font-bold pt-18 pl-40">Successful</h1>
            <h1  className="text-[30px] font-bold pt-12 pl-20"><span className="text-red-700">Password Succe</span><span className="text-blue-500">ssful change!</span></h1>
            <h2  className="text-[25px] font-bold pt-25 pl-12"><span  className="text-fuchsia-500">Your Password has </span><span className="text-emerald-500">been Successful reset</span></h2>
                


                <button className="border-2 mt-24 h-10 w-70 rounded-[13px] font-bold text-[17px] bg-fuchsia-400 ml-33 shadow-[9px_8px_12px_green] hover:bg-red-500 transform duration-75"><Link to="/Login">Go To Login</Link></button>
         </div>

        
  </div>

    )
}