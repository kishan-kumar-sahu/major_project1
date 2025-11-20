const Joi = require("joi");

const listingSchema = Joi.object({
  title: Joi.string().min(4)
    .pattern(/^[A-Za-z\s]+$/)
    .required()
    .messages({
      "string.pattern.base": "Title must contain letters only",
      "string.empty": "Title is required"
    }),

  description: Joi.string().min(5).max(200)
    
    .required()
    .messages({
      "string.pattern.base": "Description must contain letters only",
      "string.empty": "Description is required"
    }),

  // image: Joi.string()
  //   .uri()
  //   .required()
  //   .messages({
  //     "string.uri": "Image must be a valid URL",
  //     "string.empty": "Image URL is required"
  //   }),

  price: Joi.number()
    .min(0)
    .required()
    .messages({
      "number.base": "Price must be a number",
      "number.min": "Price cannot be negative",
      "any.required": "Price is required"
    }),

  location: Joi.string()
    .pattern(/^[A-Za-z\s]+$/)
    .required()
    .messages({
      "string.pattern.base": "Location must contain letters only",
      "string.empty": "Location is required"
    }),

  country: Joi.string()
    .pattern(/^[A-Za-z\s]+$/)
    .required()
    .messages({
      "string.pattern.base": "Country must contain letters only",
      "string.empty": "Country is required"
    })
});

module.exports = { listingSchema };






    // rating ke liye ek schema banaate hai 
     // review route ke lye


  module.exports.reviewSchema= Joi.object({
 review: Joi.object({

   rating: Joi.number().required().min(1).max(5),
   comment: Joi.string().required()

  }).required()
  })




