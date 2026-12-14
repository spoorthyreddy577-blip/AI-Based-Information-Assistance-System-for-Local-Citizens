
from flask import Blueprint, request, jsonify, session
from werkzeug.security import generate_password_hash, check_password_hash
from database import get_db_connection, init_db

auth_bp = Blueprint("auth", __name__)

# Ensure the user table exists
init_db()


# USER REGISTRATION
@auth_bp.route("/api/register", methods=["POST"])
def register():

    data = request.get_json(silent=True) or {}

    full_name = data.get("full_name", "").strip()
    email = data.get("email", "").strip().lower()
    password = data.get("password", "")
    phone = data.get("phone", "").strip()
    district = data.get("district", "Yadgir").strip()

    if not full_name or not email or not password:
        return jsonify({
            "status": "Error",
            "message": "Name, email and password are required."
        }), 400

    if len(password) < 8:
        return jsonify({
            "status": "Error",
            "message": "Password must contain at least 8 characters."
        }), 400

    password_hash = generate_password_hash(
    password,
    method="pbkdf2:sha256"
)

    connection = get_db_connection()

    try:
        connection.execute("""
            INSERT INTO users
            (full_name, email, phone, district, password_hash)
            VALUES (?, ?, ?, ?, ?)
        """, (full_name, email, phone, district, password_hash))

        connection.commit()

        return jsonify({
            "status": "Success",
            "message": "Registration successful. Please log in."
        }), 201

    except Exception as error:
        if "UNIQUE constraint failed" in str(error):
            return jsonify({
                "status": "Error",
                "message": "This email is already registered."
            }), 409
        raise

    finally:
        connection.close()


# USER LOGIN
@auth_bp.route("/api/login", methods=["POST"])
def login():

    data = request.get_json(silent=True) or {}

    email = data.get("email", "").strip().lower()
    password = data.get("password", "")

    connection = get_db_connection()

    try:
        user = connection.execute(
            "SELECT * FROM users WHERE email = ?",
            (email,)
        ).fetchone()
    finally:
        connection.close()

    if user is None or not check_password_hash(
        user["password_hash"], password
    ):
        return jsonify({
            "status": "Error",
            "message": "Invalid email or password."
        }), 401

    session.clear()
    session["user_id"] = user["id"]

    return jsonify({
        "status": "Success",
        "message": "Login successful.",
        "user": {
            "id": user["id"],
            "full_name": user["full_name"],
            "email": user["email"]
        }
    })


# USER PROFILE
@auth_bp.route("/api/profile", methods=["GET"])
def profile():

    if "user_id" not in session:
        return jsonify({
            "status": "Error",
            "message": "Please log in first."
        }), 401

    connection = get_db_connection()

    try:
        user = connection.execute("""
            SELECT id, full_name, email, phone, district,role, created_at
            FROM users
            WHERE id = ?
        """, (session["user_id"],)).fetchone()
    finally:
        connection.close()

    if user is None:
        session.clear()
        return jsonify({
            "status": "Error",
            "message": "User not found."
        }), 404

    return jsonify({
        "status": "Success",
        "user": dict(user)
    })


# USER LOGOUT
@auth_bp.route("/api/logout", methods=["POST"])
def logout():

    session.clear()

    return jsonify({
        "status": "Success",
        "message": "Logged out successfully."
    })

# SUBMIT SCHEME APPLICATION
@auth_bp.route("/api/applications", methods=["POST"])
def submit_application():

    if "user_id" not in session:
        return jsonify({
            "status": "Error",
            "message": "Please log in first."
        }), 401

    data = request.get_json(silent=True) or {}

    scheme_id = data.get("scheme_id", "").strip()
    scheme_name = data.get("scheme_name", "").strip()
    application_details = data.get("application_details", "")

    if not scheme_id or not scheme_name:
        return jsonify({
            "status": "Error",
            "message": "Scheme ID and scheme name are required."
        }), 400

    if not isinstance(application_details, str):
        import json
        application_details = json.dumps(application_details)

    connection = get_db_connection()

    try:
        connection.execute("""
            INSERT INTO applications
            (user_id, scheme_id, scheme_name, application_details)
            VALUES (?, ?, ?, ?)
        """, (
            session["user_id"],
            scheme_id,
            scheme_name,
            application_details
        ))

        connection.commit()

        return jsonify({
            "status": "Success",
            "message": "Application submitted successfully."
        }), 201

    finally:
        connection.close()


# VIEW USER APPLICATIONS
@auth_bp.route("/api/applications", methods=["GET"])
def get_applications():

    if "user_id" not in session:
        return jsonify({
            "status": "Error",
            "message": "Please log in first."
        }), 401

    connection = get_db_connection()

    try:
        applications = connection.execute("""
            SELECT id, scheme_id, scheme_name,
                   application_details, status, submitted_at
            FROM applications
            WHERE user_id = ?
            ORDER BY id DESC
        """, (session["user_id"],)).fetchall()

        return jsonify({
            "status": "Success",
            "applications": [dict(app) for app in applications]
        })

    finally:
        connection.close()

# =====================================
# ADMIN API - VIEW ALL REGISTERED USERS
# =====================================

@auth_bp.route("/api/admin/users", methods=["GET"])
def get_all_users():

    # Check whether someone is logged in
    if "user_id" not in session:
        return jsonify({
            "status": "Error",
            "message": "Please log in first."
        }), 401

    connection = get_db_connection()

    try:
        # Verify the logged-in user's role
        current_user = connection.execute(
            "SELECT role FROM users WHERE id = ?",
            (session["user_id"],)
        ).fetchone()

        if current_user is None:
            session.clear()
            return jsonify({
                "status": "Error",
                "message": "User not found."
            }), 404

        # Only admins can access this API
        if current_user["role"] != "admin":
            return jsonify({
                "status": "Error",
                "message": "Admin access required."
            }), 403

        # Retrieve registered users without password hashes
        users = connection.execute("""
            SELECT id, full_name, email, phone,
                   district, role, created_at
            FROM users
            ORDER BY id DESC
        """).fetchall()

        return jsonify({
            "status": "Success",
            "total_users": len(users),
            "users": [dict(user) for user in users]
        })

    finally:
        connection.close()

# =====================================
# ADMIN API - VIEW ALL APPLICATIONS
# =====================================

@auth_bp.route("/api/admin/applications", methods=["GET"])
def get_all_applications():

    if "user_id" not in session:
        return jsonify({
            "status": "Error",
            "message": "Please log in first."
        }), 401

    connection = get_db_connection()

    try:
        current_user = connection.execute(
            "SELECT role FROM users WHERE id = ?",
            (session["user_id"],)
        ).fetchone()

        if current_user is None or current_user["role"] != "admin":
            return jsonify({
                "status": "Error",
                "message": "Admin access required."
            }), 403

        applications = connection.execute("""
            SELECT
                applications.id,
                applications.user_id,
                users.full_name,
                users.email,
                applications.scheme_id,
                applications.scheme_name,
                applications.application_details,
                applications.status,
                applications.submitted_at
            FROM applications
            JOIN users
            ON applications.user_id = users.id
            ORDER BY applications.id DESC
        """).fetchall()

        return jsonify({
            "status": "Success",
            "total_applications": len(applications),
            "applications": [dict(app) for app in applications]
        })

    finally:
        connection.close()

# =====================================
# ADMIN API - UPDATE APPLICATION STATUS
# =====================================

@auth_bp.route("/api/admin/applications/<int:application_id>", methods=["PUT"])
def update_application_status(application_id):

    if "user_id" not in session:
        return jsonify({
            "status": "Error",
            "message": "Please log in first."
        }), 401

    data = request.get_json(silent=True) or {}
    new_status = data.get("status", "").strip()

    allowed_statuses = [
        "Submitted",
        "Under Review",
        "Approved",
        "Rejected"
    ]

    if new_status not in allowed_statuses:
        return jsonify({
            "status": "Error",
            "message": "Invalid application status."
        }), 400

    connection = get_db_connection()

    try:
        current_user = connection.execute(
            "SELECT role FROM users WHERE id = ?",
            (session["user_id"],)
        ).fetchone()

        if current_user is None or current_user["role"] != "admin":
            return jsonify({
                "status": "Error",
                "message": "Admin access required."
            }), 403

        result = connection.execute("""
            UPDATE applications
            SET status = ?
            WHERE id = ?
        """, (new_status, application_id))

        if result.rowcount == 0:
            return jsonify({
                "status": "Error",
                "message": "Application not found."
            }), 404

        connection.commit()

        return jsonify({
            "status": "Success",
            "message": "Application status updated successfully."
        })

    finally:
        connection.close()
