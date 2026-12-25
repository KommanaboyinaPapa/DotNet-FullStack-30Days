namespace CourierLogisticsManagementSystem.Models;

public class DomesticShipment : Shipment
{
    public DomesticShipment(string shipmentId, string customerId, string source, string destination,
        decimal weightKg, PackageDimensions dimensions)
        : base(shipmentId, customerId, source, destination, weightKg, dimensions)
    {
    }

    public override decimal CalculateCharge() => 50m * WeightKg;

    public override decimal CalculateCharge(decimal discountPercentage)
    {
        decimal charge = CalculateCharge();
        return charge * (1m - discountPercentage / 100m);
    }

    public override string GetEstimatedDelivery() => "2-3 business days";
}
