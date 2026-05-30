#!/usr/bin/env node

/**
 * Direct Email Test Utility
 * Tests Gmail SMTP connection without requiring npm run dev
 * 
 * Run this with: node test-email-direct.js
 */

import nodemailer from 'nodemailer';

console.log('\n🧪 QUINTEXX EMAIL TEST UTILITY\n');
console.log('═══════════════════════════════════════════════════════\n');

// Read environment variables
const EMAIL_USER = 'quintexxsolutions@gmail.com';
const EMAIL_PASS = 'sascvfuikjjqqgmh';

if (!EMAIL_USER || !EMAIL_PASS) {
  console.error('❌ ERROR: Missing EMAIL_USER or EMAIL_PASS');
  console.error('   Check .env.local file\n');
  process.exit(1);
}

console.log('📧 Email Account:     ', EMAIL_USER);
console.log('🔐 App Password:      ', EMAIL_PASS.replace(/./g, '*'));
console.log('\n');

// Create transporter
console.log('🔌 Creating Gmail connection...\n');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: EMAIL_USER,
    pass: EMAIL_PASS
  }
});

// Verify connection
console.log('✓ Testing connection to Gmail SMTP...\n');

transporter.verify((error, success) => {
  if (error) {
    console.error('❌ CONNECTION FAILED\n');
    console.error('Error:', error.message);
    console.error('\nPossible causes:');
    console.error('  • App password is incorrect');
    console.error('  • Gmail account doesn\'t exist');
    console.error('  • 2-Factor Authentication not enabled');
    console.error('  • Internet connection issue\n');
    process.exit(1);
  } else {
    console.log('✅ CONNECTION SUCCESS\n');
    console.log('Gmail SMTP is reachable and credentials are valid!\n');
    
    // Send test email
    console.log('📤 Sending test email...\n');
    
    transporter.sendMail({
      from: `"Quintexx Test" <${EMAIL_USER}>`,
      to: EMAIL_USER,  // Send to self for testing
      subject: '✅ Quintexx Email System Test',
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px; background: #f5f5f5;">
          <div style="background: white; border-radius: 8px; padding: 20px; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #5B2EFF; margin-bottom: 10px;">✅ Email System Working!</h2>
            <p style="color: #333; line-height: 1.6;">
              This test email confirms that the Gmail SMTP connection is working correctly.
            </p>
            <div style="background: #f9f9f9; border-left: 4px solid #5B2EFF; padding: 15px; margin: 20px 0;">
              <p><strong>✓ Credentials valid</strong></p>
              <p><strong>✓ Connection successful</strong></p>
              <p><strong>✓ Ready to send emails</strong></p>
            </div>
            <p style="color: #666; font-size: 14px; margin-top: 20px;">
              You can now test the project booking form at:<br>
              <strong>http://localhost:3000/get-started</strong>
            </p>
          </div>
        </div>
      `
    }, (error, info) => {
      if (error) {
        console.error('❌ EMAIL SEND FAILED\n');
        console.error('Error:', error.message);
        console.error('\nNote: This doesn\'t mean Gmail credentials are wrong.');
        console.error('It might be a temporary Gmail issue.\n');
        process.exit(1);
      } else {
        console.log('✅ TEST EMAIL SENT SUCCESSFULLY!\n');
        console.log('Response:', info.response);
        console.log('\nCheck your email inbox:');
        console.log(`  Email: ${EMAIL_USER}`);
        console.log(`  Subject: ✅ Quintexx Email System Test\n`);
        console.log('═══════════════════════════════════════════════════════\n');
        console.log('✨ Email system is working perfectly!\n');
        console.log('Next steps:');
        console.log('  1. Run: npm run dev');
        console.log('  2. Visit: http://localhost:3000/get-started');
        console.log('  3. Submit the booking form');
        console.log('  4. Check your email for confirmation\n');
        process.exit(0);
      }
    });
  }
});

// Timeout after 30 seconds
setTimeout(() => {
  console.error('⏱️ Connection timeout (>30s)\n');
  console.error('Possible causes:');
  console.error('  • No internet connection');
  console.error('  • Gmail server is slow');
  console.error('  • Firewall blocking connection\n');
  process.exit(1);
}, 30000);
