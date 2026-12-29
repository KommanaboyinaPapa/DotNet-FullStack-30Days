int[] arr = { 10, 20, 30, 40, 50, 60 };

var result = from n in arr
             where n > 15
             select n;

foreach (var item in result)
{
    Console.WriteLine(item);
}

Console.WriteLine("-----Method Syntax------");
int[] arr1 = { 10, 20, 30, 40, 50, 60 };

var result1 = arr.Where(n => n > 15);

foreach (var item in result)
{
    Console.WriteLine(item);
}


Console.WriteLine("-----Filtering------");
 
int[] numbers = { 10, 20, 30, 40, 50 };

var result2 = numbers.Where(n => n > 25);

foreach (var n in result)
{
    Console.WriteLine(n);
}