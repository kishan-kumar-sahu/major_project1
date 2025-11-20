
const { ref } = require("joi");
const mongoose= require("mongoose")
const {Schema}= require("mongoose")
const MyReview= require("./review.js")
 const listingSchema= new mongoose.Schema({


    title :{
        type: String,
    },
    description :{
    type: String
    },

    image: {
    filename: String,
    url: String
  },
   // image :{
   //  default:"https://media.istockphoto.com/id/471926619/photo/moraine-lake-at-sunrise-banff-national-park-canada.jpg?s=612x612&w=0&k=20&c=mujiCtVk5QA697SD3d8V8BGmd91-8HlxCNHkolEA0Bo=",
   //  type: String,
   //   set: (v)=> v===" "? "https://media.istockphoto.com/id/471926619/photo/moraine-lake-at-sunrise-banff-national-park-canada.jpg?s=612x612&w=0&k=20&c=mujiCtVk5QA697SD3d8V8BGmd91-8HlxCNHkolEA0Bo=" : v, 
   // } ,

   price :{
    type: Number,
   },
   location :{
     type : String
   },

country :{
   type: String 
},

reviews:[
   {
      type:Schema.Types.ObjectId,
       ref:"Review"
   },
],

owner:{
 type:Schema.Types.ObjectId,
 ref:"User"  
},

});
 
              // i wan to delete listings using mongoose middleware
            // yaha se
  listingSchema.post("findOneAndDelete",async(listing)=>{

     if(listing.reviews.length){
        let result= await MyReview.deleteMany({_id:{$in:listing.reviews }})


        console.log(result);
     }
  

  })

    // yaha tk



 const Listing=mongoose.model("Listing",listingSchema)

 module.exports = Listing;








