from flask import Blueprint, jsonify, request
from supabase_client import supabase

example_bp = Blueprint("example", __name__)

@example_bp.route("/items", methods=["GET"])
def get_items():
    response = supabase.table("items").select("*").execute()
    return jsonify(response.data)

@example_bp.route("/items", methods=["POST"])
def create_item():
    body = request.get_json()
    response = supabase.table("items").insert(body).execute()
    return jsonify(response.data), 201
