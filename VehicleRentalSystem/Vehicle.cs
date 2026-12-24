namespace VehicleRentalSystem;

public class Vehicle
{
    public const decimal GST_RATE = 18m;
    public const int MAX_RENTAL_DAYS = 30;

    private int vehicleId;
    private string vehicleName = "";
    private string registrationNumber = "";
    private decimal rentalPricePerDay;
    private bool isAvailable = true;

    public static string companyName = "";
    public static int totalVehicles;
    public static int totalBookings;
    public static decimal totalRevenue;

    private static int nextVehicleId = 100;
    private readonly DateTime registrationDate;

    static Vehicle()
    {
        companyName = "Fast & Easy Vehicle Rentals";
        totalVehicles = 0;
        totalBookings = 0;
        totalRevenue = 0m;
        Console.WriteLine("Vehicle class static constructor executed.");
    }

    public Vehicle() : this(nextVehicleId++, "Unknown Vehicle", 1000m) { }

    public Vehicle(int vehicleId, string vehicleName) : this(vehicleId, vehicleName, 1000m) { }

    public Vehicle(int vehicleId, string vehicleName, decimal rentalPricePerDay)
        : this(vehicleId, vehicleName, rentalPricePerDay, "NOT-ASSIGNED")
    {
    }

    public Vehicle(int vehicleId, string vehicleName, decimal rentalPricePerDay, string registrationNumber)
    {
        this.vehicleId = vehicleId;
        this.vehicleName = vehicleName;
        this.registrationNumber = registrationNumber;
        RegistrationNumber = registrationNumber;
        RentalPricePerDay = rentalPricePerDay;
        isAvailable = true;
        registrationDate = DateTime.Now;
        totalVehicles++;
        if (nextVehicleId <= vehicleId)
            nextVehicleId = vehicleId + 1;
        Console.WriteLine($"Vehicle constructor executed: {vehicleName}");
    }

    public Vehicle(Vehicle existing) : this(nextVehicleId++, existing.VehicleName, existing.RentalPricePerDay)
    {
        VehicleColor = existing.VehicleColor;
        this.registrationNumber = "COPY-" + existing.RegistrationNumber;
        RegistrationNumber = this.registrationNumber;
        isAvailable = existing.IsAvailable;
    }

    public int VehicleId => vehicleId;

    public string VehicleName
    {
        get => vehicleName;
        set => vehicleName = value;
    }

    public string VehicleColor { get; set; } = "";

    public string RegistrationNumber
    {
        get => registrationNumber;
        init => registrationNumber = value;
    }

    public decimal RentalPricePerDay
    {
        get => rentalPricePerDay;
        set
        {
            if (value <= 0)
                Console.WriteLine("Rental price must be greater than zero.");
            else
                rentalPricePerDay = value;
        }
    }

    public bool IsAvailable
    {
        get => isAvailable;
        set => isAvailable = value;
    }

    public static void DisplayCompanyDetails()
    {
        Console.WriteLine($"Company: {companyName}");
    }

    public static void DisplayStatistics()
    {
        DisplayCompanyDetails();
        Console.WriteLine($"Total Vehicles: {totalVehicles}");
        Console.WriteLine($"Total Bookings: {totalBookings}");
        Console.WriteLine($"Total Revenue: Rs. {totalRevenue}");
    }

    public static decimal CalculateGST(decimal amount) => amount * GST_RATE / 100m;

    public static bool ValidateRentalDays(int days)
    {
        if (days < 1 || days > MAX_RENTAL_DAYS)
        {
            Console.WriteLine($"Rental days must be between 1 and {MAX_RENTAL_DAYS}.");
            return false;
        }
        return true;
    }

    public virtual void DisplayVehicleDetails()
    {
        Console.WriteLine("========================================");
        Console.WriteLine("           VEHICLE DETAILS");
        Console.WriteLine("========================================");
        Console.WriteLine($"Vehicle ID          : {VehicleId}");
        Console.WriteLine($"Vehicle Name        : {VehicleName}");
        Console.WriteLine($"Registration Number : {RegistrationNumber}");
        Console.WriteLine($"Rental Price/Day    : Rs. {RentalPricePerDay}");
        Console.WriteLine($"Availability        : {(IsAvailable ? "Available" : "Rented")}");
    }

    public void RentVehicle() => isAvailable = false;

    public void ReturnVehicle() => isAvailable = true;

    public virtual decimal CalculateRental(int days) => RentalPricePerDay * days;

    public void UpdateRentalPrice(decimal price)
    {
        RentalPricePerDay = price;
    }

    public static void CalculateRentalBill(decimal rentalPricePerDay, int rentalDays,
        out decimal baseRentalAmount, out decimal gstAmount, out decimal finalRentalAmount)
    {
        baseRentalAmount = rentalPricePerDay * rentalDays;
        gstAmount = CalculateGST(baseRentalAmount);
        finalRentalAmount = baseRentalAmount + gstAmount;
    }

    public static void DisplayRentalPrice(in decimal rentalPrice)
    {
        Console.WriteLine($"Rental price: Rs. {rentalPrice}");
        // rentalPrice cannot be reassigned because it is an in parameter.
    }

    public static decimal CalculateTotalAdditionalCharges(params decimal[] charges)
    {
        decimal total = 0m;
        foreach (decimal charge in charges)
            total += charge;
        return total;
    }

    public static void DemonstrateCasting()
    {
        byte small = 10;
        int fromByte = small;
        int integer = 123;
        long fromInt = integer;
        double fromIntDouble = integer;
        char character = 'A';
        int fromChar = character;
        Console.WriteLine($"Implicit casts: byte {small}->{fromByte}, int->long {fromInt}, int->double {fromIntDouble}, char->int {fromChar}");

        double fraction = 123.75;
        decimal decimalValue = 456.78m;
        long longValue = 789;
        int charCode = 66;
        int doubleToInt = (int)fraction;
        int decimalToInt = (int)decimalValue;
        int longToInt = (int)longValue;
        char intToChar = (char)charCode;
        Console.WriteLine($"Explicit casts: double {fraction}->{doubleToInt}, decimal {decimalValue}->{decimalToInt}, long {longValue}->{longToInt}, int {charCode}->{intToChar}");
    }

    public string thisObjectName() => this.VehicleName;
}
