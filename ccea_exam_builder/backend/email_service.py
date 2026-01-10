import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from config import SMTP_SERVER, SMTP_PORT, SMTP_USERNAME, SMTP_PASSWORD, SENDER_EMAIL

def send_feedback_email(recipient_email, grade, score, total_questions, feedback_summary, pdf_context=None):
    """
    Sends an email to the student with their grade and feedback.
    """
    subject = f"Your Quiz Results: {grade} ({score} pts)"
    
    body = f"""
    <html>
    <body>
        <h2>Quiz Results</h2>
        <p><strong>Grade:</strong> {grade}</p>
        <p><strong>Score:</strong> {score} questions attempted</p>
        <hr>
        <h3>Feedback:</h3>
        <p>{feedback_summary}</p>
        <hr>
        <p>Keep up the good work!</p>
        <p><em>CCEA Exam Builder AI</em></p>
    </body>
    </html>
    """
    
    msg = MIMEMultipart()
    msg['From'] = SENDER_EMAIL
    msg['To'] = recipient_email
    msg['Subject'] = subject
    
    msg.attach(MIMEText(body, 'html'))
    
    try:
        server = smtplib.SMTP(SMTP_SERVER, SMTP_PORT)
        server.starttls()
        server.login(SMTP_USERNAME, SMTP_PASSWORD)
        server.sendmail(SENDER_EMAIL, recipient_email, msg.as_string())
        server.quit()
        print(f"Email sent successfully to {recipient_email}")
        return True
    except Exception as e:
        print(f"Failed to send email: {e}")
        return False
