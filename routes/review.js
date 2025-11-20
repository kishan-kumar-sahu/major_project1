const express= require("express");
 const router= express.Router({ mergeParams: true });
const MyReview= require("../models/review.js")

const {listingSchema} = require("../schema.js")
  const {reviewSchema} = require("../schema.js") // for rating
const Listing= require("../models/listing.js")
const ExpressError= require("../utils/ExpressError.js");
const { isloggedIn } = require("../middleware.js");
 const {isReviewother}= require("../middleware.js")

  const validateReview= (req,res,next)=>{

   const {error} = reviewSchema.validate(req.body) 

   if(error){
     throw new ExpressError(401, error.message)
   } else{
     next();
   }

      
  }            


    const reviewControllers= require("../controllers/reviews.js")

   // for reviews route
  // /listings/:id/reviews
router.post("/", isloggedIn, validateReview , reviewControllers.reviewpost)

// for delete reviews route
// /listings/:id/reviews/:reviewId
router.delete("/:reviewId", isReviewother ,reviewControllers.destroyreview )


 
module.exports= router;