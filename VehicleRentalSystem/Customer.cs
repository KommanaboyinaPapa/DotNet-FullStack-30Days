namespace VehicleRentalSystem;

public class Customer
{
    private string customerPin = "";

    public string CustomerName { get; set; } = "";
    public string CustomerEmail { get; set; } = "";
    public string PhoneNumber { get; set; } = "";
    public int Age { get; set; }
    public string City { get; set; } = "";

    public string CustomerPin
    {
        set
        {
            if (value.Length == 4 && value.All(char.IsDigit))
                customerPin = value;
            else
                Console.WriteLine("PIN must contain exactly four digits.");
        }
    }
}
