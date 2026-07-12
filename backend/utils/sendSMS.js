const sendSMS = async (options) => {
    // SMS provider integration (like Fast2SMS or Twilio) goes here.
    // For now, simulate sending OTP via SMS
    console.warn('⚠️ SMS Gateway not configured. OTP Simulation active:');
    console.log(`=============================`);
    console.log(`To Phone: ${options.phone}`);
    console.log(`Message: \n${options.message}`);
    console.log(`=============================`);
};

module.exports = sendSMS;
