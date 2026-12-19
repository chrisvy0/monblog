
from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from extensions import db
from models import Article, Friendship, User

articles_bp = Blueprint('articles', __name__, url_prefix='/api/articles')


# 1. Créer un article
@articles_bp.route('/', methods=['POST'])
@jwt_required()
def create_article():
    data = request.get_json(silent=True) or {}

    title = data.get('title')
    content = data.get('content')
    is_public = data.get('is_public', True)

    if not title or not content:
        return jsonify({'message': 'Titre et contenu obligatoires'}), 400

    user_id = int(get_jwt_identity())

    article = Article(
        title=title,
        content=content,
        is_public=is_public,
        user_id=user_id
    )

    db.session.add(article)
    db.session.commit()

    return jsonify({'message': 'Article créé avec succès'}), 201


# 2. Consulter les articles accessibles
@articles_bp.route('/', methods=['GET'])
@jwt_required()
def get_articles():
    user_id = int(get_jwt_identity())

    friend_ids = db.session.query(Friendship.friend_id).filter_by(
        user_id=user_id
    ).subquery()

    articles = Article.query.filter(
        db.or_(
            Article.user_id == user_id,
            db.and_(
                Article.is_public.is_(True),
                Article.user_id.in_(friend_ids)
            )
        )
    ).all()
    users = {user.id: user for user in User.query.all()}

    return jsonify([
        {
            'id': article.id,
            'title': article.title,
            'content': article.content,
            'is_public': article.is_public,
            'user_id': article.user_id,
            'author': users[article.user_id].full_name,
            'username': users[article.user_id].username
        }
        for article in articles
    ]), 200


# 3. Modifier un article
@articles_bp.route('/<int:article_id>', methods=['PUT'])
@jwt_required()
def update_article(article_id):
    user_id = int(get_jwt_identity())
    article = db.session.get(Article, article_id)

    if not article:
        return jsonify({'message': 'Article introuvable'}), 404

    if article.user_id != user_id:
        return jsonify({'message': 'Accès interdit'}), 403

    data = request.get_json(silent=True) or {}

    article.title = data.get('title', article.title)
    article.content = data.get('content', article.content)
    article.is_public = data.get('is_public', article.is_public)

    db.session.commit()

    return jsonify({'message': 'Article modifié avec succès'}), 200


# 4. Supprimer un article
@articles_bp.route('/<int:article_id>', methods=['DELETE'])
@jwt_required()
def delete_article(article_id):
    user_id = int(get_jwt_identity())
    article = db.session.get(Article, article_id)

    if not article:
        return jsonify({'message': 'Article introuvable'}), 404

    if article.user_id != user_id:
        return jsonify({'message': 'Accès interdit'}), 403

    db.session.delete(article)
    db.session.commit()

    return jsonify({'message': 'Article supprimé avec succès'}), 200
