 
  const Listing = require("./models/listing.js")
  const Review = require("./models/review.js")

module.exports.isloggedIn=(req,res,next)=>{
    
   
  if(!req.isAuthenticated()){
    req.flash("error","You must be logged in to creates Listing");
   return   res.redirect("/login")
  }
   next();
}



module.exports.isowner=async(req,res,next)=>{

     const {id}   = req.params;
     const listing=    await  Listing.findById(id);
    
             if(!listing.owner._id.equals(res.locals.currUser._id)){
               req.flash("error" ," your are not owner of this listings ");

                return  res.redirect(`/listings/${id}`)
             }
              next();

}


module.exports.isReviewother=async(req,res,next)=>{

     const { id,reviewId}   = req.params;
     const review=    await  Review.findById(reviewId);
    
             if(!review.author._id.equals(res.locals.currUser._id)){
               req.flash("error" ," your are not  author of this review ");

                return  res.redirect(`/listings/${id}`)
             }
              next();

}