namespace HttpResponseHandler.Exceptions;

public class ConflictException : ClientErrorException
{
    public ConflictException(string requestUrl)
        : base(409, "Conflict", "The resource already exists or conflicts with the current state.", requestUrl) { }
}
