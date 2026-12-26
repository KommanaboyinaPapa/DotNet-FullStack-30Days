namespace HttpResponseHandler.Exceptions;

public class ClientErrorException : HttpResponseException
{
    public ClientErrorException(int statusCode, string statusName, string message, string requestUrl)
        : base(statusCode, statusName, message, requestUrl)
    {
    }
}
