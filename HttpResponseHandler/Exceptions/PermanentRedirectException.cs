namespace HttpResponseHandler.Exceptions;

public class PermanentRedirectException : RedirectionException
{
    public PermanentRedirectException(string requestUrl, string redirectUrl)
        : base(308, "Permanent Redirect", "The redirect is permanent and preserves the HTTP method.", requestUrl, redirectUrl) { }
}
