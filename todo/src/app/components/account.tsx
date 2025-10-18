import React from 'react'
import { userAtom } from './jotai'
import { useAtom } from 'jotai'

const Account = () => {

  const [user,] = useAtom(userAtom)

// const li = event.currentTarget.closest('li') as HTMLLIElement | null
//          const taskid = li?.id ?? ''

    //  function editUser(): React.ReactNode {
    //       return (
    //         <div>
    //           <form >
                  
    //               <input type="text" name="title" id="title" value={title} onChange={(e) => setTitle(e.target.value)} 
    //               className='border pl-4 w-40 h-8 rounded-lg'/>
    //               <button onClick={handleUpdate} >✅</button>
    //               <button  onClick={()=>{setEdit(!edit)}}>❌</button>
    //               </form>
    //         </div>
    //       )
    //     }


  return (
    <div className=' text-white bg-zinc-900  grid grid-cols-1 grid-rows-4 gap-1   h-165'>
      
      <div className='flex  justify-center align-middle  row-span-1 bg-teal-500'>
    <div>
      <div className='w-30 h-30 bg-slate-700 rounded-full pl-4 mt-2'></div> 
        <div> 
          <p>Display name: {user.username}</p>
        </div>
    </div>
        
      </div>

      <div className='row-span-3 bg-teal-500'>
      <div className=' flex justify-center bg-slate-700'>
        <h1>Account</h1>
      </div>
      
      <div className='flex justify-center'>
        <ul className='list-none flex flex-col space-y-4 mt-6 justify-center'> 
          <li>        
            <span className='bg-slate-700 p-2 rounded-lg '>Change User Name</span>
          </li>
          <li>        
            <span  className='bg-slate-700 p-2 rounded-lg '>Change Password</span>
          </li>
          <li>        
            <span  className='bg-red-500 p-2 rounded-lg ' >Delete All Task</span>
          </li>
          <li>        
            <span  className='bg-red-500 p-2 rounded-lg ' >Delete Account</span>
          </li>
        </ul>
     
      </div>


      </div>
    </div>
  )
}

export default Account
