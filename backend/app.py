from flask import Flask
from extensions import db, ma, cors, migrate, jwt
from config import Config
from models import User, Article, Friendship
from routes import auth_bp, articles_bp, friends_bp

def create_app():
    app = Flask(__name__)
    app.config.from_object(Config)
    db.init_app(app)
    ma.init_app(app)
    cors.init_app(app)
    migrate.init_app(app, db)
    jwt.init_app(app)
    app.register_blueprint(auth_bp)
    app.register_blueprint(articles_bp)
    app.register_blueprint(friends_bp)
    return app

app = create_app()

if __name__ == "__main__":
    app.run(debug=True)