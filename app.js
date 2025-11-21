
 if(process.env.NODE_ENV !="production"){
require('dotenv').config()
 }

// console.log(process.env.SECRET) 


const express= require('express');

 



const app= express();
const path = require("path");
const mongoose= require("mongoose");
const ExpressError= require("./utils/ExpressError.js");

const MyReview= require("./models/review.js")

  const session = require("express-session")
  const MongoStore = require("connect-mongo");
   const flash= require("connect-flash")


  const passport = require("passport");
const localStratergy= require("passport-local")
 const User= require("./models/user.js")

   const port= 8080;


  const dbUrl= process.env.ATLASDB_URL;




 main().then(()=>{
    console.log("connected  to mongodb");

   }).catch(err=>{
    console.log(err)
   })


  // "mongodb://127.0.0.1:27017/wonderlust"
   async function main(){
    await mongoose.connect(dbUrl)
  }


    const store= MongoStore.create({

      mongoUrl:dbUrl,


  touchAfter: 24*3600, // 24 hour update
     })


     store.on("error",(err)=>{
console.log("mongo session store error",err)
     })

const sessionOptions={
     store,
   secret:process.env.SECRET,
   resave:false,
   saveUninitialized: true,

   cookie :{
    expires:Date.now()+ 7*24*60*60*1000,
     maxAge: 7*24*60*60*1000,
     httpOnly:true
   }
};





app.use(session(sessionOptions));

 app.use(flash())


app.use(passport.initialize());
app.use(passport.session())
passport.use(new localStratergy(User.authenticate()))
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());





const ejsMate= require("ejs-mate")

 app.engine("ejs", ejsMate)
const methodOverride = require("method-override");
app.use(methodOverride("_method"));





const listings= require("./routes/listing.js")
 const reviews= require("./routes/review.js")

 app.use(express.urlencoded({extended: true}))
 app.use(express.static(path.join(__dirname,"/public")))

   // ejs ko set up ke liye  hai
 app.set("view engine","ejs");
app.set("views", path.join(__dirname,"views"))
 



//  app.get("/",(req,res)=>{
//     res.send("hi i a kishan kumar sahu")
// })



app.use((req,res,next)=>{

    res.locals.messagesSuccess=req.flash("success");
    
    res.locals.errormessage=req.flash("error");

    res.locals.currUser= req.user;
       next();
})

 





    // for sign up wala page ke liye hai 
const userRouter= require("./routes/user.js");
const { env } = require('process');



app.use("/listings",listings)
//        /listings/:id/reviews
app.use("/listings/:id/reviews", reviews)



app.use("/",userRouter)

app.all(/.*/,(req, res, next) => {  //  for pathn all random rought // this is regix
  next(new ExpressError(401, "Page not found"));
});


 // error handling
 app.use((err, req,res,next)=>{
   let {statusCode =500, message="some went wrong jii"}  = err;

    res.status(statusCode).render("listings/error.ejs",{message});

 })



app.listen(port,()=>{
    console.log(`server is started port on : ${port}`)
})


  