using CourierLogisticsManagementSystem.Exceptions;
using CourierLogisticsManagementSystem.Models;
using CourierLogisticsManagementSystem.Services;
using CourierLogisticsManagementSystem.Utilities;

namespace CourierLogisticsManagementSystem;

internal static class Program
{
    private static readonly CourierService Service = new();

    private static void Main()
    {
        DemonstrateConcepts();

        while (true)
        {
            Console.WriteLine("\n========================================");
            Console.WriteLine(" COURIER AND LOGISTICS MANAGEMENT");
            Console.WriteLine("========================================");
            Console.WriteLine("1. Register Customer");
            Console.WriteLine("2. Book Domestic Shipment");
            Console.WriteLine("3. Book International Shipment");
            Console.WriteLine("4. Book Express Shipment");
            Console.WriteLine("5. Display All Shipments");
            Console.WriteLine("6. Track Shipment");
            Console.WriteLine("7. Calculate Delivery Charges");
            Console.WriteLine("8. Calculate Package Dimensions");
            Console.WriteLine("9. Update Delivery Status");
            Console.WriteLine("10. Cancel Shipment");
            Console.WriteLine("11. Display Shipment Statistics");
            Console.WriteLine("12. Exit");

            int choice = InputReader.ReadInt("Enter choice: ");
            try
            {
                switch (choice)
                {
                    case 1: RegisterCustomer(); break;
                    case 2: BookShipment("Domestic"); break;
                    case 3: BookShipment("International"); break;
                    case 4: BookShipment("Express"); break;
                    case 5: Service.DisplayShipments(); break;
                    case 6: TrackShipment(); break;
                    case 7: CalculateDeliveryCharges(); break;
                    case 8: CalculatePackageDimensions(); break;
                    case 9: UpdateStatus(); break;
                    case 10: CancelShipment(); break;
                    case 11: DisplayStatistics(); break;
                    case 12:
                        Console.WriteLine("Thank you for using Courier Management.");
                        return;
                    default: Console.WriteLine("Invalid menu option."); break;
                }
            }
            catch (InvalidWeightException ex) { Console.WriteLine($"Weight error: {ex.Message}"); }
            catch (ShipmentNotFoundException ex) { Console.WriteLine($"Shipment error: {ex.Message}"); }
            catch (InvalidDestinationException ex) { Console.WriteLine($"Destination error: {ex.Message}"); }
            catch (DeliveryLimitExceededException ex) { Console.WriteLine($"Booking limit error: {ex.Message}"); }
            catch (FormatException ex) { Console.WriteLine($"Input format error: {ex.Message}"); }
            catch (Exception ex) { Console.WriteLine($"Unexpected error: {ex.Message}"); }
            finally { Console.WriteLine("Operation attempt complete."); }
        }
    }

    private static void RegisterCustomer()
    {
        string name = InputReader.ReadText("Customer name: ");
        string phone = InputReader.ReadText("Phone: ");
        string email = InputReader.ReadText("Email: ");
        if (string.IsNullOrWhiteSpace(name))
        {
            Console.WriteLine("Name cannot be empty.");
            return;
        }
        Customer customer = Service.RegisterCustomer(name, phone, email);
        Console.WriteLine($"Customer registered: {customer.CustomerId}");

        // Records use value-based equality and with expressions create copies.
        Customer copy = customer with { Phone = phone };
        Console.WriteLine($"Record equality: {customer == copy}");
    }

    private static void BookShipment(string type)
    {
        Service.DisplayCustomers();
        string customerId = InputReader.ReadText("Customer ID: ");
        string source = InputReader.ReadText("Source: ");
        string destination = InputReader.ReadText("Destination: ");
        decimal weight = InputReader.ReadDecimal("Weight (kg): ");
        decimal length = InputReader.ReadDecimal("Length (cm): ");
        decimal width = InputReader.ReadDecimal("Width (cm): ");
        decimal height = InputReader.ReadDecimal("Height (cm): ");
        decimal customs = type == "International" ? InputReader.ReadDecimal("Customs charge: ") : 0m;

        Shipment shipment = Service.BookShipment(type, customerId, source, destination,
            weight, length, width, height, customs);
        Console.WriteLine($"Shipment booked successfully: {shipment.ShipmentId}");
        Console.WriteLine($"Charge: Rs. {shipment.CalculateCharge():N2}");
    }

    private static void TrackShipment()
    {
        string id = InputReader.ReadText("Shipment ID: ");
        Shipment shipment = Service.GetShipment(id);
        TrackingDetails details = shipment.Track();
        Console.WriteLine($"Tracking: {details.ShipmentId} | {details.Status} | {details.Location} | {details.UpdatedAt}");
    }

    private static void CalculateDeliveryCharges()
    {
        string id = InputReader.ReadText("Shipment ID (or blank for weight quote): ");
        if (!string.IsNullOrWhiteSpace(id))
        {
            Shipment shipment = Service.GetShipment(id);
            decimal charge = shipment.CalculateCharge();
            var (subtotal, gst, finalAmount) = Service.CalculateBill(charge);
            Console.WriteLine($"Subtotal: Rs. {subtotal:N2}");
            Console.WriteLine($"GST (18%): Rs. {gst:N2}");
            Console.WriteLine($"Final amount: Rs. {finalAmount:N2}");
        }
        else
        {
            decimal weight = InputReader.ReadDecimal("Weight (kg): ");
            Console.WriteLine($"Overloaded domestic charge: Rs. {Service.CalculateDeliveryCharge(weight):N2}");
            Console.WriteLine($"With surcharge: Rs. {Service.CalculateDeliveryCharge(weight, 25m):N2}");
        }
    }

    private static void CalculatePackageDimensions()
    {
        decimal length = InputReader.ReadDecimal("Length (cm): ");
        decimal width = InputReader.ReadDecimal("Width (cm): ");
        decimal height = InputReader.ReadDecimal("Height (cm): ");
        PackageDimensions original = new(length, width, height);
        PackageDimensions copy = original; // Struct assignment copies the value.
        Console.WriteLine($"Volume: {original.VolumeCubicCm:N2} cubic cm");
        Console.WriteLine($"Volumetric weight: {original.VolumetricWeightKg:N2} kg");
        Console.WriteLine($"Struct copy has the same values: {copy.VolumeCubicCm == original.VolumeCubicCm}");
    }

    private static void UpdateStatus()
    {
        string id = InputReader.ReadText("Shipment ID: ");
        Shipment shipment = Service.GetShipment(id);
        Console.WriteLine("Choose: 1 In Transit, 2 Out for Delivery, 3 Delivered");
        int choice = InputReader.ReadInt("Status: ");
        string status = choice switch
        {
            1 => "In Transit",
            2 => "Out for Delivery",
            3 => "Delivered",
            _ => throw new ArgumentException("Invalid status.")
        };
        shipment.UpdateStatus(status);
        Console.WriteLine($"Shipment status updated to {shipment.Status}");
    }

    private static void CancelShipment()
    {
        string id = InputReader.ReadText("Shipment ID: ");
        Service.CancelShipment(id);
        Console.WriteLine("Shipment cancelled.");
    }

    private static void DisplayStatistics()
    {
        var (total, delivered, inTransit, billed) = Service.GetStatistics();
        Console.WriteLine($"Total shipments: {total}");
        Console.WriteLine($"Delivered: {delivered}");
        Console.WriteLine($"In transit/out for delivery: {inTransit}");
        Console.WriteLine($"Billed subtotal: Rs. {billed:N2}");
    }

    private static void DemonstrateConcepts()
    {
        Console.WriteLine("Concept demonstrations:");

        // Late binding: the Shipment reference calls each derived override.
        Shipment domestic = new DomesticShipment("DEMO-D", "DEMO-C", "A", "B", 10m,
            new PackageDimensions(10m, 10m, 10m));
        Shipment express = new ExpressShipment("DEMO-E", "DEMO-C", "A", "C", 10m,
            new PackageDimensions(10m, 10m, 10m));
        Console.WriteLine($"Virtual/override domestic: Rs. {domestic.CalculateCharge():N2}");
        Console.WriteLine($"Virtual/override express: Rs. {express.CalculateCharge():N2}");

        // dynamic allows runtime binding and can hold different types.
        dynamic value = 10;
        Console.WriteLine($"Dynamic int: {value}");
        value = "runtime text";
        Console.WriteLine($"Dynamic string: {value}");

        DemonstrateExceptionHandling();
    }

    private static void DemonstrateExceptionHandling()
    {
        try
        {
            throw new InvalidWeightException("Demonstration: invalid weight.");
        }
        catch (InvalidWeightException ex)
        {
            Console.WriteLine(ex.Message);
        }
        catch (FormatException ex)
        {
            Console.WriteLine(ex.Message);
        }
        finally
        {
            Console.WriteLine("Exception demonstration finally block.");
        }

        try
        {
            throw new Exception("filtered demonstration");
        }
        catch (Exception ex) when (ex.Message.Contains("filtered"))
        {
            Console.WriteLine($"Exception filter caught: {ex.Message}");
        }

        try
        {
            throw new InvalidOperationException("throw/rethrow demonstration");
        }
        catch (InvalidOperationException)
        {
            Console.WriteLine("Caught an explicitly thrown exception.");
        }
    }
}
