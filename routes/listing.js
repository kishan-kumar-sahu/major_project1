const express= require("express");

 const router= express.Router();
 const {listingSchema} = require("../schema.js")
  const {reviewSchema} = require("../schema.js") // for rating
const ExpressError= require("../utils/ExpressError.js");
const passport= require("passport")
const Listing= require("../models/listing.js");
const { isloggedIn } = require("../middleware.js");

  const {isowner} = require("../middleware.js")
 const listingsControllers = require("../controllers/listings.js");

const {storage} =require("../cloudConfig.js")

    const multer  = require('multer')
 const upload = multer({storage })
   
 
  //  validate middleware (sserver side )
 const validateListing= (req,res,next)=>{
  
        let {error}= listingSchema.validate(req.body);

        if(error){
          throw new ExpressError(401, error.message)
        } else{
          next();
        }

  }
 



router.get("/" ,listingsControllers.index) 




         //updata route  // edit route  // yaha  se
       router.get('/:id/edit',    isloggedIn, listingsControllers.editlistings )


    // form route (must be before "/listings/:id")


        // new Route
    router.get("/new",  isloggedIn, listingsControllers.newlistings )
    

              // show route      
       router.get("/:id", isloggedIn , listingsControllers.showlistings)
      

           // update 
    router.put("/:id",  isowner, validateListing,  upload.single('image'), listingsControllers.putlistings)    // yaha tak hai update route



//  Delete route
router.delete("/:id", isowner, isloggedIn, listingsControllers.distroyListings)





 router.post("/",  isloggedIn,   upload.single('image'), listingsControllers.updateListings );
           
// router.post("/", upload.single('image'),(req,res)=>{
//   res.send(req.file)
// });





module.exports= router;