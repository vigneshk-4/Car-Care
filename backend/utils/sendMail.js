const nodemailer = require('nodemailer');

const sendEmail = async (options) => {
    let transporter;

    if (!process.env.SMTP_EMAIL || !process.env.SMTP_PASSWORD) {
        console.warn('⚠️ SMTP Details not configured. Generating Ethereal Test Account...');
        const testAccount = await nodemailer.createTestAccount();
        
        transporter = nodemailer.createTransport({
            host: "smtp.ethereal.email",
            port: 587,
            secure: false,
            auth: {
                user: testAccount.user,
                pass: testAccount.pass,
            },
        });
    } else {
        transporter = nodemailer.createTransport({
            host: process.env.SMTP_HOST || 'smtp.gmail.com',
            port: process.env.SMTP_PORT || 465,
            secure: process.env.SMTP_PORT == 465 || !process.env.SMTP_PORT, // Secure true for 465
            auth: {
                user: process.env.SMTP_EMAIL,
                pass: process.env.SMTP_PASSWORD,
            },
        });
    }

    const message = {
        from: `${process.env.SMTP_FROM_NAME || 'Car Service'} <${process.env.SMTP_EMAIL || '"Car Service test" <test@ethereal.email>'}>`,
        to: options.email,
        subject: options.subject,
        text: options.message,
    };

    const info = await transporter.sendMail(message);
    console.log('Message sent: %s', info.messageId);

    if (!process.env.SMTP_EMAIL) {
        console.log(`\n🔗 TEST EMAIL SENT: Click the link below to view the OTP Email:`);
        console.log(nodemailer.getTestMessageUrl(info));
        console.log(`\n`);
    }
};

module.exports = sendEmail;
