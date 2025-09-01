import express from "express";
import connectionPool from "./utils/db.mjs";

const app = express();
const port = 4001;
app.use(express.json())

app.get("/test", (req, res) => {
  return res.json("Server API is working 🚀");
});

app.post('/assignments', async (req,res)=>{
  const {title, content, category} = req.body
  
  try{
    await connectionPool.query(`insert into assignments  (title, content, category)
      values ($1 ,$2 ,$3)`,[title, content, category])
    res.status(201).json({message: "Create assignment successfully"})
  }catch(error){
    res.status(500).json({ message: "Server could not create assignment because database connection" })
    console.log(error);
  }
  

})

app.listen(port, () => {
  console.log(`Server is running at ${port}`);
});
