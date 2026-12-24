namespace VehicleRentalSystem;

public class RentalService
{
    private static int nextBookingId = 1001;
    public List<Vehicle> Vehicles { get; } = new();
    public List<Rental> Rentals { get; } = new();

    public void DisplayAllVehicles()
    {
        foreach (Vehicle vehicle in Vehicles)
            vehicle.DisplayVehicleDetails();
    }

    public void DisplayAvailableVehicles()
    {
        foreach (Vehicle vehicle in Vehicles.Where(v => v.IsAvailable))
            vehicle.DisplayVehicleDetails();
    }

    public void RegisterCustomer(string customerName, string email, string phoneNumber, int age, string city)
    {
        Customer customer = new()
        {
            CustomerName = customerName,
            CustomerEmail = email,
            PhoneNumber = phoneNumber,
            Age = age,
            City = city
        };
        customer.CustomerPin = "1234";
        Console.WriteLine($"Customer registered: {customer.CustomerName}, {customer.City}");
    }

    public void SearchVehicle(int vehicleId)
    {
        Vehicle? vehicle = Vehicles.FirstOrDefault(v => v.VehicleId == vehicleId);
        if (vehicle == null) Console.WriteLine("Vehicle not found.");
        else vehicle.DisplayVehicleDetails();
    }

    public void SearchVehicle(string vehicleName)
    {
        var matches = Vehicles.Where(v => v.VehicleName.Contains(vehicleName, StringComparison.OrdinalIgnoreCase)).ToList();
        if (matches.Count == 0) Console.WriteLine("Vehicle not found.");
        else matches.ForEach(v => v.DisplayVehicleDetails());
    }

    public void SearchVehicle(decimal maximumRentalPrice)
    {
        var matches = Vehicles.Where(v => v.RentalPricePerDay <= maximumRentalPrice).ToList();
        if (matches.Count == 0) Console.WriteLine("No vehicle found within that price.");
        else matches.ForEach(v => v.DisplayVehicleDetails());
    }

    public static decimal CalculateBill(decimal price) => price;

    public static decimal CalculateBill(decimal price, int days) => price * days;

    public static decimal CalculateBill(decimal price, int days, decimal discount)
    {
        decimal amount = price * days;
        return amount - amount * discount / 100m;
    }

    public void DisplayBooking(int bookingId, string customerName)
    {
        Console.WriteLine($"Booking ID: {bookingId}, Customer: {customerName}");
    }

    public void DisplayBooking(string customerName, int bookingId)
    {
        Console.WriteLine($"Customer: {customerName}, Booking ID: {bookingId}");
    }

    public void DemonstrateOverloads()
    {
        Console.WriteLine($"CalculateBill: {CalculateBill(1000m)}, {CalculateBill(1000m, 3)}, {CalculateBill(1000m, 3, 10m)}");
        DisplayBooking(1001, "Ravi");
        DisplayBooking("Ravi", 1001);
    }

    public void BookVehicle(int vehicleId, string customerName, int rentalDays = 1,
        bool insuranceRequired = false, decimal discountPercentage = 0m)
    {
        Vehicle? vehicle = Vehicles.FirstOrDefault(v => v.VehicleId == vehicleId);
        if (vehicle == null)
        {
            Console.WriteLine("Vehicle not found.");
            return;
        }
        if (!vehicle.IsAvailable)
        {
            Console.WriteLine("Vehicle is currently not available.");
            return;
        }
        if (!Vehicle.ValidateRentalDays(rentalDays))
            return;
        if (discountPercentage < 0 || discountPercentage > 100)
        {
            Console.WriteLine("Discount percentage must be between 0 and 100.");
            return;
        }

        decimal baseAmount = vehicle.RentalPricePerDay * rentalDays;
        decimal extraCharge = vehicle switch
        {
            Car => 500m,
            Bike => 100m,
            Truck => 1000m,
            _ => 0m
        };
        decimal insuranceCharge = insuranceRequired ? 300m : 0m;
        decimal subtotal = baseAmount + extraCharge + insuranceCharge;
        decimal discountAmount = subtotal * discountPercentage / 100m;
        decimal taxableAmount = subtotal - discountAmount;
        decimal gstAmount = taxableAmount * Vehicle.GST_RATE / 100m;
        decimal finalAmount = taxableAmount + gstAmount;

        Rental rental = new()
        {
            BookingId = nextBookingId++,
            CustomerName = customerName,
            VehicleName = vehicle.VehicleName,
            RentalDays = rentalDays,
            RentalPricePerDay = vehicle.RentalPricePerDay,
            FinalRentalAmount = finalAmount
        };
        Rentals.Add(rental);
        vehicle.RentVehicle();
        Vehicle.totalBookings++;
        Vehicle.totalRevenue += finalAmount;

        Console.WriteLine("\n========================================");
        Console.WriteLine("            RENTAL INVOICE");
        Console.WriteLine("========================================");
        Console.WriteLine($"Booking ID          : {rental.BookingId}");
        Console.WriteLine($"Customer Name       : {customerName}");
        Console.WriteLine($"Vehicle Name        : {vehicle.VehicleName}");
        Console.WriteLine($"Rental Days         : {rentalDays}");
        Console.WriteLine();
        Console.WriteLine($"Base Rental Amount  : Rs. {baseAmount}");
        Console.WriteLine($"Vehicle/Extra Charge: Rs. {extraCharge}");
        Console.WriteLine($"Insurance Charge    : Rs. {insuranceCharge}");
        Console.WriteLine($"Subtotal            : Rs. {subtotal}");
        Console.WriteLine($"Discount ({discountPercentage}%)      : Rs. {discountAmount}");
        Console.WriteLine($"Taxable Amount      : Rs. {taxableAmount}");
        Console.WriteLine($"GST (18%)           : Rs. {gstAmount}");
        Console.WriteLine("----------------------------------------");
        Console.WriteLine($"Final Rental Amount : Rs. {finalAmount}");
        Console.WriteLine("----------------------------------------");
        Console.WriteLine("Vehicle Booked Successfully!");
    }

    public void DisplayBookingHistory()
    {
        if (Rentals.Count == 0)
        {
            Console.WriteLine("No bookings.");
            return;
        }
        foreach (Rental rental in Rentals)
        {
            Console.WriteLine($"{rental.BookingId} | {rental.CustomerName} | {rental.VehicleName} | " +
                              $"{rental.RentalDays} days | Rs. {rental.FinalRentalAmount}");
        }
    }

    public void DemonstrateAdditionalCharges()
    {
        Console.WriteLine($"Zero: {Vehicle.CalculateTotalAdditionalCharges()}");
        Console.WriteLine($"Two: {Vehicle.CalculateTotalAdditionalCharges(100m, 500m)}");
        Console.WriteLine($"Three: {Vehicle.CalculateTotalAdditionalCharges(100m, 500m, 200m)}");
        Console.WriteLine($"Five: {Vehicle.CalculateTotalAdditionalCharges(100m, 500m, 200m, 50m, 25m)}");
    }

    public void DemonstrateOutAndIn()
    {
        Vehicle.CalculateRentalBill(1000m, 5, out decimal baseAmount, out decimal gstAmount, out decimal finalAmount);
        Console.WriteLine($"Out example - Base: Rs. {baseAmount}, GST: Rs. {gstAmount}, Final: Rs. {finalAmount}");
        decimal price = 1500m;
        Vehicle.DisplayRentalPrice(in price);
    }

    public void DemonstrateDowncasting()
    {
        foreach (Vehicle vehicle in Vehicles)
        {
            if (vehicle is Car car)
                Console.WriteLine($"Downcast Car: {car.VehicleName}, seats {car.NumberOfSeats}");
            else if (vehicle is Bike bike)
                Console.WriteLine($"Downcast Bike: {bike.VehicleName}, capacity {bike.EngineCapacity}");
            else if (vehicle is Truck truck)
                Console.WriteLine($"Downcast Truck: {truck.VehicleName}, wheels {truck.NumberOfWheels}");
        }
    }
}
