from flask import Blueprint, request, jsonify
from werkzeug.security import generate_password_hash, check_password_hash
from flask_jwt_extended import create_access_token
from extensions import db
from models import User 
from flask_jwt_extended import (
    create_access_token,
    jwt_required,
    get_jwt_identity
)

auth_bp = Blueprint('auth', __name__, url_prefix='/api/auth')

@auth_bp.route('/register', methods=['POST'])
def register():
    data = request.get_json()
    full_name = data.get('full_name')
    username = data.get('username')
    password = data.get('password')
    if not full_name or not username or not password:
        return jsonify({'message': 'Tous les champs sont requis'}), 400
    if User.query.filter_by(username=username).first():
        return jsonify({'message': 'Nom d\'utilisateur déjà pris'}), 409
    new_user = User(
        full_name=full_name,
        username=username,
        password=generate_password_hash(password)
    )
    db.session.add(new_user)
    db.session.commit()
    return jsonify({'message': 'Utilisateur enregistré avec succès'}), 201

@auth_bp.route('/login', methods=['POST'])
def login():
    data = request.get_json()
    username = data.get('username')
    password = data.get('password')
    user = User.query.filter_by(username=username).first()
    if not user or not check_password_hash(user.password, password):
        return jsonify({'message': 'Nom d\'utilisateur ou mot de passe invalide'}), 401
    access_token = create_access_token(identity=str(user.id))
    return jsonify({
        "message": "Connexion réussie", 
        "access_token": access_token,
        "user": {
            "id": user.id,
            "full_name": user.full_name,
            "username": user.username
    }}), 200

@auth_bp.route('/me', methods=['GET'])
@jwt_required()
def get_current_user():

    user_id = get_jwt_identity()

    user = User.query.get(user_id)

    if not user:
        return jsonify({'message': 'Utilisateur introuvable'}), 404

    return jsonify({
        'id': user.id,
        'full_name': user.full_name,
        'username': user.username
    }), 200
