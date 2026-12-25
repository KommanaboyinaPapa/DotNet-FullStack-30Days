namespace CourierLogisticsManagementSystem.Models;

// Multilevel inheritance: Shipment -> DomesticShipment -> ExpressShipment.
public class ExpressShipment : DomesticShipment
{
    public ExpressShipment(string shipmentId, string customerId, string source, string destination,
        decimal weightKg, PackageDimensions dimensions)
        : base(shipmentId, customerId, source, destination, weightKg, dimensions)
    {
    }

    public override decimal CalculateCharge() => base.CalculateCharge() + 200m;
    public override decimal CalculateCharge(decimal discountPercentage) =>
        CalculateCharge() * (1m - discountPercentage / 100m);
    public override string GetEstimatedDelivery() => "Next business day";
}
