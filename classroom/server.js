const express = require('express');
const app = express();
const users = require('./routes/user')
const posts = require('./routes/post')
const session = require('express-session');
const flash = require('connect-flash');
const path = require("path");

app.use('views', express.static(path.join(__dirname, 'views')));
app.set('view engine', 'ejs');

const sessionOptions = {
    secret: "mysupersecretstring",
    resave: false,
    saveUninitialized: true
}

app.use(session(sessionOptions));
app.use(flash());

app.listen(3000, () => {
    console.log(`Server started on port 3000`);
})

// app.get('/test', (req, res) => {
//     res.send('test successful')
// })
//
// app.get('/reqCount', (req, res) => {
//     if (req.session.count) {
//         req.session.count++;
//     } else {
//         req.session.count = 1;
//     }
//     res.send(`you sent a request ${req.session.count} times`)
// })

app.get('/register', (req, res) => {
    let { name='anonymous' } = req.query;
    req.session.name = name

    if (name === 'anonymous') {
        req.flash('error', 'User not registered')
    } else {
        req.flash('success', 'Register successfully')
    }
    res.redirect('/hello')
})

app.get('/hello', (req, res) => {
    res.locals.success = req.flash('success')
    res.locals.error = req.flash('error')
    res.render('page.signup.ejs', { name : req.session.name });
})