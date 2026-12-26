namespace HttpResponseHandler.Exceptions;

public class MethodNotAllowedException : ClientErrorException
{
    public MethodNotAllowedException(string requestUrl)
        : base(405, "Method Not Allowed", "The HTTP request method is not supported.", requestUrl) { }
}
