import nodemailer from 'nodemailer'
import dotenv from 'dotenv'

dotenv.config()

const transportService= nodemailer.createTestAccount({
    service  : "gmail",
    auth : {
        user : process.env.GMAIL_USER,
        pass : process.env.GMAIL_APP_PASSWORD
    }
}) 


export async function sendOTP(email, otp) {
    try {
        const mailOptions = {
            from : process.env.GMAIL_USER,
            to : email,
            subject : "Email Verification",
            html : `
                <div>
                    <p>Otp to register is : ${otp} </p>
                    <p> If you haven't asked for otp , kindly ignore this mail.</p>
                </div>
            `
        }

        await transportService.sendOTP(mailOptions)
        return {
            success : true,
            message : 'otp sent'
        }
    } catch (error) {
        return {
            success : true,
            message : 'otp failed!'
        }
    }
}

export async function verifyTransport(params) {
    try {
        
    } catch (error) {
        
    }
}