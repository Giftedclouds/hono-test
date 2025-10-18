import { Hono } from "hono"
import {UserModel,TaskModel} from "../mongodb/mongodb.schema"
import {v4 as uuidv4} from 'uuid'



 const crud = new Hono()


  // get all items
  crud.get("/crud", async (c) => {
    // await dbconnect()
   const task = await TaskModel.find()
    return c.json({task}, 200)
  });

   crud.get("/crud/:username", async (c) => {
    
    const {username} =  c.req.param()
    try {
        const user = await UserModel.find({username: username}).lean() 
        const userTasks = await TaskModel.find({userId: user[0]?._id}).lean()

        return c.json({userTasks}, 200)
    } catch (error) {
        return c.json({ message: 'Error finding Tasks', error }, 500);

    }
  
  });

  // create an item
  crud.post("/crud", async (c) => {
    // await dbconnect()
    const data = await c.req.json();
    const user = await UserModel.find({ username: data.username }).lean();
    const taskUuid = uuidv4();
    const newTask = new TaskModel({ taskId: taskUuid , title: data.title , userId: user[0]?._id, completed: false });

    if (user) { 
      try {
         await newTask.save();
       return c.json({ message: 'Task created', user: newTask }, 201);
      } catch (error) {
        return c.json({ message: 'Error creating task', error }, 500);
      }
     
     }
 
  });


crud.put("/crud",async (c) => {
  const data = await c.req.json();
  
 
    try {
      
    // const user = await UserModel.find({ _id: data._id }).lean();

    const task = await TaskModel.updateOne(
    // { userId: user[0]._id },
    { taskId: data.taskId},
    { $set: { title: data.title }}  ).lean();

     return c.json({ message: 'Task Updated',  task }, 201);


    } catch (error) {
       return c.json({ message: 'Error updating task', error }, 500);
    }
  
})



crud.delete("/crud/deleteOne/:taskId", async (c) => {
  const {taskId} =  c.req.param();
  try {
   
    const task = await TaskModel.deleteOne({ taskId: taskId }).lean();
    return c.json({ message: 'Task Deleted' }, 200);
  } catch (error) {
       return c.json({ message: 'Error deleting task', error }, 500);

  }
} )

crud.delete("/crud/deleteAll/:userId", async (c) => {
  const {userId} =  c.req.param();
  try {
   
    const task = await TaskModel.deleteMany({ userId: userId }).lean();
    return c.json({ message: 'Task Deleted' }, 200);
  } catch (error) {
       return c.json({ message: 'Error deleting task', error }, 500);

  }
} )

export default crud