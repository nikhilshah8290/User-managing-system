const express=require('express')
const app=express()
const path=require('path')
const usermodel=require('./mongo')


app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use(express.static(path.join(__dirname,"public")))
app.set("view engine","ejs")



app.get('/',(req,res)=>{
    res.render("index")
})

/*app.get('/read',(req,res)=>{
    res.render("read")
})
*/

//create
app.post('/create',async(req,res)=>{
   let {name ,email,image} = req.body

  const user = await usermodel.create({
    name,
    email,
    image
   })
   res.redirect("/read")

})

//read
app.get("/read",async(req,res)=>{
   let allusers= await usermodel.find()
res.render("read", { users: allusers })
})

//delete

app.get("/delete/:id",async(req,res)=>{
   let allusers= await usermodel.findOneAndDelete({_id:req.params.id})
res.redirect("/read")
})

app.get("/edit/:id",async(req,res)=>{
   let user = await usermodel.findOne({_id:req.params.id})
res.render("edit",{user})
})





module.exports=app