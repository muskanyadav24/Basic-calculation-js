// 1. Write a JavaScript program to find the area of a triangle.

document.write("<h1> 1. Area of Triangle</h1>");
var base = 5;
        var height = 10;
        var area = (base * height)/2 ;
        console.log("Area of triangle :- " + area );
        document.write("<h4>Area of triangle :- " + area + "</h4>");


// 2.Write a JavaScript program to convert temperatures to and from Celsius, Fahrenheit.

document.write("<h1> 2. Temperature Conversion</h1>");
var celsius = 25;
        var fahrenheit = (celsius * 9/5) + 32;
        console.log("Temperature in Fahrenheit :- " + fahrenheit);
        document.write("<h4>Temperature in Fahrenheit :- " + fahrenheit + "</h4>");

        var fahrenheit = 77;
        var celsius = (fahrenheit - 32) * 5/9;
        console.log("Temperature in Celsius :- " + celsius);
        document.write("<h4>Temperature in Celsius :- " + celsius + "</h4>");

        
// 3. Write a JavaScript program to find the area of a rectangle.

document.write("<h1> 3. Area of Rectangle</h1>");
var length = 5;
        var width = 10;
        var area = length * width;
        console.log("Area of rectangle :- " + area);
        document.write("<h4>Area of rectangle :- " + area + "</h4>");


// 4. Write a JavaScript program to find the area of a circle.

document.write("<h1> 4. Area of Circle</h1>");
var radius = 7;
        var area = 3.14 * radius * radius;
        console.log("Area of circle :- " + area);
        document.write("<h4>Area of circle :- " + area + "</h4>");


// 5. Write a JavaScript program to calculate given formulas.
// a² – b² = (a-b)(a+b)
// (a-b)² = a² – 2ab + b²
// (a+b+c)² = a²+b²+c²+2ab+2ac+2bc
// (a-b-c)² = a²+b²+c²-2ab-2ac-2bc
// (a-b)³ = a³- 3a²b + 3ab² – b³

document.write("<h1> 5. Formulas Calculation</h1>");
var a = 10;
var b = 6;
var c = 4;

var formula1 = (a - b) * (a + b);
    document.write("<h4> 1. (a² - b²) = " + formula1 + "<br></h4>");
    console.log("a² - b² = " + formula1);

var formula2 = (a - b) * (a - b);
    document.write("<h4> 2. (a-b)² = " + formula2 + "<br></h4>");
    console.log(" (a-b)² = " + formula2);

var formula3 = (a + b + c) * (a + b + c);
    document.write("<h4> 3. (a+b+c)² = " + formula3 + "<br></h4>");
    console.log(" (a+b+c)² = " + formula3);

var formula4 = (a - b - c) * (a - b - c);
    document.write("<h4> 4. (a-b-c)² = " + formula4 + "<br></h4>");
    console.log(" (a-b-c)² = " + formula4);

var formula5 = (a - b) * (a - b) * (a - b);
    document.write("<h4> 5. (a-b)³ = " + formula5 + "<br></h4>");
    console.log(" (a-b)³ = " + formula5);