"""Set a user's password: python set_password.py <email>"""

import argparse
import getpass
import sys

from security import hash_password
from users import get_user_by_email, set_password_hash

MIN_LENGTH = 8


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("email")
    args = parser.parse_args()

    if get_user_by_email(args.email) is None:
        print(f"No user with email {args.email}", file=sys.stderr)
        return 1

    password = getpass.getpass("New password: ")
    if len(password) < MIN_LENGTH:
        print(f"Password must be at least {MIN_LENGTH} characters", file=sys.stderr)
        return 1
    if getpass.getpass("Repeat password: ") != password:
        print("Passwords do not match", file=sys.stderr)
        return 1

    set_password_hash(args.email, hash_password(password))
    print(f"Password set for {args.email}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
