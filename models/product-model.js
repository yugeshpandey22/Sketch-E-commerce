const mongoose = require('mongoose')

const productSchema = mongoose.Schema({
  image:String,
  name:String,
  price:Number,
  discount:{
    type:Number,
  }, 
     bgcolor:String,
    panecolor:String,
    textcolor:String
})


module.export =  mongoose.model("user",productSchema)