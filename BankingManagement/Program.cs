using System.Globalization;

internal class Program
{
    private static readonly List<BankAccount> accounts = new List<BankAccount>();

    private static void Main()
    {
        DemonstrateConsoleRead();
        Console.WriteLine("Create at least two accounts to start.");
        CreateInitialAccounts(2);

        string choice;
        do
        {
            BankAccount.DisplayMenu();
            choice = Console.ReadLine()?.Trim() ?? "";

            switch (choice)
            {
                case "1":
                    CreateBankAccount();
                    break;
                case "2":
                    DepositOperation();
                    break;
                case "3":
                    WithdrawOperation();
                    break;
                case "4":
                    GetSelectedAccount()?.CheckBalance();
                    if (GetSelectedAccount() is BankAccount balanceAccount)
                    {
                        Console.WriteLine($"Current balance: Rs. {balanceAccount.CheckBalance():N2}");
                    }
                    break;
                case "5":
                    GetSelectedAccount()?.DisplayAccountDetails();
                    break;
                case "6":
                    GetSelectedAccount()?.DisplayTransactions();
                    break;
                case "7":
                    InterestOperation();
                    break;
                case "8":
                    TransferOperation();
                    break;
                case "9":
                    BankAccount.DisplayBankStatistics();
                    break;
                case "10":
                    Console.WriteLine("Exiting application...");
                    break;
                default:
                    Console.WriteLine("Invalid menu option.");
                    break;
            }

            if (choice != "10")
            {
                Console.WriteLine("\nPress any key to continue...");
                SafeReadKey();
                SafeClear();
            }
        } while (choice != "10");

        Console.WriteLine("\nPress any key to close.");
        SafeReadKey();
    }

    private static void DemonstrateConsoleRead()
    {
        Console.Write("Enter one character to demonstrate Console.Read(): ");
        int value = Console.Read();
        Console.WriteLine($"Console.Read() returned integer value: {value}");
        Console.ReadLine();
        SafeClear();
    }

    private static void SafeClear()
    {
        try
        {
            Console.Clear();
        }
        catch (IOException)
        {
        }
    }

    private static void SafeReadKey()
    {
        try
        {
            Console.ReadKey();
        }
        catch (InvalidOperationException)
        {
        }
    }

    private static void CreateInitialAccounts(int count)
    {
        for (int i = 0; i < count; i++)
        {
            Console.WriteLine($"\nEnter details for account {i + 1}:");
            BankAccount account = new BankAccount();
            account.CreateAccount();
            accounts.Add(account);
        }
    }

    private static void CreateBankAccount()
    {
        BankAccount account = new BankAccount();
        account.CreateAccount();
        accounts.Add(account);
        Console.WriteLine("Account created successfully.");
    }

    private static BankAccount? GetSelectedAccount()
    {
        if (accounts.Count == 0)
        {
            Console.WriteLine("No accounts available.");
            return null;
        }

        Console.Write("Enter account number: ");
        if (!long.TryParse(Console.ReadLine(), out long number))
        {
            Console.WriteLine("Invalid account number.");
            return null;
        }

        BankAccount? account = accounts.FirstOrDefault(a => a.accountNumber == number);
        if (account == null)
        {
            Console.WriteLine("Account not found.");
        }
        return account;
    }

    private static void DepositOperation()
    {
        BankAccount? account = GetSelectedAccount();
        if (account == null || !account.isActive)
        {
            if (account != null) Console.WriteLine("Warning: Account is inactive.");
            return;
        }

        Console.Write("How many deposit amounts to process? ");
        if (!int.TryParse(Console.ReadLine(), out int count) || count < 1)
        {
            Console.WriteLine("Invalid count.");
            return;
        }

        for (int i = 0; i < count; i++)
        {
            Console.Write($"Enter deposit amount {i + 1}: Rs. ");
            if (!decimal.TryParse(Console.ReadLine(), NumberStyles.Number, CultureInfo.CurrentCulture, out decimal amount) || amount <= 0)
            {
                Console.WriteLine("Invalid transaction amount; skipping.");
                continue;
            }
            account.Deposit(amount);
        }
    }

    private static void WithdrawOperation()
    {
        BankAccount? account = GetSelectedAccount();
        if (account == null)
        {
            return;
        }
        if (!account.VerifyPin())
        {
            return;
        }

        Console.Write("Enter withdrawal amount: Rs. ");
        if (decimal.TryParse(Console.ReadLine(), out decimal amount))
        {
            account.Withdraw(amount);
        }
        else
        {
            Console.WriteLine("Invalid amount.");
        }
    }

    private static void InterestOperation()
    {
        BankAccount? account = GetSelectedAccount();
        if (account == null)
        {
            return;
        }

        account.CalculateInterest();
        Console.WriteLine("\nPass-by-value demonstration:");
        BankAccount.CalculateAnnualInterest(account.CheckBalance(), 4m);

        Console.WriteLine("\nLoan details (use 0 to return to menu)");
        Console.Write("Loan amount: Rs. ");
        if (!decimal.TryParse(Console.ReadLine(), out decimal loan) || loan < 0)
        {
            Console.WriteLine("Invalid loan amount.");
            return;
        }
        if (loan == 0)
        {
            return;
        }
        Console.Write("Annual interest rate (%): ");
        if (!decimal.TryParse(Console.ReadLine(), out decimal rate) || rate < 0)
        {
            Console.WriteLine("Invalid interest rate.");
            return;
        }
        Console.Write("Loan duration (years): ");
        if (!int.TryParse(Console.ReadLine(), out int years) || years <= 0)
        {
            Console.WriteLine("Invalid duration.");
            return;
        }

        BankAccount.CalculateLoanDetails(loan, rate, years,
            out decimal totalInterest, out decimal repayment, out decimal installment);
        Console.WriteLine($"Total Interest: Rs. {totalInterest:N2}");
        Console.WriteLine($"Total Repayment: Rs. {repayment:N2}");
        Console.WriteLine($"Monthly Installment: Rs. {installment:N2}");

        decimal demonstrationBalance = account.CheckBalance();
        Console.WriteLine($"\nref demonstration: balance before UpdateBalance: Rs. {demonstrationBalance:N2}");
        BankAccount.UpdateBalance(ref demonstrationBalance, 2000m);
        Console.WriteLine($"Balance after UpdateBalance: Rs. {demonstrationBalance:N2}");
    }

    private static void TransferOperation()
    {
        Console.WriteLine("Sender account:");
        BankAccount? sender = GetSelectedAccount();
        if (sender == null)
        {
            return;
        }
        if (!sender.VerifyPin())
        {
            return;
        }

        Console.WriteLine("Receiver account:");
        BankAccount? receiver = GetSelectedAccount();
        if (receiver == null)
        {
            return;
        }
        if (sender.accountNumber == receiver.accountNumber)
        {
            Console.WriteLine("Sender and receiver cannot be the same account.");
            return;
        }

        Console.Write("Enter transfer amount: Rs. ");
        if (decimal.TryParse(Console.ReadLine(), out decimal amount))
        {
            sender.TransferAmount(receiver, amount);
        }
        else
        {
            Console.WriteLine("Invalid amount.");
        }
    }
}
