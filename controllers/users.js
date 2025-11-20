




const User= require("../models/user.js")


module.exports.RenderSignup= (req,res)=>{
   res.render("users/signup.ejs")
 }



 module.exports.renderlogin = (req,res)=>{
          res.render("users/login.ejs")
        }




module.exports.usersignup= async(req,res, next)=>{
  
 try {
   console.log(req.body)
  const {username,email,password}= req.body;


    // Create a new User instance (not saving it yet)
    const newUser = new User({
      username,
       email 
      });


const  userRegister= await User.register(newUser,password)
  
req.login( userRegister, (err)=>{
    if(err){
     return   next(err);
    }
   
     req.flash("success","welcome to wonderlust");
       
     return  res.redirect("/listings");


})


  // req.flash("success","Welcome to wonderlust")
 
    
  //    res.redirect("/listings")
 } catch (e) {
  
  req.flash("error", e.message)

   res.redirect("/signup")
 }
   
}



//logout

module.exports.logout=(req,res,next)=>{
           req.logout((err)=>{
            if(err){
              return next(err)
            }

            req.flash("success","logged you out")

             res.redirect("/listings")
           });
         }








