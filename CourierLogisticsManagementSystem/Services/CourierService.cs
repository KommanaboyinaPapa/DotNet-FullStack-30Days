using CourierLogisticsManagementSystem.Exceptions;
using CourierLogisticsManagementSystem.Models;

namespace CourierLogisticsManagementSystem.Services;

public class CourierService
{
    private const int MaximumArraySize = 100;
    private readonly Customer[] _customers = new Customer[MaximumArraySize];
    private readonly Shipment[] _shipments = new Shipment[MaximumArraySize];
    private int _customerCount;
    private int _shipmentCount;
    private int _dailyBookings;
    private DateTime _bookingDate = DateTime.Today;

    public int CustomerCount => _customerCount;
    public int ShipmentCount => _shipmentCount;

    public Customer RegisterCustomer(string name, string phone, string email)
    {
        if (_customerCount >= MaximumArraySize)
            throw new InvalidOperationException("Customer capacity reached.");

        var customer = new Customer($"CUST-{Guid.NewGuid().ToString("N")[..6].ToUpperInvariant()}",
            name.Trim(), phone.Trim(), email.Trim());
        _customers[_customerCount++] = customer;
        return customer;
    }

    public Customer? FindCustomer(string customerId) =>
        _customers.Take(_customerCount).FirstOrDefault(c => c.CustomerId.Equals(customerId, StringComparison.OrdinalIgnoreCase));

    public Shipment? FindShipment(string shipmentId) =>
        _shipments.Take(_shipmentCount).FirstOrDefault(s => s.ShipmentId.Equals(shipmentId, StringComparison.OrdinalIgnoreCase));

    public Shipment BookShipment(string type, string customerId, string source, string destination,
        decimal weight, decimal length, decimal width, decimal height, decimal customsCharge = 0m)
    {
        if (DateTime.Today != _bookingDate)
        {
            _bookingDate = DateTime.Today;
            _dailyBookings = 0;
        }
        if (_dailyBookings >= 20)
            throw new DeliveryLimitExceededException();
        if (FindCustomer(customerId) is null)
            throw new InvalidOperationException($"Customer '{customerId}' was not found.");
        if (weight <= 0 || weight > 50)
            throw new InvalidWeightException("Package weight must be greater than 0 kg and at most 50 kg.");
        if (string.IsNullOrWhiteSpace(source))
            throw new InvalidDestinationException("Source cannot be empty.");
        if (string.IsNullOrWhiteSpace(destination))
            throw new InvalidDestinationException("Destination cannot be empty.");
        if (source.Equals(destination, StringComparison.OrdinalIgnoreCase))
            throw new InvalidDestinationException("Source and destination cannot be the same.");
        if (_shipmentCount >= MaximumArraySize)
            throw new InvalidOperationException("Shipment capacity reached.");

        var dimensions = new PackageDimensions(length, width, height);
        string id = $"SHIP-{Guid.NewGuid().ToString("N")[..8].ToUpperInvariant()}";
        Shipment shipment = type.ToLowerInvariant() switch
        {
            "international" => new InternationalShipment(id, customerId, source, destination, weight, dimensions, customsCharge),
            "express" => new ExpressShipment(id, customerId, source, destination, weight, dimensions),
            _ => new DomesticShipment(id, customerId, source, destination, weight, dimensions)
        };

        _shipments[_shipmentCount++] = shipment;
        _dailyBookings++;
        return shipment;
    }

    public void DisplayCustomers()
    {
        if (_customerCount == 0)
        {
            Console.WriteLine("No customers registered.");
            return;
        }
        for (int i = 0; i < _customerCount; i++)
        {
            var c = _customers[i];
            Console.WriteLine($"{c.CustomerId} | {c.Name} | {c.Phone} | {c.Email}");
        }
    }

    public void DisplayShipments()
    {
        if (_shipmentCount == 0)
        {
            Console.WriteLine("No shipments booked.");
            return;
        }
        for (int i = 0; i < _shipmentCount; i++)
            _shipments[i].DisplayDetails();
    }

    public Shipment GetShipment(string id)
    {
        var shipment = FindShipment(id);
        return shipment ?? throw new ShipmentNotFoundException(id);
    }

    public void CancelShipment(string id)
    {
        var shipment = GetShipment(id);
        shipment.UpdateStatus("Cancelled");
    }

    // Method overloading demonstrates early (compile-time) binding.
    public decimal CalculateDeliveryCharge(decimal weightKg) => 50m * weightKg;
    public decimal CalculateDeliveryCharge(decimal weightKg, decimal surcharge) => 50m * weightKg + surcharge;

    public (decimal Subtotal, decimal Gst, decimal FinalAmount) CalculateBill(decimal subtotal)
    {
        decimal gst = subtotal * 0.18m;
        return (subtotal, gst, subtotal + gst);
    }

    public (int Total, int Delivered, int InTransit, decimal BilledAmount) GetStatistics()
    {
        int delivered = 0;
        int inTransit = 0;
        decimal billed = 0m;
        for (int i = 0; i < _shipmentCount; i++)
        {
            var shipment = _shipments[i];
            if (shipment.Status == "Delivered") delivered++;
            if (shipment.Status is "In Transit" or "Out for Delivery") inTransit++;
            billed += shipment.CalculateCharge();
        }
        return (_shipmentCount, delivered, inTransit, billed);
    }
}
