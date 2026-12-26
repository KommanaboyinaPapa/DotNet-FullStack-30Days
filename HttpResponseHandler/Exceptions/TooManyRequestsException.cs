namespace HttpResponseHandler.Exceptions;

public class TooManyRequestsException : ClientErrorException
{
    public TooManyRequestsException(string requestUrl)
        : base(429, "Too Many Requests", "The request limit has been exceeded.", requestUrl) { }
}
