from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

# In-memory student database
students = []
next_id = 1


def check_eligibility(student):
    """Check if a student is eligible for placement."""
    return student["cgpa"] >= 7 and "Python" in student["skills"]


@app.route("/api/students", methods=["GET"])
def get_students():
    """Get all students."""
    result = []
    for s in students:
        result.append({
            **s,
            "skills": list(s["skills"]),
            "eligible": check_eligibility(s)
        })
    return jsonify(result)


@app.route("/api/students", methods=["POST"])
def add_student():
    """Add a new student."""
    global next_id
    data = request.get_json()

    if not data:
        return jsonify({"error": "No data provided"}), 400

    required = ["name", "cgpa", "role", "projects", "skills"]
    for field in required:
        if field not in data:
            return jsonify({"error": f"Missing field: {field}"}), 400

    student = {
        "id": next_id,
        "student_id": (next_id, "ALG2026"),
        "name": data["name"],
        "cgpa": float(data["cgpa"]),
        "role": data["role"],
        "projects": data["projects"] if isinstance(data["projects"], list) else [data["projects"]],
        "skills": set(data["skills"]) if isinstance(data["skills"], list) else set(data["skills"].split()),
    }

    students.append(student)
    next_id += 1

    return jsonify({
        **student,
        "skills": list(student["skills"]),
        "student_id": list(student["student_id"]),
        "eligible": check_eligibility(student)
    }), 201


@app.route("/api/students/<int:student_id>", methods=["GET"])
def get_student(student_id):
    """Get a student by ID."""
    for s in students:
        if s["id"] == student_id:
            return jsonify({
                **s,
                "skills": list(s["skills"]),
                "student_id": list(s["student_id"]),
                "eligible": check_eligibility(s)
            })
    return jsonify({"error": "Student not found"}), 404


@app.route("/api/students/<int:student_id>", methods=["PUT"])
def update_student(student_id):
    """Update a student by ID."""
    data = request.get_json()
    for s in students:
        if s["id"] == student_id:
            if "name" in data:
                s["name"] = data["name"]
            if "cgpa" in data:
                s["cgpa"] = float(data["cgpa"])
            if "role" in data:
                s["role"] = data["role"]
            if "projects" in data:
                s["projects"] = data["projects"] if isinstance(data["projects"], list) else [data["projects"]]
            if "skills" in data:
                s["skills"] = set(data["skills"]) if isinstance(data["skills"], list) else set(data["skills"].split())
            return jsonify({
                **s,
                "skills": list(s["skills"]),
                "student_id": list(s["student_id"]),
                "eligible": check_eligibility(s)
            })
    return jsonify({"error": "Student not found"}), 404


@app.route("/api/students/<int:student_id>", methods=["DELETE"])
def delete_student(student_id):
    """Delete a student by ID."""
    global students
    original_len = len(students)
    students = [s for s in students if s["id"] != student_id]
    if len(students) < original_len:
        return jsonify({"message": "Student deleted"})
    return jsonify({"error": "Student not found"}), 404


@app.route("/api/students/eligible", methods=["GET"])
def get_eligible():
    """Get all eligible students."""
    eligible = []
    for s in students:
        if check_eligibility(s):
            eligible.append({
                **s,
                "skills": list(s["skills"]),
                "student_id": list(s["student_id"]),
                "eligible": True
            })
    return jsonify(eligible)


@app.route("/api/students/search", methods=["GET"])
def search_students():
    """Search students by name."""
    query = request.args.get("name", "").lower()
    results = []
    for s in students:
        if query in s["name"].lower():
            results.append({
                **s,
                "skills": list(s["skills"]),
                "student_id": list(s["student_id"]),
                "eligible": check_eligibility(s)
            })
    return jsonify(results)


@app.route("/api/stats", methods=["GET"])
def get_stats():
    """Get statistics: total students, topper, all unique skills."""
    if not students:
        return jsonify({
            "total": 0,
            "topper": None,
            "unique_skills": [],
            "eligible_count": 0,
            "not_eligible_count": 0
        })

    topper = max(students, key=lambda s: s["cgpa"])
    all_skills = set()
    eligible_count = 0
    for s in students:
        all_skills.update(s["skills"])
        if check_eligibility(s):
            eligible_count += 1

    return jsonify({
        "total": len(students),
        "topper": {
            **topper,
            "skills": list(topper["skills"]),
            "student_id": list(topper["student_id"]),
            "eligible": check_eligibility(topper)
        },
        "unique_skills": sorted(list(all_skills)),
        "eligible_count": eligible_count,
        "not_eligible_count": len(students) - eligible_count
    })


if __name__ == "__main__":
    app.run(debug=True, port=5000)
