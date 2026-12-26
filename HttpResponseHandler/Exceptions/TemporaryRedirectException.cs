namespace HttpResponseHandler.Exceptions;

public class TemporaryRedirectException : RedirectionException
{
    public TemporaryRedirectException(string requestUrl, string redirectUrl)
        : base(307, "Temporary Redirect", "The redirect is temporary and preserves the HTTP method.", requestUrl, redirectUrl) { }
}
