import './App.css'

/*        import {Link, Routes, Route} from "react-router"
 */


function App() {



    return (

        <div className='relative'>
            <div className=' w-full p-4 flex  items-center justify-between shadow-lg sticky z-20'>

                <div className='flex gap-3 text-3xl text-green-800 font-bold px-3'>
                    <div className=''><i className="fa-solid fa-shop"></i></div>
                    <h1 className=''>Market force</h1>

                </div>

                <div>
                    <img className=' w-25 rounded' src="profilepic.jpg" alt="profile picture" />
                </div>


            </div>



            <div className=' w-full px-4 pt-4 flex items-center justify-between gap-3'>
                <div className='w-3/4 overflow-auto flex gap-4 w-0 scrollbar-none'>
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

            <div className='w-50 py-4 bg-slate-50/70 shadow'>
                <p className='px-3 py-3 hover:bg-slate-100 cursor-pointer flex items-center gap-3'><i className="fa-regular fa-house"></i>Dashboard</p>
                <p className='px-3 py-3 hover:bg-slate-100 cursor-pointer'><i className="fa-regular fa-house"></i>Home</p>
                <p className='px-3 py-3 hover:bg-slate-100 cursor-pointer'><i className="fa-solid fa-chart-column"></i>Analytics</p>
                <p className='px-3 py-3 hover:bg-slate-100 cursor-pointer'><i className="fa-regular fa-circle-user"></i>Profile</p>
                <p className='px-3 py-3 hover:bg-slate-100 cursor-pointer'><i className="fa-solid fa-bag-shopping"></i>sell</p>
                <h2 className='text-xl text-black font-bold px-3 py-3 hover:bg-slate-200 cursor-pointer'> <i className="fa-solid fa-circle-info"></i>About</h2>
                <p className='px-3 py-3 hover:bg-slate-100 cursor-pointer'> <i className="fa-solid fa-square-phone"></i>contact</p>
                <p className='px-3 py-3 hover:bg-slate-100 cursor-pointer'> <i className="fa-solid fa-gear"></i>Account setting</p>
                <p className='px-3 py-3 hover:bg-slate-100 cursor-pointer'> <i className="fa-solid fa-arrow-right-from-bracket"></i>Signout</p>


            </div>
        </div>
    )
}

export default App