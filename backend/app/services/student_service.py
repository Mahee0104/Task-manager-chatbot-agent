from sqlalchemy.orm import Session

from app.models.student_model import Student


def create_student_service(
    student_data,
    db: Session
):

    new_student = Student(
        name=student_data.name,
        age=student_data.age,
        course=student_data.course,
        email=student_data.email
    )

    db.add(new_student)

    db.commit()

    db.refresh(new_student)

    return {
        "message": "Student created successfully"
    }


def get_students_service(
    db: Session
):

    students = db.query(Student).all()

    return students

def get_student_by_id_service(
    student_id: int,
    db: Session
):

    student = db.query(Student).filter(
        Student.id == student_id
    ).first()

    if not student:

        return {
            "message": "Student not found"
        }

    return student

def update_student_service(
    student_id: int,
    student_data,
    db: Session
):

    student = db.query(Student).filter(
        Student.id == student_id
    ).first()

    if not student:

        return {
            "message": "Student not found"
        }

    student.name = student_data.name
    student.age = student_data.age
    student.course = student_data.course
    student.email = student_data.email

    db.commit()

    db.refresh(student)

    return {
        "message": "Student updated successfully"
    }

def delete_student_service(
    student_id: int,
    db: Session
):

    student = db.query(Student).filter(
        Student.id == student_id
    ).first()

    if not student:

        return {
            "message": "Student not found"
        }

    db.delete(student)

    db.commit()

    return {
        "message": "Student deleted successfully"
    }