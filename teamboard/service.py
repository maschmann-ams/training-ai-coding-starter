from validation import is_valid_title

def create_task(title, repo):
    if not is_valid_title(title):
        return {"error": "invalid title"}
    task = {"title": title.strip(), "status": "open"}
    repo.save(task)
    return task
