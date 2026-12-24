namespace VehicleRentalSystem;

public class RentalConfiguration
{
    public string ConfigurationName { get; private set; }

    private RentalConfiguration()
    {
        ConfigurationName = "Default Rental Configuration";
    }

    public static RentalConfiguration Create() => new RentalConfiguration();
}
