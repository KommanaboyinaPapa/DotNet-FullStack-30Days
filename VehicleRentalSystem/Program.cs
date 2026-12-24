namespace VehicleRentalSystem;

internal static class Program
{
    private static readonly RentalService Service = new();

    private static void Main()
    {
        SeedVehicles();
        Vehicle.DemonstrateCasting();
        DemonstrateConcepts();

        while (true)
        {
            Console.WriteLine("\n========================================");
            Console.WriteLine("       VEHICLE RENTAL MANAGEMENT");
            Console.WriteLine("========================================");
            Console.WriteLine("1. Add Vehicle");
            Console.WriteLine("2. Display All Vehicles");
            Console.WriteLine("3. Display Available Vehicles");
            Console.WriteLine("4. Register Customer");
            Console.WriteLine("5. Search Vehicle");
            Console.WriteLine("6. Book Vehicle");
            Console.WriteLine("7. Return Vehicle");
            Console.WriteLine("8. Calculate Rental Bill");
            Console.WriteLine("9. Display Booking History");
            Console.WriteLine("10. Display Company Statistics");
            Console.WriteLine("11. Exit");
            Console.Write("Enter your choice: ");

            if (!int.TryParse(Console.ReadLine(), out int choice))
            {
                Console.WriteLine("Please enter a number.");
                continue;
            }

            switch (choice)
            {
                case 1: AddVehicle(); break;
                case 2: Service.DisplayAllVehicles(); break;
                case 3: Service.DisplayAvailableVehicles(); break;
                case 4: RegisterCustomer(); break;
                case 5: SearchVehicle(); break;
                case 6: BookVehicle(); break;
                case 7: ReturnVehicle(); break;
                case 8: CalculateRentalBill(); break;
                case 9: Service.DisplayBookingHistory(); break;
                case 10: Vehicle.DisplayStatistics(); break;
                case 11: return;
                default: Console.WriteLine("Invalid choice."); break;
            }
        }
    }

    private static void SeedVehicles()
    {
        Service.Vehicles.Add(new Car(101, "Hyundai Creta", 1500m, "AP39AB1234", 5, "Petrol", true));
        Service.Vehicles.Add(new Car(102, "Honda City", 1800m, "AP39CD5678", 5, "Petrol", true));
        Service.Vehicles.Add(new Bike(201, "Royal Enfield", 500m, "AP39EF9012", 350, true, 35m));
        Service.Vehicles.Add(new Bike(202, "Honda Activa", 400m, "AP39GH3456", 110, true, 45m));
        Service.Vehicles.Add(new Truck(301, "Ashok Leyland", 3000m, "AP39JK7890", 12m, 6, 12000m));
        Service.Vehicles.Add(new Truck(302, "Tata LPT", 2800m, "AP39LM2468", 10m, 6, 10000m));
    }

    private static void DemonstrateConcepts()
    {
        Console.WriteLine("\nMandatory concept demonstrations:");
        Vehicle parameterless = new Vehicle();
        Vehicle twoParameter = new Vehicle(899, "Two Parameter Demo");
        Console.WriteLine($"Constructors: {parameterless.VehicleName}, {twoParameter.VehicleName}");
        Vehicle upcast = new Car(900, "Upcast Demo", 1200m, "DEMO-CAR", 4, "Diesel", true);
        upcast.DisplayVehicleDetails();
        Console.WriteLine($"Runtime polymorphic rental: Rs. {upcast.CalculateRental(2)}");

        Vehicle copySource = Service.Vehicles[0];
        Vehicle copy = new Vehicle(copySource);
        Console.WriteLine($"Copy constructor: original ID {copySource.VehicleId}, copy ID {copy.VehicleId}");

        Service.DemonstrateOutAndIn();
        Service.DemonstrateAdditionalCharges();
        Service.DemonstrateOverloads();
        Service.DemonstrateDowncasting();
        RentalConfiguration configuration = RentalConfiguration.Create();
        Console.WriteLine($"Private constructor factory: {configuration.ConfigurationName}");
    }

    private static void AddVehicle()
    {
        Console.Write("Vehicle type (Car/Bike/Truck): ");
        string type = (Console.ReadLine() ?? "").Trim().ToLowerInvariant();
        int id = ReadInt("Vehicle ID");
        Console.Write("Vehicle name: ");
        string name = Console.ReadLine() ?? "";
        decimal price = ReadDecimal("Rental price per day");
        Console.Write("Registration number: ");
        string registration = Console.ReadLine() ?? "";

        Vehicle vehicle;
        if (type == "car")
        {
            int seats = ReadInt("Number of seats");
            Console.Write("Fuel type: ");
            string fuel = Console.ReadLine() ?? "";
            vehicle = new Car(id, name, price, registration, seats, fuel, ReadYesNo("AC available"));
        }
        else if (type == "bike")
        {
            int engine = ReadInt("Engine capacity");
            decimal mileage = ReadDecimal("Mileage");
            vehicle = new Bike(id, name, price, registration, engine, ReadYesNo("Helmet available"), mileage);
        }
        else if (type == "truck")
        {
            decimal loading = ReadDecimal("Loading capacity");
            int wheels = ReadInt("Number of wheels");
            decimal maximumLoad = ReadDecimal("Maximum load");
            vehicle = new Truck(id, name, price, registration, loading, wheels, maximumLoad);
        }
        else
        {
            Console.WriteLine("Invalid vehicle type.");
            return;
        }

        Service.Vehicles.Add(vehicle);
        Console.WriteLine("Vehicle added successfully.");
    }

    private static void RegisterCustomer()
    {
        Console.Write("Customer name: ");
        string name = Console.ReadLine() ?? "";
        Console.Write("Email: ");
        string email = Console.ReadLine() ?? "";
        Console.Write("Phone: ");
        string phone = Console.ReadLine() ?? "";
        int age = ReadInt("Age");
        Console.Write("City: ");
        string city = Console.ReadLine() ?? "";

        Service.RegisterCustomer(customerName: name, city: city, age: age, phoneNumber: phone, email: email);
        Service.RegisterCustomer(age: 30, city: "Hyderabad", phoneNumber: "9876543210", email: "sample@example.com", customerName: "Sample Customer");
    }

    private static void SearchVehicle()
    {
        Console.Write("Search by (id/name/price): ");
        string choice = (Console.ReadLine() ?? "").Trim().ToLowerInvariant();
        if (choice == "id")
            Service.SearchVehicle(ReadInt("Vehicle ID"));
        else if (choice == "name")
        {
            Console.Write("Vehicle name: ");
            Service.SearchVehicle(Console.ReadLine() ?? "");
        }
        else if (choice == "price")
            Service.SearchVehicle(ReadDecimal("Maximum rental price"));
        else
            Console.WriteLine("Invalid search option.");
    }

    private static void BookVehicle()
    {
        int id = ReadInt("Vehicle ID");
        Vehicle? vehicle = Service.Vehicles.FirstOrDefault(v => v.VehicleId == id);
        if (vehicle == null)
        {
            Console.WriteLine("Vehicle not found.");
            return;
        }

        Console.Write("Customer name: ");
        string customerName = Console.ReadLine() ?? "";
        int days = ReadInt("Rental days");
        if (!Vehicle.ValidateRentalDays(days))
            return;
        bool insurance = ReadYesNo("Insurance required");
        decimal discount = ReadDecimal("Discount percentage");

        Service.BookVehicle(id, customerName, days, insuranceRequired: insurance, discountPercentage: discount);

        // Demonstrate optional parameters and named arguments.
        Console.WriteLine("Optional-parameter examples:");
        Service.BookVehicle(999, "Required Parameters Only");
    }

    private static void ReturnVehicle()
    {
        int id = ReadInt("Vehicle ID");
        Vehicle? vehicle = Service.Vehicles.FirstOrDefault(v => v.VehicleId == id);
        if (vehicle == null)
        {
            Console.WriteLine("Vehicle not found.");
            return;
        }
        vehicle.ReturnVehicle();
        Console.WriteLine("Vehicle is available again.");
    }

    private static void CalculateRentalBill()
    {
        int id = ReadInt("Vehicle ID");
        Vehicle? vehicle = Service.Vehicles.FirstOrDefault(v => v.VehicleId == id);
        if (vehicle == null)
        {
            Console.WriteLine("Vehicle not found.");
            return;
        }
        int days = ReadInt("Rental days");
        if (!Vehicle.ValidateRentalDays(days))
            return;
        Vehicle.CalculateRentalBill(vehicle.RentalPricePerDay, days, out decimal baseAmount,
            out decimal gst, out decimal finalAmount);
        Console.WriteLine($"Base Rental Amount: Rs. {baseAmount}");
        Console.WriteLine($"GST Amount: Rs. {gst}");
        Console.WriteLine($"Final Rental Amount: Rs. {finalAmount}");
        Console.WriteLine($"Overridden rental total for {vehicle.VehicleName}: Rs. {vehicle.CalculateRental(days)}");
    }

    private static int ReadInt(string label)
    {
        while (true)
        {
            Console.Write($"{label}: ");
            if (int.TryParse(Console.ReadLine(), out int value))
                return value;
            Console.WriteLine("Invalid number.");
        }
    }

    private static decimal ReadDecimal(string label)
    {
        while (true)
        {
            Console.Write($"{label}: ");
            if (decimal.TryParse(Console.ReadLine(), out decimal value))
                return value;
            Console.WriteLine("Invalid amount.");
        }
    }

    private static bool ReadYesNo(string label)
    {
        Console.Write($"{label} (y/n): ");
        return (Console.ReadLine() ?? "").Trim().StartsWith("y", StringComparison.OrdinalIgnoreCase);
    }
}
