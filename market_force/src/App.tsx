import './App.css'
import { useState, useEffect } from 'react'

/*   import {Link} from "react-router"
 
*/

interface Products{

id:number;
title:string;
price:number;
description:string;
category:string;
image:string;
rating:{
    rate:number;
    count:number
}

}


function App() {

    const [menu, setMenu] = useState<boolean>(true)
    const [products, setProducts] = useState<Products[]>([])

    useEffect(()=>{

        const fetchData = async()=> {

    try{

        const response =  await fetch("https://fakestoreapi.com/products")
        if(!response.ok)throw new Error('Products not delivered')

            const data = await response.json()
            setProducts(data)

    } catch(error){
        console.log(error.message)
    }
   
   
  } 

  fetchData()

    },[])

    console.log(products)


    return (



        <div className='relative'>
            <div className=' w-full p-4 flex  items-center justify-between shadow-lg fixed z-20 bg-slate-100'>

                <div className='flex gap-3 text-3xl text-green-800 font-bold px-3'>
                    <div className=''><i className="fa-solid fa-shop"></i></div>
                    <h1 className=''>Market force</h1>

                </div>

                <div>
                    <img className=' w-25 rounded' src="profilepic.jpg" alt="profile picture" />
                </div>

            </div>



            <div className=' w-full px-4 fixed top-27 flex items-center justify-between gap-3 '>

                <div className='w-3/4 overflow-auto flex gap-4 scrollbar-none'>
                    <p className='bg-slate-200 px-4 py-1 rounded-2xl cursor-pointer'>profile</p>
                    <p className='bg-slate-200 px-4 py-1 rounded-2xl cursor-ponter'>products</p>
                    <p className='bg-slate-200 px-4 py-1 rounded-2xl cursor-pointer'>sellers</p>
                    <p className='bg-slate-200 px-4 py-1 rounded-2xl cursor-pointer'>reviews</p>
                    <p className='bg-slate-200 px-4 py-1 rounded-2xl cursor-pointer'>machines</p>
                    <p className='bg-slate-200 px-4 py-1 rounded-2xl cursor-pointer'>profile</p>
                    <p className='bg-slate-200 px-4 py-1 rounded-2xl cursor-pointer'>profile</p>
                    <p className='bg-slate-200 px-4 py-1 rounded-2xl cursor-pointer'>reviews</p>
                    <p className='bg-slate-200 px-4 py-1 rounded-2xl cursor-pointer'>machines</p>
                    <p className='bg-slate-200 px-4 py-1 rounded-2xl cursor-pointer'>profile</p>
                    <p className='bg-slate-200 px-4 py-1 rounded-2xl cursor-pointer'>profile</p>
                </div>

                <div className='border w-1/4  rounded'>
                    <div className=' px-2 py-1 rounded cursor-pointer hover:bg-slate-200 inline'>
                        <i className=" fa-solid fa-magnifying-glass"></i>
                    </div>

                    <input type="text" placeholder='search' className=' border-0 text-lg text-slate-800 outline-0' />

                </div>


            </div>

            <div className=' pt-40 h-screen flex gap-4 overflow-hidden'>

                 <div className={` top-40 flex justify-start items-start translation durration-700 ${menu ? "translate-x-0" : "-translate-x-50"}`}>

                <div className={` h-screen w-50 overflow-y-auto scrollbar-thumb-blue-700   py-4 bg-slate-50/70 shadow flex flex-col transition durration-400 ${menu ? "translate-x-0 " : "-translate-x-full none"}`}>
                    <p className='px-3 py-3 hover:bg-slate-100 cursor-pointer flex items-center gap-3 text-lg'><i className="fa-regular fa-house"></i>Dashboard</p>
                    <p className='px-3 py-3 hover:bg-slate-100 cursor-pointer flex items-center gap-3 text-lg'><i className="fa-regular fa-house"></i>Home</p>
                    <p className='px-3 py-3 hover:bg-slate-100 cursor-pointer flex items-center gap-3 text-lg'><i className="fa-solid fa-chart-column"></i>Analytics</p>
                    <p className='px-3 py-3 hover:bg-slate-100 cursor-pointer flex items-center gap-3 text-lg'><i className="fa-regular fa-circle-user"></i>Profile</p>
                    <p className='px-3 py-3 hover:bg-slate-100 cursor-pointer flex items-center gap-3 text-lg'><i className="fa-solid fa-bag-shopping"></i>sell</p>
                    <h2 className='text-x1 text-black font-bold px-3 py-3 hover:bg-slate-200 cursor-pointer flex items-center gap-3 text-lg'> <i className="fa-solid fa-circle-info"></i>About</h2>
                    <p className='px-3 py-3 hover:bg-slate-100 cursor-pointer flex items-center gap-3 text-lg'> <i className="fa-solid fa-square-phone"></i>contact</p>
                    <p className='px-3 py-3 hover:bg-slate-100 cursor-pointer flex items-center gap-3 text-lg'> <i className="fa-solid fa-gear"></i>Account setting</p>
                    <p className='px-3 py-3 hover:bg-slate-100 cursor-pointer flex items-center gap-3 text-lg'> <i className="fa-solid fa-arrow-right-from-bracket"></i>Signout</p>
                    <p className='px-3 py-3 hover:bg-slate-100 cursor-pointer flex items-center gap-3 text-lg'><i className="fa-solid fa-bag-shopping"></i>sell</p>
                    <h2 className='text-x1 text-black font-bold px-3 py-3 hover:bg-slate-200 cursor-pointer flex items-center gap-3 text-lg'> <i className="fa-solid fa-circle-info"></i>About</h2>
                    <p className='px-3 py-3 hover:bg-slate-100 cursor-pointer flex items-center gap-3 text-lg'> <i className="fa-solid fa-square-phone"></i>contact</p>
                    <p className='px-3 py-3 hover:bg-slate-100 cursor-pointer flex items-center gap-3 text-lg'> <i className="fa-solid fa-gear"></i>Account setting</p>
                    <p className='px-3 py-3 hover:bg-slate-100 cursor-pointer flex items-center gap-3 text-lg'> <i className="fa-solid fa-arrow-right-from-bracket"></i>Signout</p>


                </div>



                <div className='flex pt-5 gap-2'>

                    {menu ?

                        <button key="close" onClick={() => setMenu(false)} className='cursor-pointer text-2xl bg-slate-200 rounded'><i className="fa-solid fa-xmark"></i></button>
                        :

                        <button key="open" onClick={() => setMenu(true)} className='cursor-pointer text-2xl bg-slate-200 rounded'><i className="fa-solid fa-bars-staggered"></i></button>

                    }




                </div>
            </div>


            <div className={` overflow-y-auto basis-auto flex-1 w-full grid lg:grid-cols-3 sm:grid-cols-2 gap-2 ${menu===true?"ml-0 ms:grid-col-1":"-translate-x-40 w-full"} transition-all durration-400 `}>
                 {products.map(product=>(
                    <div key={product.id} className='w-full'>
                        <img src={product.image} alt="" />
                        <h2>{product.title}</h2>
                        <div className='flex justify-between'>
                            <p>{product.price}</p>
                            <p>{product.category}</p>
                        </div>
                        <button>Details</button>

                    </div>
                 ))}
            </div>

            </div>


           
        </div>


    )
}

export default App