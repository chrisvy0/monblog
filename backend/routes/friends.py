
from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from extensions import db
from models import User, Friendship

friends_bp = Blueprint('friends', __name__, url_prefix='/api/friends')


# 1. Rechercher un utilisateur
@friends_bp.route('/search', methods=['GET'])
@jwt_required()
def search_users():
    user_id = int(get_jwt_identity())
    username = request.args.get('username', '').strip()

    if not username:
        return jsonify({'message': 'Saisis un nom d’utilisateur'}), 400

    users = User.query.filter(
        User.username.ilike(f'%{username}%'),
        User.id != user_id
    ).all()

    return jsonify([
        {
            'id': user.id,
            'full_name': user.full_name,
            'username': user.username
        }
        for user in users
    ]), 200


# 2. Ajouter un ami
@friends_bp.route('/<int:friend_id>', methods=['POST'])
@jwt_required()
def add_friend(friend_id):
    user_id = int(get_jwt_identity())

    if user_id == friend_id:
        return jsonify({'message': 'Tu ne peux pas t’ajouter toi-même'}), 400

    friend = db.session.get(User, friend_id)

    if not friend:
        return jsonify({'message': 'Utilisateur introuvable'}), 404

    existing = Friendship.query.filter_by(
        user_id=user_id,
        friend_id=friend_id
    ).first()

    if existing:
        return jsonify({'message': 'Cet utilisateur est déjà ton ami'}), 409

    db.session.add(Friendship(user_id=user_id, friend_id=friend_id))
    db.session.add(Friendship(user_id=friend_id, friend_id=user_id))
    db.session.commit()

    return jsonify({'message': 'Ami ajouté avec succès'}), 201


# 3. Afficher la liste des amis
@friends_bp.route('/', methods=['GET'])
@jwt_required()
def get_friends():
    user_id = int(get_jwt_identity())

    friendships = Friendship.query.filter_by(user_id=user_id).all()

    friends = []

    for friendship in friendships:
        user = db.session.get(User, friendship.friend_id)

        if user:
            friends.append({
                'id': user.id,
                'full_name': user.full_name,
                'username': user.username
            })

    return jsonify(friends), 200
