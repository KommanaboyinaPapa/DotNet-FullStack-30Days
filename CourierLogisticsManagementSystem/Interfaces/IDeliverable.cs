namespace CourierLogisticsManagementSystem.Interfaces;

public interface IDeliverable
{
    void UpdateStatus(string status);
    void MarkDelivered();
}
