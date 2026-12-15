import './App.css'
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



            <div className=' w-full p-4 flex items-center justify-between gap-3'>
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
                <input type="text" placeholder='search' className='border w-1/4 px-2 py-1 rounded text-lg text-slate-800 outline-0'/>


            </div>

            <div className='w-50 py-4 bg-slate-50/70 shadow'>
                <p className='px-3 py-3 hover:bg-slate-100 cursor-pointer'>Dashboard</p>
                <p className='px-3 py-3 hover:bg-slate-100 cursor-pointer'>Home</p>
                <p className='px-3 py-3 hover:bg-slate-100 cursor-pointer'>Analitics</p>
                <p className='px-3 py-3 hover:bg-slate-100 cursor-pointer'>Profile</p>
                <p className='px-3 py-3 hover:bg-slate-100 cursor-pointer'>sell</p>
                <h2 className='text-xl text-black font-bold px-3 py-3 hover:bg-slate-200 cursor-pointer'>About</h2>
                <p className='px-3 py-3 hover:bg-slate-100 cursor-pointer'>contact</p>
                <p className='px-3 py-3 hover:bg-slate-100 cursor-pointer'>Account setting</p>
                <p className='px-3 py-3 hover:bg-slate-100 cursor-pointer'>Signout</p>


            </div>
        </div>
    )
}

export default App