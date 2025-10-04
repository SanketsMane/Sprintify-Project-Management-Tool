import nodemailer from "nodemailer";
import { config } from "../config/app.config";

// Create reusable transporter object using SMTP transport
const createTransporter = () => {
  return nodemailer.createTransport({
    host: config.EMAIL_HOST,
    port: parseInt(config.EMAIL_PORT),
    secure: false, // true for 465, false for other ports
    auth: {
      user: config.EMAIL_USER,
      pass: config.EMAIL_PASSWORD,
    },
  });
};

// Generate OTP
export const generateOTP = (): string => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

// Send verification email with OTP
export const sendVerificationEmail = async (
  email: string,
  name: string,
  otp: string
): Promise<void> => {
  const transporter = createTransporter();

  const mailOptions = {
    from: config.EMAIL_FROM,
    to: email,
    subject: "Verify Your Email - Sprintify",
    html: `
      <!DOCTYPE html>
      <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background-color: #4f46e5; color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0; }
            .content { background-color: #f9fafb; padding: 30px; border-radius: 0 0 8px 8px; }
            .otp-box { background-color: #white; border: 2px dashed #4f46e5; padding: 20px; margin: 20px 0; text-align: center; border-radius: 8px; }
            .otp-code { font-size: 32px; font-weight: bold; color: #4f46e5; letter-spacing: 5px; }
            .footer { margin-top: 20px; padding-top: 20px; border-top: 1px solid #ddd; font-size: 12px; color: #666; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>Welcome to Sprintify!</h1>
            </div>
            <div class="content">
              <p>Hi ${name},</p>
              <p>Thank you for registering with Sprintify. To complete your registration, please verify your email address using the OTP below:</p>
              
              <div class="otp-box">
                <p>Your verification code is:</p>
                <div class="otp-code">${otp}</div>
              </div>
              
              <p><strong>Important:</strong> This OTP will expire in 15 minutes for security reasons.</p>
              
              <p>If you didn't create an account with Sprintify, please ignore this email.</p>
              
              <div class="footer">
                <p>Best regards,<br>The Sprintify Team</p>
                <p>This is an automated email, please do not reply.</p>
              </div>
            </div>
          </div>
        </body>
      </html>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log(`Verification email sent to ${email}`);
  } catch (error) {
    console.error("Error sending verification email:", error);
    throw new Error("Failed to send verification email");
  }
};

// Send welcome email after successful registration
export const sendWelcomeEmail = async (
  email: string,
  name: string,
  tempPassword?: string
): Promise<void> => {
  const transporter = createTransporter();

  const mailOptions = {
    from: config.EMAIL_FROM,
    to: email,
    subject: "Welcome to Sprintify - Account Created Successfully!",
    html: `
      <!DOCTYPE html>
      <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background-color: #10b981; color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0; }
            .content { background-color: #f9fafb; padding: 30px; border-radius: 0 0 8px 8px; }
            .credentials-box { background-color: #white; border: 1px solid #10b981; padding: 20px; margin: 20px 0; border-radius: 8px; }
            .footer { margin-top: 20px; padding-top: 20px; border-top: 1px solid #ddd; font-size: 12px; color: #666; }
            .btn { display: inline-block; background-color: #4f46e5; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; margin: 10px 0; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>🎉 Welcome to Sprintify!</h1>
            </div>
            <div class="content">
              <p>Hi ${name},</p>
              <p>Congratulations! Your Sprintify account has been successfully created and verified.</p>
              
              <div class="credentials-box">
                <h3>Your Account Details:</h3>
                <p><strong>Email:</strong> ${email}</p>
                ${
                  tempPassword
                    ? `<p><strong>Temporary Password:</strong> ${tempPassword}</p>
                       <p><em>Please change your password after your first login for security.</em></p>`
                    : ""
                }
              </div>
              
              <p>You can now start collaborating with your team, managing projects, and tracking tasks efficiently.</p>
              
              <a href="${config.FRONTEND_ORIGIN}" class="btn">Login to Sprintify</a>
              
              <h3>What's Next?</h3>
              <ul>
                <li>Complete your profile setup</li>
                <li>Join or create workspaces</li>
                <li>Start managing your projects and tasks</li>
                <li>Invite team members to collaborate</li>
              </ul>
              
              <div class="footer">
                <p>Best regards,<br>The Sprintify Team</p>
                <p>Need help? Contact us at support@sprintify.com</p>
              </div>
            </div>
          </div>
        </body>
      </html>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log(`Welcome email sent to ${email}`);
  } catch (error) {
    console.error("Error sending welcome email:", error);
    throw new Error("Failed to send welcome email");
  }
};

// Send task assignment notification
export const sendTaskAssignmentEmail = async (
  email: string,
  userName: string,
  taskTitle: string,
  taskDescription: string,
  workspaceName: string,
  projectName: string,
  dueDate?: Date
): Promise<void> => {
  const transporter = createTransporter();

  const mailOptions = {
    from: config.EMAIL_FROM,
    to: email,
    subject: `New Task Assigned: ${taskTitle} - Sprintify`,
    html: `
      <!DOCTYPE html>
      <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background-color: #f59e0b; color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0; }
            .content { background-color: #f9fafb; padding: 30px; border-radius: 0 0 8px 8px; }
            .task-box { background-color: white; border-left: 4px solid #f59e0b; padding: 20px; margin: 20px 0; border-radius: 0 8px 8px 0; }
            .footer { margin-top: 20px; padding-top: 20px; border-top: 1px solid #ddd; font-size: 12px; color: #666; }
            .btn { display: inline-block; background-color: #4f46e5; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; margin: 10px 0; }
            .due-date { color: #dc2626; font-weight: bold; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>📋 New Task Assigned</h1>
            </div>
            <div class="content">
              <p>Hi ${userName},</p>
              <p>You have been assigned a new task in Sprintify!</p>
              
              <div class="task-box">
                <h3>${taskTitle}</h3>
                <p><strong>Description:</strong> ${taskDescription}</p>
                <p><strong>Workspace:</strong> ${workspaceName}</p>
                <p><strong>Project:</strong> ${projectName}</p>
                ${
                  dueDate
                    ? `<p><strong>Due Date:</strong> <span class="due-date">${dueDate.toLocaleDateString()}</span></p>`
                    : ""
                }
              </div>
              
              <p>Please review the task details and update your progress as you work on it.</p>
              
              <a href="${config.FRONTEND_ORIGIN}" class="btn">View Task in Sprintify</a>
              
              <div class="footer">
                <p>Best regards,<br>The Sprintify Team</p>
                <p>This notification was sent because you were assigned to a task.</p>
              </div>
            </div>
          </div>
        </body>
      </html>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log(`Task assignment email sent to ${email}`);
  } catch (error) {
    console.error("Error sending task assignment email:", error);
    throw new Error("Failed to send task assignment email");
  }
};