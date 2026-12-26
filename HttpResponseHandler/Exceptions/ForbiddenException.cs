namespace HttpResponseHandler.Exceptions;

public class ForbiddenException : ClientErrorException
{
    public ForbiddenException(string requestUrl)
        : base(403, "Forbidden", "You do not have permission to access this resource.", requestUrl) { }
}
