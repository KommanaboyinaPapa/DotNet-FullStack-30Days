namespace CourierLogisticsManagementSystem.Models;

// Hierarchical inheritance: this and DomesticShipment derive directly from Shipment.
public class InternationalShipment : Shipment
{
    public InternationalShipment(string shipmentId, string customerId, string source, string destination,
        decimal weightKg, PackageDimensions dimensions, decimal customsCharge)
        : base(shipmentId, customerId, source, destination, weightKg, dimensions)
    {
        CustomsCharge = customsCharge;
    }

    public decimal CustomsCharge { get; }
    public override decimal CalculateCharge() => 500m * WeightKg + CustomsCharge;
    public override decimal CalculateCharge(decimal discountPercentage) =>
        CalculateCharge() * (1m - discountPercentage / 100m);
    public override string GetEstimatedDelivery() => "7-12 business days";
}
