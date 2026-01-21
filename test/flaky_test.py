import random
import allure
import pytest


def test_stable():
    """
    Стабильный тест
    """
    assert 1 == 1


def test_flaky():
    """
    Нестабильный тест: орёл - проходит, решка - не проходит
    """
    assert random.randint(0, 1) == 1
