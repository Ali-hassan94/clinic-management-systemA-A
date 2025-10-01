import React from "react";
import { Link } from "react-router-dom";

export default function ResetPassword(){

return (

<div  className=" h-190  w-full bg-cover blur-2"  style={{backgroundImage:"url('/r4.jpg')"}}>

    <div className="h-190 w-150 bg-blue-600 ml-83 ">
        
             <h1 className="text-white text-[42px] font-bold text-center pt-22">Reset Password</h1>

             <form action="" className="mt-15">
                <label htmlFor="" className="text-[22px] pl-25  flex text-white">
                    Please Enetr your New Password below
                </label>

                <input type="Password" placeholder="Enter new Password "  className="border-2 h-9 w-84 ml-30 mt-15 shadow-[5px_4px_12px_red] hover:bg-fuchsia-600 text-[15px] font-bold"/>

                 <input type="Password" placeholder="Enter new Password "  className="border-2 h-9 w-84 ml-30 mt-15 shadow-[5px_4px_12px_red] hover:bg-fuchsia-600 text-[15px] font-bold flex"/>

                 <button className="rounded-[4px] bg-amber-200 mt-23 w-60 ml-40 h-10 font-bold text-[18px] shadow-[7px_7px_10px_red] hover:bg-green-400  hover:shadow-[7px_11px_10px_red]"><Link to="/SuccessPass">Reset Password</Link></button>
             </form>
        
        </div>        

</div>



)


}