from flask import Blueprint, request, jsonify
from models import db, Task

task_routes = Blueprint("task_routes", __name__)

@task_routes.route("/tasks", methods=["GET"])
def get_tasks():

    tasks = Task.query.all()

    return jsonify([task.to_dict() for task in tasks])


@task_routes.route("/tasks", methods=["POST"])
def add_task():

    data = request.json

    title = data.get("title")

    if not title:

        return jsonify({"error":"title required"}),400

    task = Task(title=title)

    db.session.add(task)

    db.session.commit()

    return jsonify(task.to_dict())


@task_routes.route("/tasks/<int:id>", methods=["PUT"])
def toggle_task(id):

    task = Task.query.get(id)

    task.completed = not task.completed

    db.session.commit()

    return jsonify(task.to_dict())


@task_routes.route("/tasks/<int:id>", methods=["DELETE"])
def delete_task(id):

    task = Task.query.get(id)

    db.session.delete(task)

    db.session.commit()

    return jsonify({"message":"deleted"})