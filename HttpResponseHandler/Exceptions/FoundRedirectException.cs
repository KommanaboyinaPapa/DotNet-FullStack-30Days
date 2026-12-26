namespace HttpResponseHandler.Exceptions;

public class FoundRedirectException : RedirectionException
{
    public FoundRedirectException(string requestUrl, string redirectUrl)
        : base(302, "Found", "The requested resource was found at another location.", requestUrl, redirectUrl) { }
}
