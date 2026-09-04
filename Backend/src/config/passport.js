const passport = require('passport')
const CustomStrategy = require('passport-custom').Strategy
const userModel = require('../models/user.model')
const { OAuth2Client } = require('google-auth-library')

passport.use('google-token-strategy', new CustomStrategy(async (req, done) => {
    try {
        const { code, mobileNumber, redirect_uri } = req.body

        if (!code || !mobileNumber) {
            return done(new Error('Code and Mobile Number are required'), false)
        }

        const client = new OAuth2Client(
            process.env.GOOGLE_CLIENT_ID,
            process.env.GOOGLE_CLIENT_SECRET,
            redirect_uri || 'postmessage'
        )

        const { tokens } = await client.getToken({
            code: code
        })

        const ticket = await client.verifyIdToken({
            idToken: tokens.id_token,
            audience: process.env.GOOGLE_CLIENT_ID
        })
        const profile = ticket.getPayload()

        if (!profile || !profile.sub || !profile.email) {
            return done(new Error('Failed to retrieve user profile from Google'), false)
        }

        let user = await userModel.findOne({ 
            $or: [{ googleId: profile.sub }, { email: profile.email }] 
        })

        if (!user) {
            user = await userModel.create({
                googleId: profile.sub,
                name: profile.name || profile.email.split('@')[0],
                email: profile.email,
                picture: profile.picture,
                mobileNumber: mobileNumber
            })
        } else {
            let updated = false
            if (!user.googleId) { user.googleId = profile.sub; updated = true }
            if (!user.picture && profile.picture) { user.picture = profile.picture; updated = true }
            if (mobileNumber && user.mobileNumber !== mobileNumber) { user.mobileNumber = mobileNumber; updated = true }
            if (updated) await user.save()
        }

        return done(null, user)
    } catch (error) {
        console.error("Google Auth Strategy Error:", error)
        return done(error, false)
    }
}))