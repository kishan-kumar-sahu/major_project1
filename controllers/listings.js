 
const Listing= require("../models/listing.js")
 const {listingSchema} = require("../schema.js")
const ExpressError= require("../utils/ExpressError.js");



module.exports.index= async(req,res)=>{

  let allListings=  await Listing.find({})
  
  res.render("listings/index.ejs",{allListings})


}



module.exports.editlistings= async(req,res,next)=>{
              
     try {
           let { id } = req.params;
       const listing = await Listing.findById(id);

         if(!listing){

              req.flash("error","Listing your requested for does not esixt");
                return res.redirect("/listings"); // ✅ return here
            }

          
         res.render("listings/edit.ejs" ,{listing})
     } catch (err) {
      
       next(err)
     }


    }





    module.exports.newlistings= (req,res)=>{
    

res.render("listings/news.ejs")
    
      }
 





  module.exports.showlistings= async(req,res)=>{
        
           let {id}= req.params;
        
            let listing= await Listing.findById(id).populate({ path:"reviews" ,populate :{path:"author"}}).populate("owner");
  
              if(!listing){
  
                req.flash("error","Listing your requested for does not esixt");
                  return res.redirect("/listings"); // ✅ return here
              }
  
            res.render("listings/show.ejs",{listing})
                  }


               // edit route
       module.exports.putlistings= async(req,res, next)=>{
         
            try {

                  let url= req.file.path;
                  let filename= req.file.filename;


                let { id } = req.params;
            
           let { title, description,image, price, location, country } = req.body;
       
               await Listing.findByIdAndUpdate(id,{
                 title, 
               description, 

                image: {
                  url , 
                   filename 
                     
               },
              //      image: {
              //      filename: "listingimage", // fixed name
              //      url: image                // from input
              //  },
                price, 
                  location,
                    country,
               })


       req.flash("success","Listing updated!!");
                res.redirect("/listings");
            } catch (err) {
             
              next(err)
            }
           }           


     module.exports.distroyListings= async(req,res,next)=>{
     
               try {
                    const {id}= req.params;
     
                 await Listing.findByIdAndDelete(id)
        req.flash("success"," Listing Deleted!!!");
                 res.redirect("/listings");  
               } catch (err) {
                   next(err)
               }
     }      



  module.exports.updateListings= async (req, res, next) => {
    try {

  const url = req.file.path;
  const filename= req.file.filename;
          
console.log(url );
 console.log(filename)


      // Validate request body with Joi
      const { error ,value} = listingSchema.validate(req.body);
  
      console.log(value)
      if (error) {
        // Validation failed → throw error
        throw new ExpressError(400, error.message);
      }
  
      // Destructure validated values
      const { title, description, image, price, location, country  } =req.body;
  
      const owner=  req.user;
             
      // Save to DB
      await Listing.insertMany([
        {
          title,
          description,
           image: {   url, filename },
          // image: { filename: "listingimage", url: image },
          price,
          location,
          country,
          owner
        }
      ]);
  
  // yaha se
  
    req.flash("success","new Listing created!!");
  // yaha tak
  
      // Redirect after success
      res.redirect("/listings");
    } catch (err) {
      next(err);
    }
  }