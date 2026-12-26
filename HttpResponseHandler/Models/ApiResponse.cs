namespace HttpResponseHandler.Models;

public record ApiResponse(
    int StatusCode,
    string StatusName,
    string Message,
    object? Data,
    DateTime Timestamp)
{
    public override string ToString()
        => $"Status Code : {StatusCode}{Environment.NewLine}" +
           $"Status Name : {StatusName}{Environment.NewLine}" +
           $"Message     : {Message}{Environment.NewLine}" +
           $"Timestamp   : {Timestamp:yyyy-MM-dd HH:mm:ss}";
}
