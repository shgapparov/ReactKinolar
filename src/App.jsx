import React, { useState } from 'react'
import { movies } from '../Kinolar'
export default function App() {
  const [open,setOpen] = useState(false)
  return (

    <div className="px-1 bg-[#DAE8B3]  ">
      <header className='max-w-7xl h-20 mx-auto bg-[#194342]  '>
        <div className="flex justify-between px-6 items-center py-5">
          <h1 className=' font-bold text-2xl text-[#DAE8B3]'>Kinolar</h1>
          <button onClick={()=>setOpen(true)} className='bg-[#DAE8B3] p-2 rounded-xl text-[#194342] '>Kino ko'rish</button>
        </div>
      </header>




      < div className="max-w-7xl  mx-auto my-2">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 transition-all  bg-[#DAE8B3]">
          {movies.map((kino) => (

            <div key={kino.id} className="bg-[#194342] rounded-2xl overflow-hidden p-5  flex flex-col hover:scale-102 transition-all duration-300 ease-in-out hover:shadow-2xl">

              <div className="h-60 items-cente mb-6">
                <img className='w-full h-full object-cover rounded-xl ' src={kino.poster} alt="" />
              </div>
              <div className="flex justify-between text-[#DAE8B3]">
                <h1 className='font-extrabold truncate'>{kino.title}</h1>
                <h1 className='font-bold'>⭐{kino.rating}</h1>
              </div>
              <div className="flex justify-between gap-x-2 text-[#DAE8B3] py-2">
                <h1 className='truncate'> {kino.genres}</h1>
                <h1 className='font-bold'>{kino.year}</h1>
              </div>

            </div>
          ))}
        </div>
      </div>



{/* Modal qismi */}

              {open===true ?
              ( <div className="bg-[#194342] fixed top-0 left-0 w-full h-full flex justify-center items-center">
                    <div className="flex flex-col gap-y-4 justify-center items-center text-center">
                      <h1 className='font-bold text-2xl text-[#DAE8B3] '>Hazillashdim bu yerda hech narsa yo'q😁</h1>
                    <button className='bg-[#DAE8B3] p-2 w-40 text-[#194342] rounded-2xl ' onClick={()=>setOpen(false)}>Orqaga qaytish</button>
                    </div>
            </div>)
            :null
            }
           

          

    </div >




  )
}
