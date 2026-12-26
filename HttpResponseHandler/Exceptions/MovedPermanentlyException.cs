namespace HttpResponseHandler.Exceptions;

public class MovedPermanentlyException : RedirectionException
{
    public MovedPermanentlyException(string requestUrl, string redirectUrl)
        : base(301, "Moved Permanently", "The requested resource has moved permanently.", requestUrl, redirectUrl) { }
}
