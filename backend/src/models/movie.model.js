const mongoose = require('mongoose');

const movieSchema = new mongoose.Schema({
    movie_name:{
        type:String,
        required:[true,"Movie name required"],
    },
    movie_url:{
        type:String,
        required:[true,"Movie link required"],
        
    },
    movie_description:{
        type:String,
        required:true
    }
},{
    timestamps:true
})

const movieModel = mongoose.model('movie',movieSchema);

module.exports = movieModel;