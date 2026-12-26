using System;

namespace HttpResponseHandler.Exceptions;

public class RedirectionException : HttpResponseException
{
    public string RedirectUrl { get; }

    public RedirectionException(int statusCode, string statusName, string message, string requestUrl, string redirectUrl)
        : base(statusCode, statusName, message, requestUrl)
    {
        RedirectUrl = redirectUrl;
    }
}
