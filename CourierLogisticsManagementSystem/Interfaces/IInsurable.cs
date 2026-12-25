namespace CourierLogisticsManagementSystem.Interfaces;

public interface IInsurable
{
    decimal InsuranceAmount { get; }
    decimal CalculateInsurance();
}
