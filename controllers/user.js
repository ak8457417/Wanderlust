const User = require('../models/user');

module.exports.signupGet = (req, res) => {
    res.render('users/signup/signup.ejs');
}

module.exports.signupPost = async (req, res, next) => {
    try {
        let {email, username, password} = req.body;
        let newUser = new User({email, username})
        const registeredUser = await User.register(newUser, password)
        console.log(registeredUser)
        req.login(registeredUser, (err) => {
            if (err) {
                return next(err);
            }
            req.flash('success', 'Registered new user successfully');
            res.redirect('/listings');
        })
    } catch (err) {
        req.flash('error', err.message);
        console.log(err);
        res.redirect('/signup');
    }
}

module.exports.loginGet = async (req, res) => {
    res.render('users/login/login.ejs');
}

module.exports.loginPost = async (req, res) => {
    req.flash("success", "Login successfully");

    let redirectUrl = res.locals.redirectUrl || '/listings';
    res.redirect(redirectUrl);
}

module.exports.logout = (req, res, next) => {
    req.logout((err) => {
        if (err) {
            return next(err);
        }
        req.flash('success', 'Logout successfully');
        res.redirect('/listings');
    });
}