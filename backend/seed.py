from app import app, db
from models import User, Article
from werkzeug.security import generate_password_hash

with app.app_context():
    db.create_all()
    User.query.delete()
    Article.query.delete()
    db.session.commit()

    db.session.add(User(name='Admin User', email='admin@insightsias.com',
                        password_hash=generate_password_hash('admin123'), role='admin'))
    db.session.add(User(name='Student User', email='student@insightsias.com',
                        password_hash=generate_password_hash('student123'), role='student'))

    articles = [
        ('UPSC Current Affairs – 29 April 2026', 'current-affairs', 'Today Headlines',
         'Operation Sindoor: India conducts precision strikes. RBI cuts repo rate by 25bps. India GDP grows at 7.2%.'),
        ('India GDP Grows 7.2% in Q4', 'india-gdp-grows', 'Economy',
         'India records strong economic growth of 7.2% in the fourth quarter driven by manufacturing and services sector.'),
        ('RBI Cuts Repo Rate by 25 Basis Points', 'rbi-repo-rate-cut', 'Economy',
         'The Reserve Bank of India reduced the repo rate by 25 basis points to stimulate economic growth.'),
        ('Supreme Court Upholds Article 370 Abrogation', 'sc-article-370', 'Polity',
         'The Supreme Court in a landmark judgment upheld the abrogation of Article 370 of the Constitution.'),
        ('India Signs Climate Pact at COP31', 'india-cop31-climate', 'Environment',
         'India commits to net zero by 2070 and pledges major renewable energy expansion at the COP31 summit.'),
        ('UPSC Prelims 2026 Notification Released', 'upsc-prelims-2026', 'Today Headlines',
         'UPSC has officially released the notification for Civil Services Preliminary Examination 2026.'),
        ('India Launches AI Mission 2026', 'india-ai-mission-2026', 'Science & Technology',
         'Government launches National AI Mission with Rs 10,000 crore allocation for AI research and development.'),
        ('Editorial: Fixing India Education System', 'editorial-india-education', 'Editorials',
         'India needs urgent reforms in its education system to bridge the gap between learning outcomes and employment.'),
    ]

    for title, slug, category, body in articles:
        db.session.add(Article(title=title, slug=slug, category=category, body=body))

    db.session.commit()
    print('Seed data created successfully!')
    print('Admin: admin@insightsias.com / admin123')
    print('Student: student@insightsias.com / student123')