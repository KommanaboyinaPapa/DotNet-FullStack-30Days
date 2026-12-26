using HttpResponseHandler.Services;

HttpResponseService service = new();

while (true)
{
    Console.WriteLine();
    Console.WriteLine("========================================");
    Console.WriteLine("      HTTP RESPONSE HANDLING SYSTEM");
    Console.WriteLine("========================================");
    Console.WriteLine();
    Console.WriteLine("1. Simulate Successful Response");
    Console.WriteLine("2. Simulate Redirection Response");
    Console.WriteLine("3. Simulate Client-Side Error");
    Console.WriteLine("4. Simulate Server-Side Error");
    Console.WriteLine("5. Enter Custom HTTP Status Code");
    Console.WriteLine("6. Display Request History");
    Console.WriteLine("7. Display Response Statistics");
    Console.WriteLine("8. Exit");
    Console.WriteLine();
    Console.Write("Enter your choice: ");

    if (!int.TryParse(Console.ReadLine(), out int choice))
    {
        Console.WriteLine("Please enter a menu number from 1 to 8.");
        continue;
    }

    switch (choice)
    {
        case 1:
            Console.WriteLine("Available codes: 200, 201, 202, 204");
            ProcessStatus();
            break;
        case 2:
            Console.WriteLine("Available codes: 301, 302, 303, 304, 307, 308");
            ProcessStatus();
            break;
        case 3:
            Console.WriteLine("Available codes: 400, 401, 403, 404, 405, 408, 409, 422, 429");
            ProcessStatus();
            break;
        case 4:
            Console.WriteLine("Available codes: 500, 501, 502, 503, 504");
            ProcessStatus();
            break;
        case 5:
            Console.WriteLine("Enter any supported or unsupported HTTP status code:");
            ProcessStatus();
            break;
        case 6:
            DisplayHistory();
            break;
        case 7:
            DisplayStatistics();
            break;
        case 8:
            Console.WriteLine("Exiting HTTP Response Handling System.");
            return;
        default:
            Console.WriteLine("Please enter a menu number from 1 to 8.");
            break;
    }
}

void ProcessStatus()
{
    Console.Write("Enter status code: ");
    if (int.TryParse(Console.ReadLine(), out int statusCode))
    {
        service.ProcessRequest(statusCode);
    }
    else
    {
        Console.WriteLine("Invalid status code.");
    }
}

void DisplayHistory()
{
    Console.WriteLine("========================================");
    Console.WriteLine("           REQUEST HISTORY");
    Console.WriteLine("========================================");
    IReadOnlyList<(DateTime Timestamp, int StatusCode, string Category, string RequestUrl)> history =
        HttpResponseService.GetRequestHistory();

    if (history.Count == 0)
    {
        Console.WriteLine("No requests have been processed.");
        return;
    }

    foreach ((DateTime timestamp, int statusCode, string category, string requestUrl) in history)
    {
        Console.WriteLine($"{timestamp:yyyy-MM-dd HH:mm:ss} | {statusCode} | {category,-13} | {requestUrl}");
    }
}

void DisplayStatistics()
{
    (int total, int successful, int redirection, int clientErrors, int serverErrors) =
        HttpResponseService.GetResponseStatistics();

    Console.WriteLine("========================================");
    Console.WriteLine("          RESPONSE STATISTICS");
    Console.WriteLine("========================================");
    Console.WriteLine($"Total Requests       : {total}");
    Console.WriteLine($"Successful Responses : {successful}");
    Console.WriteLine($"Redirection Responses: {redirection}");
    Console.WriteLine($"Client-Side Errors   : {clientErrors}");
    Console.WriteLine($"Server-Side Errors   : {serverErrors}");
}
