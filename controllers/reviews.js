

const Listing = require("../models/listing.js");
  const {reviewSchema} = require("../schema.js") // for rating
const MyReview= require("../models/review.js");




module.exports.reviewpost = async(req,res)=>{

      const {id}= req.params;

      console.log(id)

        const {rating,comment}=  req.body.review;
        console.log(rating)
        console.log(comment)

   const newReview = new MyReview(req.body.review);

     newReview.author= req.user._id;
 const listing = await Listing.findById(id);

listing.reviews.push(newReview);
// reviews=> linstings.js me hai 
  await newReview.save();
  await listing.save();

req.flash("success","new reviews created!!");
    res.redirect(`/listings/${id}`)

}




module.exports.destroyreview = async(req,res)=>{

  const {id , reviewId} = req.params;
        await Listing.findByIdAndUpdate(id,{$pull: {reviews: reviewId } })
  await   MyReview.findByIdAndDelete(reviewId)
 req.flash("success","reviews Deleted!!");
   res.redirect(`/listings/${id}`)

}



