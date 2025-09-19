const UserModel = require("../Modles/user")
const jwt = require("jsonwebtoken")
const bcrypt = require("bcrypt")



exports.getall = async (req, res) => {
    try {
        const data = await UserModel.find()
        res.json(data)
    }
    catch (err) {
        res.json({ message: err })
    }
}

exports.createuser = async (req, res) => {
    const user = new UserModel({
        name: req.body.name,
        email: req.body.email,
        password: req.body.password
    })
    const hashUserpassword = await bcrypt.hash(user.password, 10);
    user.password = hashUserpassword;
    try {
        const data = await user.save()
        res.json(data)
    }

    catch (err) {
        res.json({ message: err })
    }
}

exports.Login = async (req, res) => {
    const { email, password } = req.body;

    try {
        const user = await UserModel.findOne({ email });
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }


        const isMatch =  await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Password not match" });
        }

        const token = jwt.sign(
            { email: user.email, id: user._id },
            "secret_key" )

        res.json({ user, token });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};