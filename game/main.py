import random


def game():
    # rock beats scissors, scissors beats paper, paper beats rock
    choices = ["rock", "paper", "scissors"]
    beats = {"rock": "scissors", "scissors": "paper", "paper": "rock"}
    wins = losses = ties = 0
    round_no = 0

    while True:
        user_input = input("\nEnter rock, paper, or scissors (q to quit): ").strip().lower()
        if user_input in ("q", "quit"):
            break
        if user_input not in choices:
            print("Invalid input. Try again.")
            continue

        round_no += 1
        computer_input = random.choice(choices)
        print(f"--- Round {round_no} ---")
        print(f"You chose: {user_input}")
        print(f"Computer chose: {computer_input}")

        if user_input == computer_input:
            ties += 1
            print("Result: It's a tie!")
        elif beats[user_input] == computer_input:
            wins += 1
            print("Result: You win!")
        else:
            losses += 1
            print("Result: You lose!")

        print(f"Score -> Wins: {wins}, Losses: {losses}, Ties: {ties}")

    print(f"\nGame over after {round_no} round(s). Final -> Wins: {wins}, Losses: {losses}, Ties: {ties}")


if __name__ == "__main__":
    game()