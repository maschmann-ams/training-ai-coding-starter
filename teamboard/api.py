from service import create_task

def post_task(body, repo):
    title = body.get("title", "")
    return create_task(title, repo)
