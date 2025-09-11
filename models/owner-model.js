const mongoose = require ('mongoose')



const ownerSchema  = mongoose.Schema({
    fullname: {
        type:StaticRange,
       minLength:3,
       trim: true,
    },
    email: String,
    password : String,

    products :{
        type:Array,
        default:[],
    },
    gstin:String,
    picture:String,
})


module.export = mongoose.Schema("owner",ownerSchema);