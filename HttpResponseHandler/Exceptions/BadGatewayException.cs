namespace HttpResponseHandler.Exceptions;

public class BadGatewayException : ServerErrorException
{
    public BadGatewayException(string requestUrl)
        : base(502, "Bad Gateway", "The upstream server returned an invalid response.", requestUrl) { }
}
