namespace HttpResponseHandler.Exceptions;

public class ServiceUnavailableException : ServerErrorException
{
    public ServiceUnavailableException(string requestUrl)
        : base(503, "Service Unavailable", "The server is temporarily unavailable.", requestUrl) { }
}
