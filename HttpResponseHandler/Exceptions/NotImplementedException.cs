namespace HttpResponseHandler.Exceptions;

public class NotImplementedException : ServerErrorException
{
    public NotImplementedException(string requestUrl)
        : base(501, "Not Implemented", "The requested server functionality is not supported.", requestUrl) { }
}
