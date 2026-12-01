require("dotenv").config()
const connectDB = require("../config/db.js")
const bcrypt = require("bcryptjs");
const mongoose = require("mongoose")
const User = require("../models/User.js")


const createAdmin = async() => {
    // A problem with this code is that you hash the password before checking if user already exist.
    // Next time confirm / perform neccessary checks before carrying out costly operation.
    const hashedPassword = await bcrypt.hash(process.env.ADMIN_PASSWORD, 10)
    const admin = new User({
        username: process.env.ADMIN_USERNAME,
        email: process.env.ADMIN_EMAIL,
        password: hashedPassword,
    })

    const result = await User.findOne({email: admin.email })
    if (!result) {
        const saved = await admin.save()
        console.log(`Admin ${saved.username} created`)
    }else {
        console.log("Admin already exist!")
    }
}


const runScript = async() => {
    let execStatus;
    try {
        await connectDB()
        await createAdmin()
        execStatus = 0
    }catch (error) {
        console.error(error.message)
        execStatus = 1
    }finally {
        await mongoose.disconnect()
        process.exit(execStatus)
    }
}

runScript()
