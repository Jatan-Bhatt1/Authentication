import nodemailer from 'nodemailer'
import bcryptjs from 'bcryptjs';
import User from '@/models/userModel';

export const sendEmail = async({email,emailType,userId}:any) => {
  try{

    // mail configuration !
    const hashedToken = await bcryptjs.hash(userId.toString(), 10)
    let link = '';
    let subject = '';
    let actionText = '';
    if (emailType === 'VERIFY') {
      await User.findByIdAndUpdate(userId, {
        verifyToken: hashedToken,
        verifyTokenExpiry: Date.now() + 3600000
      })
      link = `${process.env.DOMAIN}/verifyemail?token=${hashedToken}`;
      subject = 'Verify your email';
      actionText = 'verify your email';
    } else if (emailType === "RESET") {
      await User.findByIdAndUpdate(userId, {
        forgotPasswordToken: hashedToken,
        forgotPasswordTokenExpiry: Date.now() + 3600000
      })
      link = `${process.env.DOMAIN}/resetpassword?token=${hashedToken}`;
      subject = 'Reset your password';
      actionText = 'reset your password';
    }

    var transport = nodemailer.createTransport({
      host: "sandbox.smtp.mailtrap.io",
      port: 2525,
      auth: {
        user: "42a841c36c59e2", //wrong
        pass: "2e7d5a97fdee11" // wrong 
      }
    });

    const mailOptions = {
      from: 'jatanvishal30@gmail.com',
      to: email,
      subject: subject,
      html: `<p>Click <a href="${link}">here</a> to ${actionText}
        or copy and paste the link below in your browser.<br> ${link}
      </p>`,
    }
    const mailResponse = await transport.sendMail(mailOptions)
    return mailResponse
  }
  catch(error:any){
      throw new Error(error.message)
  }
}