const User = require('../models/userModel')
const { z, ZodAny } = require('zod')
const bcrypt = require('bcryptjs')
const jwt = require("jsonwebtoken")


const signupBody = z.object({
    name: z.string().min(3),
    email: z.string().email(),
    password: z.string().min(4),
    role: z.enum(['customer', 'owner']).optional(),
    phone: z.string().optional()
})

const signupController = async (req, res) => {
    const result = signupBody.safeParse(req.body);

    if(!result.success){
        return res.status(400).json({
            "success": false,
            "data": null,
            "error": "INVALID_REQUEST"
        });
    }

    const { name, email, password, role = 'customer', phone } = result.data;

    const existingUser = await User.findOne({email})

    if (existingUser) {
        return res.status(400).json({
            "success": false,
            "data": null,
            "error": "EMAIL_ALREADY_EXISTS"
        })
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
        name,
        email,
        password: hashedPassword,
        role,
        phone,
    })

    res.status(201).json({
        success: true,
        "data": {
            "id": user.id,
            "name": user.name,
            "email": user.email,
            "role": user.role,
            "phone": user.phone
        },
        error: null
    })

}


const loginBody = z.object({
    email: z.string().email(),
    password: z.string().min(3)
})

const loginController = async (req, res) => {
    const result = loginBody.safeParse(req.body);

    if(!result.success){
        return res.status(400).json({
            success: false,
            data: null,
            error: "INVALID_REQUEST"
        })
    }

    const {email, password} = result.data;

    const existingUser = await User.findOne({ email })

    if(!existingUser){
        return res.status(401).json({
            "success": false,
            data: null,
            error: "INVALID_CREDENTIALS"
        })
    }

    const isMatch = await bcrypt.compare(password, existingUser.password);
    if (!isMatch){
        return res.status(401).json({
            "success": false,
            "data": null,
            "error": "INVALID_CREDENTIALS"
        })
    }

    const token = jwt.sign(
        { 
            userId: existingUser.id, 
            role: existingUser.role 
        },
            process.env.JWT_SECRET,
        );

    res.status(200).json({
        "success": true,
        "data": {
            "token": token,
            "user": {
                "id": existingUser.id,
                "name": existingUser.name,
                "email": existingUser.email,
                "role": existingUser.role
            }
        },
    "error": null
    })
}


module.exports = {
    signupController,
    loginController
};