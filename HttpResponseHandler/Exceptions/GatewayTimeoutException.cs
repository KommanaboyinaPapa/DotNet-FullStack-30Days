namespace HttpResponseHandler.Exceptions;

public class GatewayTimeoutException : ServerErrorException
{
    public GatewayTimeoutException(string requestUrl)
        : base(504, "Gateway Timeout", "The upstream server failed to respond within the time limit.", requestUrl) { }
}
