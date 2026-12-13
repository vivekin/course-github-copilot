import re


def password_stregth_checker(password):
    """
    Classify a password as "Weak", "Medium" or "Strong".

    Rules:
      Criteria (one point each):
        - length >= 8
        - contains a lowercase letter
        - contains an uppercase letter
        - contains a digit
        - contains a special character

      Weak   : shorter than 8 characters, is a common password,
               or meets fewer than 3 criteria
      Medium : length >= 8 and meets 3 or 4 criteria
      Strong : length >= 12 and meets all 5 criteria
               (a password with all 5 criteria but only 8-11 chars is Medium)
    """
    common_passwords = {
        "password", "password1", "password123", "123456", "12345678",
        "123456789", "qwerty", "qwerty123", "abc123", "letmein",
        "welcome", "admin", "iloveyou", "monkey", "dragon",
    }

    if not password or len(password) < 8 or password.lower() in common_passwords:
        return "Weak"

    score = sum([
        len(password) >= 8,
        bool(re.search(r"[a-z]", password)),
        bool(re.search(r"[A-Z]", password)),
        bool(re.search(r"\d", password)),
        bool(re.search(r"[^A-Za-z0-9]", password)),
    ])

    if score == 5 and len(password) >= 12:
        return "Strong"
    if score >= 3:
        return "Medium"
    return "Weak"


if __name__ == "__main__":
    password = input("Enter a password to check its strength: ")
    print(password_stregth_checker(password))