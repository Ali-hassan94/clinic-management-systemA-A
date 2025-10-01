import React from 'react'
import {Link} from "react-router-dom";

export default function 
      () {
  return (
                       <div className="h-100vh w-[100%] bg-red-500 flex">
                            <aside className="h-300 w-[65%] bg-violet-300">
                                  <img src="/dr1.jpg" alt="aa" className="h-300 w-[100%] blur-[3px] " />
                            </aside>


                         <section className=" h-300 w-[35%] text-center space-y-14">
                                      <h1 className="text-[35px] font-bold text-center pt-6">Signup</h1>
                              <div className=" space-x-12 mt-8">
  
                                 <label className=" font-bold">Full Name</label>
                                 <input  type="text" placeholder="Enter Name"  className="border-2 p-4 h-10 w-[254px] hover:bg-yellow-500 hover:shadow-[8px_10px_11px_cyan] "/>
                              </div>


                              <div className="flex-col  space-x-12 mt-8">
  
                                 <label className=" font-bold">Email</label>
                                 <input  type="text" placeholder="Enter Email"  className="border-2 p-4 h-10 w-[254px] ml-7   hover:bg-yellow-500 hover:shadow-[8px_10px_11px_cyan] "/>
                              </div>

                              <div className="flex-col items-center space-x-12 mt-8">
  
                                 <label className=" font-bold">Username</label>
                                 <input  type="text" placeholder="Username"  className="border-2 p-4 h-10 w-[254px]  hover:bg-yellow-500 hover:shadow-[8px_10px_11px_cyan]  "/>
                              </div>
                              <div className="flex-col items-center space-x-12 mt-8">
  
                                 <label className="font-bold">Password</label>
                                 <input  type="text" placeholder="*********"  className="border-2 p-4 h-10 w-[254px]   hover:bg-yellow-500 hover:shadow-[8px_10px_11px_cyan] "/>
                              </div>
                              <div className="flex-col items-center space-x-2 mt-8">
                                 <label className="font-bold">Repeat Password</label>
                                 <input  type="text" placeholder="*********"  className="border-2 p-4 h-10 w-[254px]  pr-[47px]  hover:bg-yellow-500 hover:shadow-[8px_10px_11px_cyan] "/>
                              </div>
                              {/* //new */}
                              <div className="flex items-center space-x-2 mt-8 ml-8">
                                   <input  type="checkbox" className="h-6 mr-14 w-6 font-bold" />
                           
                                <span classname="text-yellow-400 bg-green-500 text-[15px]"> i  am agree to  </span>  <span classname=""> the terms user  </span>
                             
 
                              </div>

                              <div className="flex-row space-x-16">
                                <button className="border-2 p-2 w-[165px] rounded-[14px] bg-slate-400 shadow-[6px_8px_9px_indigo] hover:bg-green-500 font-bold transition duration-1000">Sign Up  </button>
                                      
                                      <button className="font-bold hover:rounded-[12px]  hover:shadow-[2px_3px_4px_indigo] hover:bg-green-500 font-bold transition duration-1000 "><Link to="/Login"> Sign in ---></Link>  </button>



                              </div>
      


                            </section>
                              


                      </div>
  )
}
