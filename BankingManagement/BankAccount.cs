public class Transaction
{
    public int TransactionId { get; set; }
    public string TransactionType { get; set; } = "";
    public decimal Amount { get; set; }
    public DateTime TransactionDate { get; set; }
    public decimal RemainingBalance { get; set; }
}

public class BankAccount
{
    public long accountNumber;
    public string accountHolderName = "";
    public decimal balance;
    public string accountType = "";
    public int age;
    public char gender;
    public bool isActive;

    public string Pin { get; set; } = "";
    public List<Transaction> Transactions { get; } = new List<Transaction>();

    public static string bankName = "ABC Bank";
    public static int totalAccounts;
    public static int totalTransactions;

    public const decimal MINIMUM_BALANCE = 500m;
    public const decimal MAXIMUM_WITHDRAWAL = 25000m;
    public readonly DateTime accountCreatedDate = DateTime.Now;

    public BankAccount()
    {
        totalAccounts++;
    }

    public BankAccount(long accountNumber, string accountHolderName, decimal balance,
        string accountType, int age, char gender, bool isActive, string pin)
    {
        this.accountNumber = accountNumber;
        this.accountHolderName = accountHolderName;
        this.balance = balance;
        this.accountType = accountType;
        this.age = age;
        this.gender = gender;
        this.isActive = isActive;
        Pin = pin;
        totalAccounts++;
    }

    public void CreateAccount()
    {
        Console.Write("Account Number (10 digits): ");
        long number;
        while (!long.TryParse(Console.ReadLine(), out number) || !ValidateAccountNumber(number))
        {
            Console.Write("Invalid account number. Enter 10 digits: ");
        }
        accountNumber = number;

        Console.Write("Account Holder Name: ");
        accountHolderName = Console.ReadLine()?.Trim() ?? "";
        while (string.IsNullOrWhiteSpace(accountHolderName))
        {
            Console.Write("Name cannot be empty. Enter name: ");
            accountHolderName = Console.ReadLine()?.Trim() ?? "";
        }

        Console.Write("Initial Balance: Rs. ");
        while (!decimal.TryParse(Console.ReadLine(), out balance) || balance < 0)
        {
            Console.Write("Invalid amount. Enter initial balance: Rs. ");
        }

        Console.WriteLine("Account Type: 1. Savings Account  2. Current Account  3. Salary Account");
        Console.Write("Select account type: ");
        accountType = ReadAccountType();

        Console.Write("Age: ");
        while (!int.TryParse(Console.ReadLine(), out age) || age < 1)
        {
            Console.Write("Invalid age. Enter age: ");
        }

        Console.Write("Gender (M/F/O): ");
        while (!char.TryParse(Console.ReadLine(), out gender))
        {
            Console.Write("Invalid gender. Enter M, F, or O: ");
        }

        isActive = true;

        Console.Write("Create 4-digit PIN: ");
        Pin = Console.ReadLine()?.Trim() ?? "";
        while (Pin.Length != 4 || !Pin.All(char.IsDigit))
        {
            Console.Write("PIN must have exactly 4 digits. Enter PIN: ");
            Pin = Console.ReadLine()?.Trim() ?? "";
        }
    }

    private string ReadAccountType()
    {
        string choice;
        while (true)
        {
            choice = Console.ReadLine()?.Trim() ?? "";
            switch (choice)
            {
                case "1":
                    return "Savings";
                case "2":
                    return "Current";
                case "3":
                    return "Salary";
                default:
                    Console.Write("Invalid type. Enter 1, 2, or 3: ");
                    break;
            }
        }
    }

    public void Deposit(decimal amount)
    {
        if (amount > 0)
        {
            UpdateBalance(ref balance, amount);
            AddTransaction("Deposit", amount);
            Console.WriteLine($"Deposit successful. Updated balance: Rs. {balance:N2}");
        }
        else
        {
            Console.WriteLine("Invalid deposit amount. Amount must be greater than zero.");
        }
    }

    public void Withdraw(decimal amount)
    {
        if (!isActive)
        {
            Console.WriteLine("Warning: Account is inactive.");
        }
        else if (amount <= 0)
        {
            Console.WriteLine("Withdrawal amount must be greater than zero.");
        }
        else if (amount > MAXIMUM_WITHDRAWAL)
        {
            Console.WriteLine($"Withdrawal exceeds the maximum limit of Rs. {MAXIMUM_WITHDRAWAL:N2}.");
        }
        else if (amount > balance)
        {
            Console.WriteLine("Insufficient balance.");
        }
        else if (balance - amount < MINIMUM_BALANCE)
        {
            Console.WriteLine($"Remaining balance cannot be below Rs. {MINIMUM_BALANCE:N2}.");
        }
        else
        {
            UpdateBalance(ref balance, -amount);
            AddTransaction("Withdrawal", amount);
            Console.WriteLine($"Withdrawal successful. Updated balance: Rs. {balance:N2}");
        }
    }

    public decimal CheckBalance()
    {
        return balance;
    }

    public void DisplayAccountDetails()
    {
        Console.WriteLine("\n====================================");
        Console.WriteLine("         BANK ACCOUNT DETAILS");
        Console.WriteLine("====================================");
        Console.WriteLine($"Bank Name       : {bankName}");
        Console.WriteLine($"Account Number  : {accountNumber}");
        Console.WriteLine($"Account Holder  : {accountHolderName}");
        Console.WriteLine($"Account Type    : {accountType}");
        Console.WriteLine($"Account Balance : Rs. {balance:N2}");
        Console.WriteLine($"Account Status  : {(isActive ? "Active" : "Inactive")}");
        Console.WriteLine($"Customer Type   : {GetCustomerCategory()}");
        Console.WriteLine($"Created Date    : {accountCreatedDate:d}");
    }

    public void DisplayTransactions()
    {
        Console.WriteLine("\n========== TRANSACTION HISTORY ==========");
        if (Transactions.Count == 0)
        {
            Console.WriteLine("No transactions found.");
            return;
        }

        foreach (Transaction transaction in Transactions)
        {
            Console.WriteLine($"ID: {transaction.TransactionId}");
            Console.WriteLine($"Transaction Type : {transaction.TransactionType}");
            Console.WriteLine($"Amount           : Rs. {transaction.Amount:N2}");
            Console.WriteLine($"Date and Time    : {transaction.TransactionDate}");
            Console.WriteLine($"Remaining Balance: Rs. {transaction.RemainingBalance:N2}");
            Console.WriteLine("----------------------------------------");
        }
    }

    public decimal CalculateInterest()
    {
        decimal annualRate = accountType switch
        {
            "Savings" => 4m,
            "Current" => 0m,
            "Salary" => 3.5m,
            _ => 0m
        };

        decimal interest = CalculateAnnualInterest(balance, annualRate);
        Console.WriteLine($"Annual interest at {annualRate}%: Rs. {interest:N2}");
        decimal projectedBalance = balance;
        Console.WriteLine("Projected balance for next 5 years:");
        for (int year = 1; year <= 5; year++)
        {
            projectedBalance += projectedBalance * annualRate / 100m;
            Console.WriteLine($"Year {year}: Rs. {projectedBalance:N2}");
        }
        return interest;
    }

    public string GetCustomerCategory()
    {
        if (balance >= 100000m)
        {
            return "Platinum";
        }
        else if (balance >= 50000m)
        {
            return "Gold";
        }
        else if (balance >= 10000m)
        {
            return "Silver";
        }
        else
        {
            return "Regular";
        }
    }

    public static void DisplayBankName()
    {
        Console.WriteLine($"Bank Name: {bankName}");
    }

    public static void DisplayBankStatistics()
    {
        Console.WriteLine($"Total Accounts: {totalAccounts}");
        Console.WriteLine($"Total Transactions: {totalTransactions}");
    }

    public static bool ValidateAccountNumber(long number)
    {
        return number >= 1000000000L && number <= 9999999999L;
    }

    public static void DisplayMenu()
    {
        Console.WriteLine("\n====================================");
        Console.WriteLine("       BANKING MANAGEMENT SYSTEM");
        Console.WriteLine("====================================");
        Console.WriteLine("1. Create Bank Account");
        Console.WriteLine("2. Deposit Amount");
        Console.WriteLine("3. Withdraw Amount");
        Console.WriteLine("4. Check Balance");
        Console.WriteLine("5. Display Account Details");
        Console.WriteLine("6. Display Transaction History");
        Console.WriteLine("7. Calculate Interest");
        Console.WriteLine("8. Transfer Amount");
        Console.WriteLine("9. Display Bank Statistics");
        Console.WriteLine("10. Exit");
        Console.Write("Enter your choice: ");
    }

    public static decimal CalculateAnnualInterest(decimal accountBalance, decimal interestRate)
    {
        decimal interestAmount = accountBalance * interestRate / 100m;
        Console.WriteLine($"Balance: Rs. {accountBalance:N2}");
        Console.WriteLine($"Interest Rate: {interestRate}%");
        Console.WriteLine($"Interest Amount: Rs. {interestAmount:N2}");
        Console.WriteLine($"Original Balance: Rs. {accountBalance:N2}");
        return interestAmount;
    }

    public static void UpdateBalance(ref decimal accountBalance, decimal transactionAmount)
    {
        decimal before = accountBalance;
        accountBalance += transactionAmount;
        Console.WriteLine($"Balance before: Rs. {before:N2}");
        Console.WriteLine($"Updated balance: Rs. {accountBalance:N2}");
    }

    public static void CalculateLoanDetails(decimal loanAmount, decimal annualInterestRate,
        int loanDurationYears, out decimal totalInterest, out decimal totalRepayment,
        out decimal monthlyInstallment)
    {
        totalInterest = loanAmount * annualInterestRate * loanDurationYears / 100m;
        totalRepayment = loanAmount + totalInterest;
        monthlyInstallment = totalRepayment / (loanDurationYears * 12m);
    }

    public bool VerifyPin()
    {
        int attempts = 0;
        while (attempts < 3)
        {
            Console.Write("Enter 4-digit account PIN: ");
            string? enteredPin = Console.ReadLine();
            if (enteredPin == Pin)
            {
                Console.WriteLine("PIN verified.");
                break;
            }

            attempts++;
            if (attempts < 3)
            {
                Console.WriteLine("Incorrect PIN.");
            }
        }

        if (attempts == 3)
        {
            Console.WriteLine("Account Temporarily Locked");
            return false;
        }
        return true;
    }

    public void TransferAmount(BankAccount receiver, decimal amount)
    {
        if (!isActive || !receiver.isActive)
        {
            Console.WriteLine("Transfer failed. Both accounts must be active.");
            return;
        }
        if (amount <= 0)
        {
            Console.WriteLine("Transfer failed. Amount must be greater than zero.");
            return;
        }
        if (amount > balance)
        {
            Console.WriteLine("Transfer failed. Insufficient balance.");
            return;
        }
        if (balance - amount < MINIMUM_BALANCE)
        {
            Console.WriteLine($"Transfer failed. Minimum balance of Rs. {MINIMUM_BALANCE:N2} must be maintained.");
            return;
        }

        balance -= amount;
        receiver.balance += amount;
        AddTransaction("Transfer", amount);
        receiver.AddTransaction("Transfer Received", amount);
        Console.WriteLine("Transfer completed successfully.");
    }

    private void AddTransaction(string type, decimal amount)
    {
        Transactions.Add(new Transaction
        {
            TransactionId = Transactions.Count + 1,
            TransactionType = type,
            Amount = amount,
            TransactionDate = DateTime.Now,
            RemainingBalance = balance
        });
        totalTransactions++;
    }
}
