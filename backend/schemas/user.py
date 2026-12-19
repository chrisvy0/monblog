from flask_marshmallow import schema
from marshmallow import fields

class UserSchema(schema):
    id = fields.Int(dump_only=True)
    full_name = fields.Str(required=True)
    username = fields.Str(required=True)