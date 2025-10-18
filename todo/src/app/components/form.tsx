'use client'
import React, {useState} from 'react'
import { userAtom, isLoggedInAtom, isShowComponentAtom } from './jotai'
import { useAtom } from 'jotai'
// import { todoStore } from './jotai'



const Form = () => {
  // const [ cus,setUser] = useAtom(userAtom);
  const [isLoggedIn, setIsLoggedIn] = useAtom(isLoggedInAtom);
  const [, setUser] = useAtom(userAtom);
  const [show, setShow] = useAtom(isShowComponentAtom)
    const [username, setUsername] = useState("")
    const [password, setPassword] = useState("")

 const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault(); // Prevent default form submission

      
        const data = {username: username , password: password}
        console.log('Form Data:', data); // Log for demonstration

        try {
          const response = await fetch("http://localhost:8000/auth/login", {
            method: 'POST',
            credentials: "include", 
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify(data), // Send data as JSON
          });

          if (response.ok) {
            const result = await response.json();
            const x = {username: data.username, password:data.password}
            setUser(x); 
            setIsLoggedIn( !isLoggedIn) 
            // console.log(result, user, isLoggedIn)
            // console.log(todoStore.get userAtom, isLoggedInAtom);
          } else {
            console.error('Submission failed:', response.statusText);
            // Handle errors
          }
        } catch (error) {
          console.error('Error during submission:', error);
        }

      }

  
  
  return (

  <>
<aside className='flex flex-col text-white justify-center  h-165 '>
      <form onSubmit= {handleSubmit} className=' flex flex-col h-165 bg-teal-700 justify-center px-8 space-y-4'>
        
          <h1>De Trini List</h1>
          <h2>Log in</h2>

        <div className='flex flex-row gap-1 '>

            <label htmlFor="usename">username</label>
            <input type="text" id="username" name="username" value={username} onChange={(e)=>{setUsername(e.target.value)}}
            className='border pl-2 w-56 h-8 rounded-2xl'/>
        </div>
        <div className='flex  gap-1'>
            <label htmlFor="password">password</label>
            <input type="password" id="password" name="password" value={password} onChange={(e)=>{setPassword(e.target.value)}}
            className='border pl-2 w-56 h-8 rounded-2xl'/>
        </div>


        <button type="submit" className='border px-5 py-1.5 w-24'>Sign up</button>

        <p>Don&apos;t have an account?  <span onClick={()=>{setShow(!show)}} className='text-blue-500'>Sign in here?</span></p>
          {/* use span to toggle buttons between sign in  */}
      </form>
   


    </aside>
  </>
  )
}

export default Form
