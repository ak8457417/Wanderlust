const joi = require('joi')

module.exports.listingSchema = joi.object({
    listing : joi.object({
        title : joi.string().required(),
        description : joi.string().required(),
        location : joi.string().required(),
        price : joi.number().required().min(0),
        country : joi.string().min(3).max(50).required(),
        image : joi.string().required(),
    }).required(),
})

module.exports.reviewSchema = joi.object({
    review : joi.object({
        rating : joi.number().required().max(5).min(1),
        comment : joi.string().required(),
    }).required(),
})