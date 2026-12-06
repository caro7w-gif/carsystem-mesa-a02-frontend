"""Create the SQLite database from data/schema.sql and load the CSVs in data/.

Usage:
    python init_db.py            # creates data/carsystem.db (fails if it exists)
    python init_db.py --force    # deletes and recreates it

The database path comes from DB_PATH (see config.py), default data/carsystem.db.
WARNING: --force reloads usuarios from usuarios.csv, so passwords set since the
last rebuild are lost unless they are also in the CSV.
"""

import argparse
import csv
import sqlite3
import sys

from config import BACKEND_DIR, DB_PATH

DATA_DIR = BACKEND_DIR / "data"
SCHEMA_FILE = DATA_DIR / "schema.sql"

# Load order matters: each table comes after the tables its foreign keys point to.
CSV_TABLES = [
    "clientes",
    "productos",
    "inventario",
    "campanas",
    "cotizaciones",
    "ventas",
    "interacciones",
    "publicaciones",
    "pqr",
    "usuarios",
]


def table_columns(conn: sqlite3.Connection, table: str) -> set[str]:
    return {row[1] for row in conn.execute(f"PRAGMA table_info({table})")}


def load_csv(conn: sqlite3.Connection, table: str) -> int:
    path = DATA_DIR / f"{table}.csv"
    with path.open(newline="", encoding="utf-8-sig") as f:
        reader = csv.DictReader(f)
        header = reader.fieldnames or []
        unknown = set(header) - table_columns(conn, table)
        if unknown:
            raise ValueError(f"{path.name}: columns not in table '{table}': {sorted(unknown)}")

        placeholders = ", ".join("?" for _ in header)
        sql = f"INSERT INTO {table} ({', '.join(header)}) VALUES ({placeholders})"
        count = 0
        for line_no, row in enumerate(reader, start=2):
            # Empty cells become NULL; SQLite's column types convert numeric text.
            values = [(row[col].strip() or None) if row[col] is not None else None for col in header]
            try:
                conn.execute(sql, values)
            except sqlite3.Error as e:
                raise ValueError(f"{path.name} line {line_no}: {e}\n  row: {row}") from e
            count += 1
    return count


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--force", action="store_true", help="delete the database first if it exists")
    args = parser.parse_args()

    db_path = DB_PATH
    if db_path.exists():
        if not args.force:
            print(f"{db_path} already exists. Use --force to recreate it.", file=sys.stderr)
            return 1
        db_path.unlink()

    conn = sqlite3.connect(db_path)
    try:
        conn.executescript(SCHEMA_FILE.read_text(encoding="utf-8"))
        conn.execute("PRAGMA foreign_keys = ON")
        with conn:  # one transaction: either every CSV loads or nothing does
            for table in CSV_TABLES:
                print(f"{table:15} {load_csv(conn, table):5} rows")
        problems = conn.execute("PRAGMA foreign_key_check").fetchall()
        if problems:
            raise ValueError(f"foreign key problems: {problems}")
    except (sqlite3.Error, ValueError) as e:
        conn.close()
        db_path.unlink(missing_ok=True)
        print(f"Error: {e}", file=sys.stderr)
        return 1
    conn.close()
    print(f"Created {db_path}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
