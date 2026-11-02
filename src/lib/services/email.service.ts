import { Resend } from "resend";

const resendApiKey = process.env.RESEND_API_KEY || "re_mock_key_for_development";
export const resend = new Resend(resendApiKey);

export async function sendVerificationOtpEmail(toEmail: string, otpCode: string) {
  if (!process.env.RESEND_API_KEY) {
    console.log(`[Development OTP] Email: ${toEmail} | Code: ${otpCode}`);
    return { success: true, mock: true };
  }

  try {
    const { data, error } = await resend.emails.send({
      from: "PodMate Security <verify@podmate.in>",
      to: [toEmail],
      subject: `Your PodMate Corporate Verification Code is ${otpCode}`,
      html: `
        <div style="font-family: sans-serif; max-width: 500px; margin: 0 auto; padding: 24px;">
          <h2 style="color: #0d9488;">PodMate Corporate Verification</h2>
          <p>Your one-time authentication code for workplace verification is:</p>
          <div style="font-size: 32px; font-weight: bold; letter-spacing: 6px; color: #0f172a; padding: 16px; background: #f8fafc; border-radius: 12px; text-align: center;">
            ${otpCode}
          </div>
          <p style="color: #64748b; font-size: 12px; margin-top: 16px;">
            This code expires in 10 minutes. If you did not request this, please ignore this email.
          </p>
        </div>
      `,
    });

    if (error) {
      console.error("Resend error:", error);
      return { success: false, error };
    }

    return { success: true, data };
  } catch (err) {
    console.error("Failed to dispatch email:", err);
    return { success: false, error: err };
  }
}

