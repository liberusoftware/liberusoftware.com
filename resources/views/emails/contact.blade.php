<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>New Contact Enquiry — Liberu Software</title>
    <style>
        body { margin: 0; padding: 0; background: #F5F4EF; font-family: 'Manrope', 'Segoe UI', Arial, sans-serif; color: #283746; }
        .wrapper { max-width: 600px; margin: 32px auto; background: #fff; border-radius: 12px; overflow: hidden; border: 1px solid rgba(16,25,35,0.12); }
        .header { background: #101923; padding: 28px 32px; }
        .header-brand { display: flex; align-items: center; gap: 12px; }
        .header-icon { width: 36px; height: 36px; background: #91A8FF; border-radius: 9999px; display: flex; align-items: center; justify-content: center; font-weight: bold; font-size: 16px; color: #101923; }
        .header h1 { margin: 0 0 4px; color: #F5F4EF; font-size: 18px; font-weight: 700; }
        .header p { margin: 0; color: #AAB5C2; font-size: 13px; }
        .body { padding: 32px; }
        .field { margin-bottom: 20px; }
        .label { font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.08em; color: #5b6d80; margin-bottom: 4px; }
        .value { font-size: 15px; color: #101923; }
        .message-box { background: #F5F4EF; border: 1px solid rgba(16,25,35,0.12); border-radius: 8px; padding: 16px 20px; font-size: 14px; color: #101923; line-height: 1.6; white-space: pre-wrap; }
        .divider { border: none; border-top: 1px solid rgba(16,25,35,0.12); margin: 24px 0; }
        .footer { background: #F5F4EF; border-top: 1px solid rgba(16,25,35,0.12); padding: 16px 32px; font-size: 12px; color: #5b6d80; text-align: center; }
        a { color: #3B5BDB; }
    </style>
</head>
<body>
    <div class="wrapper">
        <div class="header">
            <div class="header-brand">
                <div class="header-icon">L</div>
                <div>
                    <h1>New Contact Enquiry</h1>
                    <p>Submitted via liberusoftware.com</p>
                </div>
            </div>
        </div>
        <div class="body">
            @if(!empty($data['reference']))
            <div class="field">
                <div class="label">Reference</div>
                <div class="value">{{ $data['reference'] }}</div>
            </div>
            @endif
            <div class="field">
                <div class="label">From</div>
                <div class="value">{{ $data['name'] }}</div>
            </div>
            <div class="field">
                <div class="label">Email</div>
                <div class="value"><a href="mailto:{{ $data['email'] }}">{{ $data['email'] }}</a></div>
            </div>
            @if(!empty($data['company']))
            <div class="field">
                <div class="label">Organisation</div>
                <div class="value">{{ $data['company'] }}</div>
            </div>
            @endif
            @if(!empty($data['product']))
            <div class="field">
                <div class="label">Related Product</div>
                <div class="value">{{ $data['product'] }}</div>
            </div>
            @endif
            <div class="field">
                <div class="label">Subject</div>
                <div class="value">{{ $data['subject'] }}</div>
            </div>
            @if(!empty($data['enquiry_type']))
            <div class="field">
                <div class="label">Enquiry Type</div>
                <div class="value">{{ ucfirst($data['enquiry_type']) }}</div>
            </div>
            @endif
            <hr class="divider">
            <div class="field">
                <div class="label">Message</div>
                <div class="message-box">{{ $data['message'] }}</div>
            </div>
        </div>
        <div class="footer">
            This email was sent from the contact form at
            <a href="https://www.liberusoftware.com">www.liberusoftware.com</a>.
            Reply directly to this email to respond to {{ $data['name'] }}.
        </div>
    </div>
</body>
</html>
