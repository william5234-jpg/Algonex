

# Step 1: Create Database
students = []

# Step 2: Add Student
student = {}
student["name"] = input("Enter Name: ")
student["cgpa"] = float(
    input("Enter CGPA: ")
)

student["role"] = input(
    "Enter Target Role: "
)

# Step 3: Tuple -> Student ID should not change

student["student_id"] = (
    101,
    "ALG2026"
)

# Step 4: List -> Store Projects
projects = []

projects.append(
    input("Project 1: ")
)

projects.append(
    input("Project 2: ")
)

student["projects"] = projects

# Step 5: Set-> Store Skills.

skills = set(
    input(
        "Enter Skills: "
    ).split()
)

student["skills"] = skills


students.append(student)

# Idi overallga
students = []
for i in range(2):
    print(f"\nStudent {i+1}")

    student = {}
    student["name"] = input(
        "Name: "
    )

    student["cgpa"] = float(
        input("CGPA: ")
    )

    student["role"] = input(
        "Role: "
    )
    student["student_id"] = (
        i+1,
        "ALG2026"
    )
    projects = []

    projects.append(
        input("Project 1: ")
    )

    projects.append(
        input("Project 2: ")
    )

    student["projects"] = projects

    student["skills"] = set(
        input(
            "Skills: "
        ).split()
    )

    students.append(student)

# Display Report
print("\nSTUDENT REPORT")

for student in students:

    print("\n================")

    print(
        "ID:",
        student["student_id"]
    )

    print(
        "Name:",
        student["name"]
    )

    print(
        "CGPA:",
        student["cgpa"]
    )
    print(
        "Role:",
        student["role"]
    )
    print(
        "Projects:",
        student["projects"]
    )
    print(
        "Skills:",
        student["skills"]
    )

# Eligibility Logic
for student in students:
    if (
        student["cgpa"] >= 7
        and "Python" in student["skills"]
    ):
        print(
            student["name"],
            "Eligible"
        )

    else:
        print(
            student["name"],
            "Not Eligible"
        )

# Challenge 1: Count total students
# Challenge 2: Find topper
# Challenge 3: Display all unique skills
# Challenge 4: Search Student By Name
# Challenge 5: Convrt data into JSON-like structure