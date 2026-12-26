namespace HttpResponseHandler.Exceptions;

public class InternalServerErrorException : ServerErrorException
{
    public InternalServerErrorException(string requestUrl)
        : base(500, "Internal Server Error", "An unexpected server failure occurred.", requestUrl) { }
}
