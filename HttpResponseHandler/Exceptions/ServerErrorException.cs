namespace HttpResponseHandler.Exceptions;

public class ServerErrorException : HttpResponseException
{
    public ServerErrorException(int statusCode, string statusName, string message, string requestUrl)
        : base(statusCode, statusName, message, requestUrl)
    {
    }
}
