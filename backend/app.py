from flask import Flask, request, jsonify
from flask_cors import CORS
from flask_jwt_extended import JWTManager, create_access_token, jwt_required, get_jwt_identity
from werkzeug.security import generate_password_hash, check_password_hash
from models import db, User, Article, Lead
from dotenv import load_dotenv
import os
import re

load_dotenv()

app = Flask(__name__)
app.config['SQLALCHEMY_DATABASE_URI'] = 'postgresql://postgres:Ananyasomashekar9090@localhost:5432/edtech_db'
app.config['JWT_SECRET_KEY'] = 'supersecretkey123'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

db.init_app(app)
jwt = JWTManager(app)
CORS(app)

def slugify(text):
    text = text.lower()
    text = re.sub(r'[^\w\s-]', '', text)
    text = re.sub(r'[\s_-]+', '-', text)
    return text.strip('-')

@app.route('/api/auth/login', methods=['POST'])
def login():
    data = request.get_json()
    user = User.query.filter_by(email=data.get('email')).first()
    if user and check_password_hash(user.password_hash, data.get('password')):
        token = create_access_token(identity={'id': user.id, 'role': user.role, 'name': user.name})
        return jsonify({'token': token, 'role': user.role, 'name': user.name})
    return jsonify({'error': 'Invalid credentials'}), 401

@app.route('/api/auth/register', methods=['POST'])
def register():
    data = request.get_json()
    if User.query.filter_by(email=data.get('email')).first():
        return jsonify({'error': 'Email already exists'}), 400
    user = User(
        name=data.get('name'),
        email=data.get('email'),
        password_hash=generate_password_hash(data.get('password')),
        role='student'
    )
    db.session.add(user)
    db.session.commit()
    token = create_access_token(identity={'id': user.id, 'role': user.role, 'name': user.name})
    return jsonify({'token': token, 'role': user.role, 'name': user.name}), 201

@app.route('/api/articles', methods=['GET'])
def get_articles():
    category = request.args.get('category', '')
    page = int(request.args.get('page', 1))
    search = request.args.get('search', '')
    per_page = 10
    query = Article.query.filter_by(is_published=True)
    if category:
        query = query.filter_by(category=category)
    if search:
        query = query.filter(Article.title.ilike(f'%{search}%'))
    query = query.order_by(Article.published_at.desc())
    total = query.count()
    articles = query.offset((page-1)*per_page).limit(per_page).all()
    return jsonify({
        'articles': [{'id': a.id, 'title': a.title, 'slug': a.slug,
                      'category': a.category, 'tags': a.tags,
                      'published_at': a.published_at.isoformat(),
                      'excerpt': a.body[:200]} for a in articles],
        'total': total, 'page': page, 'pages': (total + per_page - 1) // per_page
    })

@app.route('/api/articles/<slug>', methods=['GET'])
def get_article(slug):
    article = Article.query.filter_by(slug=slug, is_published=True).first_or_404()
    return jsonify({'id': article.id, 'title': article.title, 'slug': article.slug,
                    'body': article.body, 'category': article.category,
                    'tags': article.tags, 'published_at': article.published_at.isoformat()})

@app.route('/api/articles', methods=['POST'])
@jwt_required()
def create_article():
    identity = get_jwt_identity()
    if identity['role'] != 'admin':
        return jsonify({'error': 'Unauthorized'}), 403
    data = request.get_json()
    slug = slugify(data.get('title'))
    existing = Article.query.filter_by(slug=slug).first()
    if existing:
        slug = slug + '-' + str(Article.query.count())
    article = Article(title=data.get('title'), slug=slug, body=data.get('body'),
                      category=data.get('category'), tags=data.get('tags', ''))
    db.session.add(article)
    db.session.commit()
    return jsonify({'message': 'Article created', 'slug': slug}), 201

@app.route('/api/leads', methods=['POST'])
def create_lead():
    data = request.get_json()
    lead = Lead(name=data.get('name'), email=data.get('email'),
                phone=data.get('phone'), exam_target=data.get('exam_target'))
    db.session.add(lead)
    db.session.commit()
    return jsonify({'message': 'Registration successful'}), 201

@app.route('/api/dashboard', methods=['GET'])
@jwt_required()
def dashboard():
    identity = get_jwt_identity()
    return jsonify({'name': identity['name'], 'role': identity['role'],
                    'tests': [{'name': 'UPSC Prelims Mock 1', 'score': 87, 'date': '2026-04-01'},
                              {'name': 'Current Affairs Quiz', 'score': 92, 'date': '2026-04-10'}]})

if __name__ == '__main__':
    with app.app_context():
        db.create_all()
    app.run(debug=True)