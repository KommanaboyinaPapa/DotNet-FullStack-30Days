namespace HttpResponseHandler.Exceptions;

public class SeeOtherException : RedirectionException
{
    public SeeOtherException(string requestUrl, string redirectUrl)
        : base(303, "See Other", "See another resource for the response.", requestUrl, redirectUrl) { }
}
