import React from "react";
import { Link } from "react-router-dom";

export default function Forgetpassword(){
return(
    
     

    <div className="bg-cover blur-2 h-200 w-full pt-12 pl-35  "  style={{backgroundImage:"url('/r2.jpg')"}}>
        
        <div className="flex h-180 w-240 bg-amber-100 text-white items-center p-12 border-0 shadow-[2px_4px_25px_black] "  style={{backgroundImage:"url('/r3.jpg')"}}>
                   
                   <div className="h-180 w-120 bg-green-200">
                            <h1 className="text-black  text-center pt-16 text-[42px] font-bold">
                                   Forget Password
                            </h1>
                            <form action="" className="pt-12">

                                <label htmlFor="" className="text-ceneter pl-7 font-bold text-blue-600 text-[20px] ">Enter your email to reset your password</label>

                                <input type="email" className="border-2  h-12 w-78 ml-12 mt-12 bg-violet-300 text-[18px] flex hover:bg-amber-400 hover:text-shadow-lime-500 hover:text-blue-700" placeholder="Enetr Your Email forget password"/>
                                <button type=""  className="border-2  mt-19 h-12 w-70 ml-15 rounded-[22px] shadow-[6px_8px_9px_green]  bg-red-400 font-bold hover:bg-fuchsia-500"><Link to="/ResetPassword">Send Reset Link</Link></button>
                            </form>
                            
                            <h1 className="font bold text-black mt-25 ml-35 hover:rounded-[33px] hover:text-blue-500"><Link to="/Login">Back To Login--></Link></h1>
                   </div>

                   <div className="h-180 w-120 bg-green-500">
                              <img src="dr4.jpg" alt="" className="h-180 w-180" />
                   </div>

        </div>
      



     

    </div>

)
}