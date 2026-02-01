const mongoose = require('mongoose');
const Schema = mongoose.Schema;

//create geolocation shcema
const GeoSchema = new Schema({
    type:{
        type:String,
        default:"Point"
    },
    coordinates:{
        type:[Number],
        index:"2dsphere"
    }
});


//create Schema and models

const apiShcema = new Schema({
    name:{
        type:String,
        required:[true,'Name is required']
    },
    rank:{
        type:String
    },
    available:{
        type:Boolean,
        default:false
    },
    geometry:GeoSchema

});

const apiModel =mongoose.model('apiModel',apiShcema);

module.exports = apiModel;