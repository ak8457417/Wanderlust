const express = require('express')
const wrapAsync = require("../utils/wrapAsync");
const Listing = require("../models/listing");
const {listingSchema} = require("../schema");
const ExpressError = require("../utils/ExpressError");
const {isLoggedIn, isOwner, validateListing} = require("../middleware");
const router = express.Router()
const listingController = require("../controllers/listing");


// index route
router.get('/', wrapAsync(listingController.index))

// new route
router.get('/new', isLoggedIn, listingController.newForm)

// create route
// app.post('/listings', async (req, res, next) => {
//     try {
//         // let {title, description, image, price, country, location} = req.body;
//         let listing = req.body.listing;
//         const newListing = new Listing(listing)
//         await newListing.save()
//         res.redirect("/listings")
//     } catch (error) {
//         next(error)
//     }
// })
router.post('/', validateListing, wrapAsync(listingController.create))

// show route
router.get('/:id', wrapAsync(listingController.show))

// edit route
router.get('/:id/edit', isLoggedIn, isOwner, wrapAsync(listingController.edit))

// update route
router.put('/:id', isOwner, validateListing, wrapAsync(listingController.update))

// delete route
router.delete('/:id', isLoggedIn, isOwner, wrapAsync(listingController.destroy))

module.exports = router;