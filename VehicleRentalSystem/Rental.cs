namespace VehicleRentalSystem;

public class Rental
{
    public int BookingId { get; set; }
    public string CustomerName { get; set; } = "";
    public string VehicleName { get; set; } = "";
    public int RentalDays { get; set; }
    public decimal RentalPricePerDay { get; set; }
    public decimal FinalRentalAmount { get; set; }

    public decimal TotalRentalAmount => RentalPricePerDay * RentalDays;
    public decimal GSTAmount => TotalRentalAmount * Vehicle.GST_RATE / 100m;
}
