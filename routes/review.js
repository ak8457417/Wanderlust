const express = require("express");
const {reviewSchema} = require("../schema");
const {listingSchema} = require("../schema");
const Listing = require("../models/listing");
const wrapAsync = require("../utils/wrapAsync");
const Review = require('../models/review');
const ExpressError = require("../utils/ExpressError");
const router = express.Router({mergeParams: true});
const {validateReview, isLoggedIn, isAuthor} = require("../middleware");
const reviewController = require("../controllers/review");

// post route
router.post('/', isLoggedIn, validateReview, wrapAsync(reviewController.postReview))

// delete route
router.delete('/:reviewId', isLoggedIn, isAuthor, wrapAsync(reviewController.destroyReview))

module.exports = router;