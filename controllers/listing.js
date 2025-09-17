const Listing = require('../models/Listing');

module.exports.index = async (req, res) => {
    const allListings = await Listing.find({})
    res.render("listings/index.ejs", { allListings })
}

module.exports.newForm = (req, res) => {
    res.render("listings/new.ejs")
}

module.exports.create = async (req, res, next) => {
    let listing = req.body.listing;
    const newListing = new Listing(listing)
    newListing.owner = req.user._id
    await newListing.save()
    req.flash('success', 'Successfully created listing')
    res.redirect("/listings")
}

module.exports.show = async (req, res) => {
    const {id} = req.params;
    const listing = await Listing.findById(id).populate({path: "reviews", populate: {path: "author"}}).populate("owner")
    if (!listing) {
        req.flash('error', 'No listings found.');
        res.redirect('/listings')
    }
    res.render("listings/show.ejs", { listing })
}

module.exports.edit = async (req, res) => {
    const {id} = req.params;
    const listing = await Listing.findById(id)
    if (!listing) {
        req.flash('error', 'No listings found.');
        res.redirect('/listings')
    }
    res.render("listings/edit.ejs", { listing })
}

module.exports.update = async (req, res) => {
    const {id} = req.params;

    await Listing.findByIdAndUpdate(id, {...req.body.listing})

    req.flash('success', 'Successfully updated listing')
    res.redirect(`/listings/${id}`)
}

module.exports.destroy = async (req, res) => {
    const {id} = req.params;
    let deletedListing = await Listing.findByIdAndDelete(id)
    console.log(deletedListing)
    req.flash('success', 'Successfully deleted listing')
    res.redirect("/listings")
}