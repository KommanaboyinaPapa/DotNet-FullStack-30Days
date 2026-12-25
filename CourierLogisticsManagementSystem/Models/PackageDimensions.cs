namespace CourierLogisticsManagementSystem.Models;

// A struct is a value type: assignments copy the value rather than a reference.
public readonly struct PackageDimensions
{
    public PackageDimensions(decimal lengthCm, decimal widthCm, decimal heightCm)
    {
        LengthCm = lengthCm;
        WidthCm = widthCm;
        HeightCm = heightCm;
    }

    public decimal LengthCm { get; }
    public decimal WidthCm { get; }
    public decimal HeightCm { get; }
    public decimal VolumeCubicCm => LengthCm * WidthCm * HeightCm;
    public decimal VolumetricWeightKg => VolumeCubicCm / 5000m;
}
