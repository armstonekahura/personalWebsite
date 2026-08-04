// supabase/functions/send-email/index.ts
// @ts-nocheck - Deno environment

console.log('Send Email Edge Function started');

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

Deno.serve(async (req) => {
  // Handle CORS preflight
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const { email, full_name, subject, message, phone } = await req.json();

    // Validate required fields
    if (!email || !full_name || !subject || !message) {
      return new Response(
        JSON.stringify({ 
          success: false, 
          error: 'Missing required fields: email, full_name, subject, message' 
        }),
        { 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          status: 400 
        }
      );
    }

    console.log(`📧 New contact from: ${full_name} (${email})`);

    // Try Resend API (free email service)
    const RESEND_API_KEY = Deno.env.get('RESEND_API_KEY');
    
    let emailSent = false;
    let emailError = null;

    if (RESEND_API_KEY) {
      try {
        const resendResponse = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${RESEND_API_KEY}`,
          },
          body: JSON.stringify({
            from: 'onboarding@resend.dev',
            to: ['armstonekahura@gmail.com'],
            subject: `New Contact: ${subject}`,
            html: `
              <!DOCTYPE html>
              <html>
              <head>
                <style>
                  body { font-family: Arial, sans-serif; background: #f4f4f4; padding: 20px; }
                  .container { max-width: 600px; margin: 0 auto; background: #ffffff; padding: 30px; border-radius: 10px; }
                  .header { background: #0f172a; color: #67e8f9; padding: 20px; border-radius: 10px 10px 0 0; text-align: center; }
                  .content { padding: 20px; }
                  .field { margin-bottom: 15px; }
                  .label { font-weight: bold; color: #1e293b; }
                  .value { color: #0f172a; }
                  .footer { text-align: center; color: #94A3B8; font-size: 12px; margin-top: 20px; border-top: 1px solid #e2e8f0; padding-top: 20px; }
                </style>
              </head>
              <body>
                <div class="container">
                  <div class="header">
                    <h1>📬 New Contact Form Submission</h1>
                  </div>
                  <div class="content">
                    <div class="field">
                      <div class="label">👤 Name:</div>
                      <div class="value">${full_name}</div>
                    </div>
                    <div class="field">
                      <div class="label">📧 Email:</div>
                      <div class="value"><a href="mailto:${email}">${email}</a></div>
                    </div>
                    ${phone ? `<div class="field"><div class="label">📞 Phone:</div><div class="value">${phone}</div></div>` : ''}
                    <div class="field">
                      <div class="label">📝 Subject:</div>
                      <div class="value">${subject}</div>
                    </div>
                    <div class="field">
                      <div class="label">💬 Message:</div>
                      <div class="value" style="background: #f8fafc; padding: 15px; border-radius: 5px; border-left: 4px solid #67e8f9;">${message}</div>
                    </div>
                  </div>
                  <div class="footer">
                    <p>This message was sent from your portfolio contact form.</p>
                    <p>Powered by ArmaX ICTs</p>
                  </div>
                </div>
              </body>
              </html>
            `,
          }),
        });

        if (resendResponse.ok) {
          emailSent = true;
          console.log('✅ Email sent successfully via Resend');
        } else {
          const errorData = await resendResponse.text();
          emailError = `Resend API error: ${errorData}`;
          console.error('❌ Resend error:', emailError);
        }
      } catch (error) {
        emailError = error.message;
        console.error('❌ Resend exception:', error);
      }
    } else {
      console.warn('⚠️ RESEND_API_KEY not set. Email will not be sent.');
    }

    // Return success even if email fails (we save to DB anyway)
    return new Response(
      JSON.stringify({ 
        success: true, 
        message: 'Message saved successfully!',
        emailSent: emailSent,
        emailError: emailError || null
      }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200 
      }
    );

  } catch (error) {
    console.error('❌ Edge Function error:', error);
    
    return new Response(
      JSON.stringify({ 
        success: false, 
        error: error.message || 'Internal server error'
      }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 500 
      }
    );
  }
});