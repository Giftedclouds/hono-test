'use client'
import React ,{useState} from 'react'
import { userAtom,dataAtom } from './jotai';
// import { todoStore } from './jotai';
import { useAtom } from 'jotai';

const Todo = () => {
  const [title, setTitle] = useState('');
  const [user, ] = useAtom(userAtom)
  const [,setD] = useAtom(dataAtom)


    async function handleSubmit (event: React.FormEvent) {
      event.preventDefault();

        const data = { title, username: user?.username , password:user?.password}
        console.log('Form Data:', data); // Log for demonstration
        setTitle('')
        try {
          const response = await fetch("http://localhost:8000/crud", {
            method: 'POST',
            credentials: "include", 
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify(data), // Send data as JSON
          });
            if (response.ok) {
            const result = await response.json();
              setD(result)
              // console.log(d)
            console.log('Submission successful:', result);
            // Handle success, e.g., clear form, show message
          } else {
            console.error('Submission failed:', response.statusText);
            // Handle errors
          }
        } catch (error) {
          console.error('Error during submission:', error);
        }
    }


  return (
    <div className='flex h-full   text-white  '>
       <div className='flex flex-row justify-between w-full bg-teal-500   '>
       <form onSubmit={handleSubmit} className='flex  mt-4 space-x-1  '>
         <div>
          <label htmlFor="task" className='mx-2'>Task</label>
          <input type="text" name="title" id="title" value={title} onChange={(e) => setTitle(e.target.value)} 
          className='border pl-4 w-60 h-8 rounded-lg'/>
         </div>
          
          <button type='submit' className='border px-5 p-1 w-28 h-8 rounded-2xl ' >Add Task</button>
          
       </form>
        <div className='text-white mr-6 pt-4'>
          <h1>Trini Timing is a hell of ah thing</h1>
        </div>
       </div>

          
    </div>
  )
}

export default Todo
