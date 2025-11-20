const express= require("express");

  const passport= require("passport")
 const router= express.Router();
const User= require("../models/user.js")


 const controllersUser= require("../controllers/users.js")



 router.get("/signup",controllersUser.RenderSignup )



router.post("/signup",  controllersUser.usersignup)


            // for login page

     router.get("/login",  controllersUser.renderlogin)


      router.post("/login", passport.authenticate("local",{failureRedirect: "/login" , failureFlash: true}), (req,res)=>{


       
          req.flash( "success","welcome to wonderlust!!  you are loged in ");
                res.redirect("/listings")
         const {username, password} =req.body;
          console.log(username, password)

        })


         router.get("/logout", controllersUser.logout);

 module.exports =router;