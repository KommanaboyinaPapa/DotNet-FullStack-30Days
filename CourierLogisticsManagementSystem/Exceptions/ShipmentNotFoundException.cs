namespace CourierLogisticsManagementSystem.Exceptions;

public class ShipmentNotFoundException : Exception
{
    public ShipmentNotFoundException(string shipmentId)
        : base($"Shipment '{shipmentId}' was not found.") { }
}
