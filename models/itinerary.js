// models/itinerary.js

const mongoose = require("mongoose");

const itinerarySchema = new mongoose.Schema({
    tripId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Trip"
    },

    days:[Object],

    hotels:[String],

    restaurants:[String],

    attractions:[String],

    hiddenGems:[String],

    travelTips:[String],

    packingList:[String],

    version:{
        type:Number,
        default:1
    }

},{timestamps:true});

module.exports=
mongoose.model("Itinerary",itinerarySchema);