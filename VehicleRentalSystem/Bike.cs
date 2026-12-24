namespace VehicleRentalSystem;

public class Bike : Vehicle
{
    public int EngineCapacity { get; set; }
    public bool HelmetAvailable { get; set; }
    public decimal Mileage { get; set; }

    public Bike(int vehicleId, string vehicleName, decimal rentalPricePerDay, string registrationNumber,
        int engineCapacity, bool helmetAvailable, decimal mileage)
        : base(vehicleId, vehicleName, rentalPricePerDay, registrationNumber)
    {
        EngineCapacity = engineCapacity;
        HelmetAvailable = helmetAvailable;
        Mileage = mileage;
    }

    public override decimal CalculateRental(int days) => base.CalculateRental(days) + 100m;

    public override void DisplayVehicleDetails()
    {
        base.DisplayVehicleDetails();
        Console.WriteLine("Vehicle Type        : Bike");
        Console.WriteLine($"Engine Capacity     : {EngineCapacity}");
        Console.WriteLine($"Helmet Available    : {(HelmetAvailable ? "Yes" : "No")}");
        Console.WriteLine($"Mileage             : {Mileage}");
    }
}
