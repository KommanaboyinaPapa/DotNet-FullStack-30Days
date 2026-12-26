namespace HttpResponseHandler.Exceptions;

public class UnauthorizedException : ClientErrorException
{
    public UnauthorizedException(string requestUrl)
        : base(401, "Unauthorized", "Authentication is required or the authentication token is invalid.", requestUrl) { }
}
