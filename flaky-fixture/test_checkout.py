import os


def test_python_rerun():
    assert os.environ["GITHUB_RUN_ATTEMPT"] != "1" or not os.path.exists("seed")


def test_python_later_commit():
    assert not os.path.exists("seed")


def test_python_failure_only():
    assert False, "intentional fixture failure"


def test_python_control():
    assert 2 + 2 == 4


def test_python_suspected():
    assert not os.path.exists("suspected-fail")
