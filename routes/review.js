const express = require("express");
const router = express.Router({ mergeParams: true });
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const { reviewSchema } = require("../schema.js");
const Review = require("../models/review.js");
const Listing = require("../models/listing.js");
const { isLoggedIn, isReviewAuthor, validateReview } = require("../middlewere.js");
const reviewController = require("../controllers/review.js");


// POST request for review

router.post("/", isLoggedIn, validateReview, wrapAsync(reviewController.createReview));

// Post Request for delete reviews

router.delete("/:reviewId", isLoggedIn, isReviewAuthor, wrapAsync(reviewController.destroyReview));

module.exports = router;