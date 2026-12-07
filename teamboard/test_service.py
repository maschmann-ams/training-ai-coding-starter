from service import create_task

class FakeRepo:
    def __init__(self):
        self.items = []

    def save(self, task):
        self.items.append(task)

def test_create_task():
    repo = FakeRepo()
    result = create_task("Planung", repo)
    assert result["status"] == "open"
    assert len(repo.items) == 1
