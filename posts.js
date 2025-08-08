const mongoose=require('mongoose');
const postsSchema= new mongoose.Schema({
    title:String,
    content:String,
    createdAt:{
       type:Date,
       default:Date.now
    }

});


module.exports= mongoose.model('Post',postsSchema);