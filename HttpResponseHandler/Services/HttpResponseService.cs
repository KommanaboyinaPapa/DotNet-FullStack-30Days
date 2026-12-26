using HttpResponseHandler.Exceptions;
using HttpResponseHandler.Models;

namespace HttpResponseHandler.Services;

public class HttpResponseService
{
    public static int TotalRequests { get; private set; }
    public static int SuccessfulResponses { get; private set; }
    public static int RedirectionResponses { get; private set; }
    public static int ClientSideErrors { get; private set; }
    public static int ServerSideErrors { get; private set; }

    private static readonly List<(DateTime Timestamp, int StatusCode, string Category, string RequestUrl)> RequestHistory = new();
    private static ApiResponse? cachedResponse;

    private static readonly HashSet<int> SupportedStatusCodes = new()
    {
        200, 201, 202, 204,
        301, 302, 303, 304, 307, 308,
        400, 401, 403, 404, 405, 408, 409, 422, 429,
        500, 501, 502, 503, 504
    };

    public void ProcessRequest(int statusCode)
    {
        string requestUrl = GetRequestUrl(statusCode);
        try
        {
            ValidateRequest(requestUrl);

            try
            {
                ApiResponse response = HandleResponse(statusCode);
                DisplayResponse(response);
            }
            catch (UnauthorizedException exception) when (exception.StatusCode == 401)
            {
                throw;
            }
            catch (TooManyRequestsException exception) when (exception.StatusCode == 429)
            {
                throw;
            }
            catch (ServiceUnavailableException exception) when (exception.StatusCode == 503)
            {
                throw;
            }
            catch (GatewayTimeoutException exception) when (exception.StatusCode == 504)
            {
                throw;
            }
        }
        catch (UnauthorizedException exception)
        {
            DisplayException(exception);
        }
        catch (TooManyRequestsException exception)
        {
            DisplayException(exception);
        }
        catch (ServiceUnavailableException exception)
        {
            DisplayException(exception);
        }
        catch (GatewayTimeoutException exception)
        {
            DisplayException(exception);
        }
        catch (MovedPermanentlyException exception)
        {
            DisplayException(exception);
        }
        catch (FoundRedirectException exception)
        {
            DisplayException(exception);
        }
        catch (SeeOtherException exception)
        {
            DisplayException(exception);
        }
        catch (TemporaryRedirectException exception)
        {
            DisplayException(exception);
        }
        catch (PermanentRedirectException exception)
        {
            DisplayException(exception);
        }
        catch (BadRequestException exception)
        {
            DisplayException(exception);
        }
        catch (ForbiddenException exception)
        {
            DisplayException(exception);
        }
        catch (NotFoundException exception)
        {
            DisplayException(exception);
        }
        catch (MethodNotAllowedException exception)
        {
            DisplayException(exception);
        }
        catch (RequestTimeoutException exception)
        {
            DisplayException(exception);
        }
        catch (ConflictException exception)
        {
            DisplayException(exception);
        }
        catch (UnprocessableContentException exception)
        {
            DisplayException(exception);
        }
        catch (InternalServerErrorException exception)
        {
            DisplayException(exception);
        }
        catch (Exceptions.NotImplementedException exception)
        {
            DisplayException(exception);
        }
        catch (BadGatewayException exception)
        {
            DisplayException(exception);
        }
        catch (RedirectionException exception)
        {
            DisplayException(exception);
        }
        catch (ClientErrorException exception)
        {
            DisplayException(exception);
        }
        catch (ServerErrorException exception)
        {
            DisplayException(exception);
        }
        catch (HttpResponseException exception)
        {
            DisplayException(exception);
        }
        catch (ArgumentOutOfRangeException exception)
        {
            Console.WriteLine($"Unsupported status code: {exception.ActualValue}");
        }
        catch (Exception exception)
        {
            Console.WriteLine($"Unexpected error: {exception.Message}");
        }
        finally
        {
            RecordRequest(statusCode, requestUrl);
            Console.WriteLine();
            Console.WriteLine("Request execution completed.");
            Console.WriteLine($"Request execution timestamp: {DateTime.Now:yyyy-MM-dd HH:mm:ss}");
            Console.WriteLine($"Total number of processed requests: {TotalRequests}");
        }
    }

    public ApiResponse HandleResponse(int statusCode)
    {
        if (!SupportedStatusCodes.Contains(statusCode))
        {
            throw new ArgumentOutOfRangeException(nameof(statusCode), statusCode, "Unsupported HTTP status code.");
        }

        string requestUrl = GetRequestUrl(statusCode);

        return statusCode switch
        {
            200 => Success(statusCode, "OK", "Request processed successfully.", new { Resource = "profile" }),
            201 => Success(statusCode, "Created", "The resource was created successfully.", new { Resource = "created" }),
            202 => Success(statusCode, "Accepted", "The request was accepted for processing.", new { Status = "pending" }),
            204 => Success(statusCode, "No Content", "The request completed with no response body.", null),
            301 => throw new MovedPermanentlyException(requestUrl, RedirectRequest()),
            302 => throw new FoundRedirectException(requestUrl, RedirectRequest()),
            303 => throw new SeeOtherException(requestUrl, RedirectRequest()),
            304 => HandleNotModified(requestUrl),
            307 => throw new TemporaryRedirectException(requestUrl, RedirectRequest()),
            308 => throw new PermanentRedirectException(requestUrl, RedirectRequest()),
            400 => throw new BadRequestException(requestUrl),
            401 => throw AuthenticateUser(),
            403 => throw AuthorizeUser(),
            404 => throw FindResource(),
            405 => throw new MethodNotAllowedException(requestUrl),
            408 => throw new RequestTimeoutException(requestUrl),
            409 => throw new ConflictException(requestUrl),
            422 => throw new UnprocessableContentException(requestUrl),
            429 => throw new TooManyRequestsException(requestUrl),
            500 => throw new InternalServerErrorException(requestUrl),
            501 => throw new Exceptions.NotImplementedException(requestUrl),
            502 => throw new BadGatewayException(requestUrl),
            503 => throw new ServiceUnavailableException(requestUrl),
            504 => throw new GatewayTimeoutException(requestUrl),
            _ => throw new ArgumentOutOfRangeException(nameof(statusCode), statusCode, "Unsupported HTTP status code.")
        };
    }

    public void ValidateRequest(string requestUrl)
    {
        if (string.IsNullOrWhiteSpace(requestUrl) || !requestUrl.StartsWith('/'))
        {
            throw new BadRequestException(requestUrl);
        }
    }

    public UnauthorizedException AuthenticateUser()
    {
        bool authenticationTokenPresent = false;
        if (!authenticationTokenPresent)
        {
            return new UnauthorizedException(GetRequestUrl(401));
        }

        throw new InvalidOperationException("Authenticated requests do not produce 401.");
    }

    public ForbiddenException AuthorizeUser()
    {
        bool hasAdminPermission = false;
        if (!hasAdminPermission)
        {
            return new ForbiddenException(GetRequestUrl(403));
        }

        throw new InvalidOperationException("Authorized requests do not produce 403.");
    }

    public NotFoundException FindResource()
    {
        bool resourceExists = false;
        if (!resourceExists)
        {
            return new NotFoundException(GetRequestUrl(404));
        }

        throw new InvalidOperationException("Existing resources do not produce 404.");
    }

    public string RedirectRequest()
    {
        return "/api/v2/profile";
    }

    public void DisplayResponse(ApiResponse response)
    {
        Console.WriteLine("========================================");
        Console.WriteLine("            HTTP RESPONSE");
        Console.WriteLine("========================================");
        Console.WriteLine($"Request URL : {GetRequestUrl(response.StatusCode)}");
        Console.WriteLine(response);
        Console.WriteLine($"Category    : {(response.StatusCode == 304 ? "Not Modified" : "Success")}");
    }

    private static ApiResponse Success(int statusCode, string statusName, string message, object? data)
    {
        ApiResponse response = new(statusCode, statusName, message, data, DateTime.Now);
        if (statusCode == 200)
        {
            cachedResponse = response;
        }
        return response;
    }

    private static ApiResponse HandleNotModified(string requestUrl)
    {
        if (cachedResponse is null)
        {
            cachedResponse = new ApiResponse(200, "OK", "Request processed successfully.", new { Resource = "profile" }, DateTime.Now);
        }

        return new ApiResponse(
            304,
            "Not Modified",
            $"Resource unchanged. Reusing cached 200 response from {requestUrl}.",
            cachedResponse,
            DateTime.Now);
    }

    private static string GetRequestUrl(int statusCode)
    {
        return statusCode switch
        {
            403 => "/api/admin/dashboard",
            404 => "/api/resources/invalid-id",
            401 => "/api/login",
            503 or 500 or 502 or 504 => "/api/reports",
            301 or 302 or 303 or 304 or 307 or 308 => "/api/v1/profile",
            _ => "/api/profile"
        };
    }

    private void DisplayException(HttpResponseException exception)
    {
        Console.WriteLine(exception is RedirectionException
            ? "========================================\n          REDIRECTION RESPONSE\n========================================"
            : exception is ClientErrorException
                ? "========================================\n          CLIENT-SIDE ERROR\n========================================"
                : "========================================\n          SERVER-SIDE ERROR\n========================================");
        Console.WriteLine($"Request URL : {exception.RequestUrl}");
        Console.WriteLine($"Status Code : {exception.StatusCode}");
        Console.WriteLine($"Status Name : {exception.StatusName}");
        Console.WriteLine($"Exception   : {exception.GetType().Name}");
        if (exception is RedirectionException redirection)
        {
            Console.WriteLine($"Redirect URL: {redirection.RedirectUrl}");
        }
        Console.WriteLine($"Message     : {exception.Message}");
    }

    private static void RecordRequest(int statusCode, string requestUrl)
    {
        TotalRequests++;
        string category;
        if (statusCode is >= 200 and < 300)
        {
            SuccessfulResponses++;
            category = "Success";
        }
        else if (statusCode is >= 300 and < 400)
        {
            RedirectionResponses++;
            category = "Redirection";
        }
        else if (statusCode is >= 400 and < 500)
        {
            ClientSideErrors++;
            category = "Client Error";
        }
        else if (statusCode is >= 500 and < 600)
        {
            ServerSideErrors++;
            category = "Server Error";
        }
        else
        {
            category = "Unsupported";
        }
        RequestHistory.Add((DateTime.Now, statusCode, category, requestUrl));
    }

    public static IReadOnlyList<(DateTime Timestamp, int StatusCode, string Category, string RequestUrl)> GetRequestHistory()
        => RequestHistory;

    public static (int TotalRequests, int SuccessfulResponses, int RedirectionResponses, int ClientSideErrors, int ServerSideErrors) GetResponseStatistics()
        => (TotalRequests, SuccessfulResponses, RedirectionResponses, ClientSideErrors, ServerSideErrors);
}
