import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from fastapi_config import settings

async def send_email(to_email: str, subject: str, body: str):
    """Send email using SMTP"""
    try:
        # Create message
        msg = MIMEMultipart()
        msg['From'] = settings.mail_username
        msg['To'] = to_email
        msg['Subject'] = subject
        
        # Add body to email
        msg.attach(MIMEText(body, 'plain'))
        
        # Create SMTP session
        server = smtplib.SMTP(settings.mail_server, settings.mail_port)
        server.starttls()  # Enable TLS
        server.login(settings.mail_username, settings.mail_password)
        
        # Send email
        text = msg.as_string()
        server.sendmail(settings.mail_username, to_email, text)
        server.quit()
        
        return True
    except Exception as e:
        print(f"Error sending email: {e}")
        return False
