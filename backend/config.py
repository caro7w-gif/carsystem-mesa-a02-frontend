"""Settings loaded from the environment and backend/.env."""

import os
from pathlib import Path

from dotenv import load_dotenv

BACKEND_DIR = Path(__file__).parent

# Load backend/.env no matter how the app or a script is started.
# Variables already set in the environment take precedence.
load_dotenv(BACKEND_DIR / ".env")

_db_path = Path(os.environ.get("DB_PATH", "data/carsystem.db"))
# A relative DB_PATH is relative to backend/, not to the current directory.
DB_PATH = _db_path if _db_path.is_absolute() else BACKEND_DIR / _db_path
