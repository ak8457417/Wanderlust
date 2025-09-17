const express = require('express');
const app = express();
const mongoose = require('mongoose');
const Listing = require('./models/listing');
const path = require('path');
const methodOverride = require('method-override');
const ejsMate = require('ejs-mate');
const wrapAsync = require('./utils/wrapAsync');
const ExpressError = require('./utils/ExpressError');
const {listingSchema, reviewSchema} = require('./schema.js');
const Review = require('./models/review');
const flash = require('connect-flash');
const passport = require('passport');
const LocalStrategy = require('passport-local').Strategy;
const User = require('./models/user');

const listingsRouter = require('./routes/listing.js');
const reviewsRouter = require('./routes/review.js');
const userRouter = require('./routes/user.js');

const { isLoggedIn, saveRedirectUrl } = require('./middleware');
app.use('views', express.static(path.join(__dirname, 'views')));
app.set('view engine', 'ejs');
app.use(express.urlencoded({extended: true}));
app.use(methodOverride("_method"));
app.engine('ejs', ejsMate);
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));

const session = require('express-session');
const sessionOptions = {
    secret: 'mysupersecretcode',
    resave: false,
    saveUninitialized: true,
    cookie: {
        expiresIn: Date.now() + 7*24*60*60*1000,
        maxAge: 7*24*60*60*1000,
        httpOnly: true,
    }
}

app.use(session(sessionOptions));
app.use(flash())

app.use(passport.initialize());
app.use(passport.session());

passport.use(new LocalStrategy(User.authenticate())); // Fixed method name

passport.serializeUser(User.serializeUser()); // Fixed typo
passport.deserializeUser(User.deserializeUser()); // Fixed typo

app.listen(4000, () => {
    console.log('Server is running on port 4000');
})

main()
    .then(() => console.log('Connected to MongoDB'))
    .catch(err => console.log(err));

async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/wanderlust');
}

app.get('/', (req, res) => {
    res.send('Hi, I am root');
})

app.use(( req, res, next) => {
    res.locals.success = req.flash('success');
    res.locals.error = req.flash('error');
    res.locals.currUser = req.user;
    next();
})

// app.get('/demouser', async (req, res) => {
//     let fakeUser = new User({
//         email: 'student@gmail.com',
//         username: 'demox-student'
//     })
//
//     let registeredUser = await User.register(fakeUser, 'helloworld')
//     res.send(registeredUser)
// })

app.use('/listings', listingsRouter);
app.use('/listings/:id/reviews', reviewsRouter)
app.use('/', userRouter);

// app.get('/testListing', async (req, res) => {
//     let sampleListing = new Listing({
//         title: 'Solitaire',
//         description: 'Into the nature',
//         image: 'https://images.unsplash.com/photo-1505682634904-d7c8d95cdc50?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=1350&q=80',
//         price: 1200,
//         location: 'Gold Valley, London',
//         country: 'UK'
//     })
//
//     await sampleListing.save();
//     console.log("sample was saved")
//     res.send('successfully test listing')
// })

app.all('*', (req, res, next) => {
    next(new ExpressError(404, 'Page Not Found'))
})

app.use((err, req, res, next) => {
    let {status = 500, message = "some error occurred"} = err;
    res.render('listings/error.ejs', { err })
})