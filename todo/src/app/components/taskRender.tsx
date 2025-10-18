import React, { useState, useEffect } from "react";
import {  isLoggedInAtom, userAtom,dataAtom,isEditAtom} from "./jotai";
import { useAtom } from "jotai";




type Task = {
  _id: string;
  title: string;
  taskId:string;
};

const TaskRender = () => {
  const [tasks, setTasks] = useState<React.ReactNode>([]);
  const [, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isLoggedIn,] = useAtom(isLoggedInAtom);
  const [user, ] = useAtom(userAtom);
  const [d,setD] = useAtom(dataAtom)
  const [edit, setEdit] = useAtom(isEditAtom)
  // const [taskArray,setTaskArray] = useAtom(taskArrayAtom)

  useEffect(() => {
    if (isLoggedIn || d ) {
      fetchTasks();
      console.log("Fetching tasks for user:", user?.username);
    } 
  }, [isLoggedIn,d]);


  //render task
   async function fetchTasks() {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch(`http://localhost:8000/crud/${user?.username}`, {
        method: "GET",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
      });

      if (!res.ok) throw new Error(`HTTP ${res.status}`);

      const data = await res.json();
      

      if (Array.isArray(data)) {
        setTasks(taskList(data));
       
      } else if (Array.isArray(data.userTasks)) {
        setTasks(data.userTasks);
      } else {
        console.error("Unexpected response:", data);
        setTasks([]);
      }
    } catch (err) {
      console.error(err);
      setError("Failed to fetch tasks");
      setTasks([]);
    } 
  }

 


      
      
    function taskList(task: Task[] ): React.ReactNode {
      if (!task) return null;

      return (
        <ul  className=" text-white flex flex-row-reverse flex-wrap" >
          {task.map((t) => (
            <li key={t.taskId} id={t.taskId}  className="space-x-2 flex justify-between border rounded-2xl px-4 py-2 m-2 w-75 bg-teal-500"> 
              <div className="flex justify-between ">
                <input type="checkbox" name="" id="" />
                <p className="ml-1" onClick={()=>{setEdit(!edit)}} >{edit? "" : t.title} </p> {edit ? editTask() : '📝'}
              </div>

                <div>
                  {edit? "" : ` <span className="bg-teal-100 rounded-2xl p-1 " onClick=${handleDelete} >❌</span>`}
                </div>
            </li>
          ))}
        </ul>
      );
    }

//update task
  const [title, setTitle] = useState('');
   
      async function handleUpdate (event: React.MouseEvent<HTMLButtonElement>) {
        event.preventDefault();
          setEdit(!edit)
        //  const li = event.currentTarget.closest('li') as HTMLLIElement | null
         const li = event.currentTarget.closest('li') as HTMLLIElement | null
         const taskid = li?.id ?? ''
            // console.log(taskid)
          const data = { taskId: taskid, title ,username: user?.username , password:user?.password}
          // console.log('Form Data:', data); 
          setTitle('')
          try {
            const response = await fetch("http://localhost:8000/crud", {
              method: 'PUT',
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

      function editTask(): React.ReactNode {
        return (
          <div>
            <form >
                
                <input type="text" name="title" id="title" value={title} onChange={(e) => setTitle(e.target.value)} 
                className='border pl-4 w-40 h-8 rounded-lg'/>
                <button onClick={handleUpdate} >✅</button>
                <button  onClick={()=>{setEdit(!edit)}}>❌</button>
                </form>
          </div>
        )
      }
      
  


//  delete task
   
      async function handleDelete (event: React.MouseEvent<HTMLButtonElement>) {
        event.preventDefault();
          setEdit(!edit)
         const li = event.currentTarget.closest('li') as HTMLLIElement | null
         const taskid = li?.id ?? ''
            console.log(taskid)
          const data = { username: user?.username , password:user?.password}
          console.log('Form Data:', data); // Log for demonstration
          // setTitle('')
          try {
            const response = await fetch(`http://localhost:8000/crud/deleteOne/${taskid}`, {
              method: 'DELETE',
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
    <div className="w-full text-white bg-slate-700 h-full">
   {tasks}
    </div>
  );
};



export default TaskRender;

  //  {error && <p className="text-red-500">{error}</p>}
    //   <ul  className=" text-white flex flex-row-reverse flex-wrap" >
    //     {tasks.map((t) => (
    //       <li key={t.taskId} id={t.taskId}  className="space-x-2 flex justify-between border rounded-2xl px-4 py-2 m-2 w-75 bg-teal-500"> 
    //         <div className="flex justify-between ">
    //           <input type="checkbox" name="" id="" />
    //           <p className="ml-1" onClick={()=>{setEdit(!edit)}} >{edit? "" : t.title} </p>{display()}
    //         </div>

    //           <div>
    //             {edit? "" : x()}
    //           </div>
    //       </li>
    //     ))}
    //   </ul>