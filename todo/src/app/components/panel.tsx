'use client'
import React from 'react'
import Form from './form'
import Todo from './todo'
import TaskRender from './taskRender'
import { isLoggedInAtom,isShowComponentAtom, isSignUpAtom } from './jotai'
import { useAtom } from 'jotai'
import Account from './account'
import SignUp from './signup'



function Panel() {
  const [isLoggedIn,] = useAtom(isLoggedInAtom);
  const [show,] = useAtom(isShowComponentAtom)
  const [isSignUp] = useAtom(isSignUpAtom)

  function display (){
    return isLoggedIn ? <Account/> :
            isSignUp ? <Account/> :
            show ? <SignUp/> :
            <Form/> 
  }
      

  return (

    <div className='grid grid-flow-col grid-rows-4 grid-cols-5  gap-1 h-180 w-screen '>
     <div className=' row-span-4 col-span-1 '>
      
      {display()}
     </div>
      <div className='row-span-1 col-span-4 m-0'>
       <Todo /> 
      </div>
     <div className='row-span-3 col-span-4 text-white'>
      {isLoggedIn? <TaskRender/> : 'Please sign in to see task'}
     
      </div>
     
      

    </div>
  )
}

export default Panel
