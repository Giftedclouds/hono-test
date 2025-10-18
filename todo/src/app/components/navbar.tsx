'use client'
import React from 'react'
import { isLoggedInAtom } from './jotai'
import { useAtom } from 'jotai'
// import { todoStore } from './jotai'
import { userAtom } from './jotai'


const Nav = () => {

  const [isLoggedIn,setIsLoggedIn] = useAtom(isLoggedInAtom);
  // const [isSignUp,] = useAtom(isSignUpAtom)
  const [, setUser] = useAtom(userAtom);

  function logOut() {
    if (isLoggedIn) {
      setIsLoggedIn(false);
      setUser( { username: '', password: '' });
      
      console.log("User logged out");
    }
  }


  return (
    <div>
      
        <nav className="flex flex-row h-20 w-screen px-4 border border-b-emerald-500 shadow-2xl  bg-slate-700 text-white justify-between  items-center">
            <div className=' flex flex-row gap-4 '>
              <h1>Web-Dev De Trini List </h1>
              
            </div>
            <div>
              <button  className='border px-3 py-1 rounded-md bg-teal-500' onClick={logOut}>{isLoggedIn ? "Log Out " : "Log In"} </button>
            </div>
        </nav>
      
    </div>
  )
}

export default Nav
