const mongoose= require("mongoose");

const initData= require("./data.js")
const Listing= require("../models/listing.js");
const { object } = require("joi");



   main().then(()=>{
    console.log("connected  to mongodb");

   }).catch(err=>{
    console.log(err)
   })

   async function main(){
    await mongoose.connect("mongodb://127.0.0.1:27017/wonderlust")
  }



    const initDb= async ()=>{

      // const userId = new ObjectId("507f191e810c19729de860ea"); 
            await Listing.deleteMany({})
      initData.data= initData.data.map((obj)=>({...obj, owner: "68e361f4aa0168c46419f62f"  }))

       
          await Listing.insertMany(initData.data)

           console.log("data wad initialized")
    }

    initDb();