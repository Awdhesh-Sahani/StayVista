const Joi = require("joi");

const imageSchema = Joi.object({
    filename: Joi.string().allow("", null),
    url: Joi.string().allow("", null)

});


module.exports.listingSchema = Joi.object({
    listing: Joi.object({
        title: Joi.string().trim().required(),
        description: Joi.string().trim().required(),
        location: Joi.string().trim().required(),
        country: Joi.string().trim().required(),
        price: Joi.number().required().min(0),
        image: imageSchema.optional(),
    }).required()
}).required();

module.exports.reviewSchema = Joi.object({
    review: Joi.object({
        rating: Joi.number().integer().required().greater(0).max(5),
        comment: Joi.string().trim().required(),
    }).required(),
}).required();