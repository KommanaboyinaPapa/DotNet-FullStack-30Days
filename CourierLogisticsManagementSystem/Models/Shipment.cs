using CourierLogisticsManagementSystem.Interfaces;

namespace CourierLogisticsManagementSystem.Models;

public abstract class Shipment : ITrackable, IInsurable, IDeliverable
{
    protected Shipment(string shipmentId, string customerId, string source, string destination,
        decimal weightKg, PackageDimensions dimensions)
    {
        ShipmentId = shipmentId;
        CustomerId = customerId;
        Source = source;
        Destination = destination;
        WeightKg = weightKg;
        Dimensions = dimensions;
        Status = "Booked";
    }

    public string ShipmentId { get; }
    public string CustomerId { get; }
    public string Source { get; }
    public string Destination { get; }
    public decimal WeightKg { get; }
    public PackageDimensions Dimensions { get; }
    public string Status { get; protected set; }
    public decimal InsuranceAmount { get; protected set; } = 100m;

    public abstract decimal CalculateCharge();
    public abstract decimal CalculateCharge(decimal discountPercentage);
    public virtual string GetEstimatedDelivery() => "3-5 business days";

    public TrackingDetails Track() =>
        new(ShipmentId, Status, Status == "Delivered" ? Destination : Source, DateTime.Now);

    public decimal CalculateInsurance() => WeightKg * 2m + InsuranceAmount;
    public void UpdateStatus(string status) => Status = status;
    public void MarkDelivered() => Status = "Delivered";

    public virtual void DisplayDetails()
    {
        Console.WriteLine($"{ShipmentId} | {GetType().Name} | {Source} -> {Destination} | {WeightKg:F2} kg | {Status}");
    }
}
