
-- =====================================================
-- SQL SERVER COMPLETE PRACTICE
-- JOINS TO SUBQUERIES
-- =====================================================

-- 1. DATABASE CREATION
CREATE DATABASE SQL_Practice;
GO

USE SQL_Practice;
GO

-- 2. TABLE CREATION

CREATE TABLE Departments
(
    DeptID INT PRIMARY KEY,
    DeptName VARCHAR(50),
    City VARCHAR(50)
);

CREATE TABLE Employees
(
    EmpID INT PRIMARY KEY,
    EmpName VARCHAR(50),
    Salary DECIMAL(10,2),
    DeptID INT NULL,
    ManagerID INT NULL,

    FOREIGN KEY (DeptID) REFERENCES Departments(DeptID)
);

-- 3. INSERT DATA

INSERT INTO Departments VALUES
(101, 'HR', 'Hyderabad'),
(102, 'IT', 'Bangalore'),
(103, 'Finance', 'Chennai'),
(104, 'Sales', 'Vijayawada'),
(105, 'Marketing', 'Delhi'),
(106, 'Operations', 'Mumbai');

INSERT INTO Employees VALUES
(1, 'Ravi', 50000, 101, NULL),
(2, 'Priya', 60000, 102, 1),
(3, 'Kiran', 45000, 102, 1),
(4, 'Sneha', 70000, 103, 1),
(5, 'Arjun', 55000, 101, 1),
(6, 'Divya', 80000, 104, 2),
(7, 'Manoj', 65000, 103, 2),
(8, 'Keerthi', 40000, NULL, 2),
(9, 'Suresh', 90000, 104, 2),
(10, 'Anu', 35000, 102, 3);

-- =====================================================
-- 4. JOINS
-- =====================================================

-- INNER JOIN
SELECT e.EmpName, d.DeptName
FROM Employees e
INNER JOIN Departments d
ON e.DeptID = d.DeptID;

-- LEFT JOIN
SELECT e.EmpName, d.DeptName
FROM Employees e
LEFT JOIN Departments d
ON e.DeptID = d.DeptID;

-- RIGHT JOIN
SELECT e.EmpName, d.DeptName
FROM Employees e
RIGHT JOIN Departments d
ON e.DeptID = d.DeptID;

-- FULL OUTER JOIN
SELECT e.EmpName, d.DeptName
FROM Employees e
FULL OUTER JOIN Departments d
ON e.DeptID = d.DeptID;

-- CROSS JOIN
SELECT e.EmpName, d.DeptName
FROM Employees e
CROSS JOIN Departments d;

-- SELF JOIN
SELECT e.EmpName AS Employee,
       m.EmpName AS Manager
FROM Employees e
LEFT JOIN Employees m
ON e.ManagerID = m.EmpID;

-- EMPLOYEES WORKING IN IT
SELECT e.EmpName, d.DeptName
FROM Employees e
INNER JOIN Departments d
ON e.DeptID = d.DeptID
WHERE d.DeptName = 'IT';

-- EMPLOYEES EARNING MORE THAN 50000
SELECT e.EmpName, e.Salary, d.DeptName
FROM Employees e
INNER JOIN Departments d
ON e.DeptID = d.DeptID
WHERE e.Salary > 50000;

-- =====================================================
-- 5. AGGREGATE FUNCTIONS
-- =====================================================

-- TOTAL SALARY
SELECT SUM(Salary) AS TotalSalary
FROM Employees;

-- AVERAGE SALARY
SELECT AVG(Salary) AS AverageSalary
FROM Employees;

-- MAXIMUM SALARY
SELECT MAX(Salary) AS MaximumSalary
FROM Employees;

-- MINIMUM SALARY
SELECT MIN(Salary) AS MinimumSalary
FROM Employees;

-- TOTAL EMPLOYEES
SELECT COUNT(*) AS TotalEmployees
FROM Employees;

-- =====================================================
-- 6. GROUP BY AND HAVING
-- =====================================================

-- DEPARTMENT-WISE TOTAL SALARY
SELECT DeptID, SUM(Salary) AS TotalSalary
FROM Employees
GROUP BY DeptID;

-- DEPARTMENT-WISE AVERAGE SALARY
SELECT DeptID, AVG(Salary) AS AverageSalary
FROM Employees
GROUP BY DeptID;

-- DEPARTMENT-WISE EMPLOYEE COUNT
SELECT DeptID, COUNT(*) AS EmployeeCount
FROM Employees
GROUP BY DeptID;

-- DEPARTMENTS HAVING MORE THAN 2 EMPLOYEES
SELECT DeptID, COUNT(*) AS EmployeeCount
FROM Employees
GROUP BY DeptID
HAVING COUNT(*) > 2;

-- DEPARTMENTS HAVING TOTAL SALARY ABOVE 100000
SELECT DeptID, SUM(Salary) AS TotalSalary
FROM Employees
GROUP BY DeptID
HAVING SUM(Salary) > 100000;

-- DEPARTMENT-WISE SALARY IN DESCENDING ORDER
SELECT DeptID, SUM(Salary) AS TotalSalary
FROM Employees
GROUP BY DeptID
ORDER BY TotalSalary DESC;

-- =====================================================
-- 7. SUBQUERIES
-- =====================================================

-- EMPLOYEES EARNING ABOVE AVERAGE SALARY
SELECT *
FROM Employees
WHERE Salary > (SELECT AVG(Salary) FROM Employees);

-- HIGHEST PAID EMPLOYEE
SELECT *
FROM Employees
WHERE Salary = (SELECT MAX(Salary) FROM Employees);

-- LOWEST PAID EMPLOYEE
SELECT *
FROM Employees
WHERE Salary = (SELECT MIN(Salary) FROM Employees);

-- EMPLOYEES EARNING MORE THAN RAVI
SELECT *
FROM Employees
WHERE Salary >
(
    SELECT Salary
    FROM Employees
    WHERE EmpName = 'Ravi'
);

-- EMPLOYEES WORKING IN IT DEPARTMENT
SELECT *
FROM Employees
WHERE DeptID =
(
    SELECT DeptID
    FROM Departments
    WHERE DeptName = 'IT'
);

-- EMPLOYEES EARNING MORE THAN HR AVERAGE SALARY
SELECT *
FROM Employees
WHERE Salary >
(
    SELECT AVG(e.Salary)
    FROM Employees e
    INNER JOIN Departments d
    ON e.DeptID = d.DeptID
    WHERE d.DeptName = 'HR'
);

-- SALARY GREATER THAN ANY FINANCE EMPLOYEE
SELECT *
FROM Employees
WHERE Salary > ANY
(
    SELECT e.Salary
    FROM Employees e
    INNER JOIN Departments d
    ON e.DeptID = d.DeptID
    WHERE d.DeptName = 'Finance'
);

-- SALARY GREATER THAN ALL FINANCE EMPLOYEES
SELECT *
FROM Employees
WHERE Salary > ALL
(
    SELECT e.Salary
    FROM Employees e
    INNER JOIN Departments d
    ON e.DeptID = d.DeptID
    WHERE d.DeptName = 'Finance'
);

-- SECOND HIGHEST SALARY
SELECT MAX(Salary) AS SecondHighestSalary
FROM Employees
WHERE Salary <
(
    SELECT MAX(Salary)
    FROM Employees
);

-- EMPLOYEES RECEIVING SECOND HIGHEST SALARY
SELECT *
FROM Employees
WHERE Salary =
(
    SELECT MAX(Salary)
    FROM Employees
    WHERE Salary <
    (
        SELECT MAX(Salary)
        FROM Employees
    )
);

-- DEPARTMENTS HAVING EMPLOYEES USING EXISTS
SELECT *
FROM Departments d
WHERE EXISTS
(
    SELECT 1
    FROM Employees e
    WHERE e.DeptID = d.DeptID
);

-- DEPARTMENTS WITHOUT EMPLOYEES
SELECT *
FROM Departments d
WHERE NOT EXISTS
(
    SELECT 1
    FROM Employees e
    WHERE e.DeptID = d.DeptID
);

-- EMPLOYEES WITHOUT DEPARTMENTS
SELECT *
FROM Employees e
WHERE NOT EXISTS
(
    SELECT 1
    FROM Departments d
    WHERE d.DeptID = e.DeptID
);

-- EMPLOYEES EARNING MORE THAN DEPARTMENT AVERAGE
SELECT *
FROM Employees e
WHERE Salary >
(
    SELECT AVG(e2.Salary)
    FROM Employees e2
    WHERE e2.DeptID = e.DeptID
);

-- THIRD HIGHEST SALARY
SELECT MAX(Salary) AS ThirdHighestSalary
FROM Employees
WHERE Salary <
(
    SELECT MAX(Salary)
    FROM Employees
    WHERE Salary <
    (
        SELECT MAX(Salary)
        FROM Employees
    )
);

-- =====================================================
-- 8. FINAL DATA VERIFICATION
-- =====================================================

SELECT * FROM Departments;
SELECT * FROM Employees;

-- =====================================================
-- END OF SQL PRACTICE
-- =====================================================
