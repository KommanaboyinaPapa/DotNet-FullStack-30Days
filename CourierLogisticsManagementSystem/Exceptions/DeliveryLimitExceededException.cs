namespace CourierLogisticsManagementSystem.Exceptions;

public class DeliveryLimitExceededException : Exception
{
    public DeliveryLimitExceededException() : base("Daily booking limit of 20 shipments has been reached.") { }
}
