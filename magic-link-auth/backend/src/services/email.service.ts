import nodemailer from "nodemailer";

//connection config
//sender us 
const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,                  // kaha
    port: Number(process.env.SMPT_PORT),          // konse mail server par connect karna hai
    auth: {
        user: process.env.SMTP_USER,              // kis username/pass se login karna hai
        pass: process.env.SMTP_PASS,
    },
});


//in this function the format of email is given that will be recieved on the user's end
export async function  sendMagicLinkEmail(to: string, link: string) {
    await transporter.sendMail({
        from: '"Auth App" <no-reply@example.com>',
        to, 
        subject: 'Your login link',
        text: `Click here to sign in: ${link}`,
        html: `<p>Click here to sign in:</p><p><a href="${link}">${link}</a></p>`,
    });
}