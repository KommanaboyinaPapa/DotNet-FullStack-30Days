create database sqlserverDB;
USE sqlserverDB;
CREATE TABLE Departments(DeptId INT PRIMARY KEY,DeptName varchar(50) NOT NULL);
CREATE TABLE EMPLOYEES(
EmpId INT Primary key,
EmpName varchar(25) not null,
Email varchar(25) unique,
Salary DECIMAL(10,2),
City Varchar(50) Default 'Banglore',
DId INT
FOREIGN KEY (DId)
REFERENCES Departments(DeptId));

INSERT INTO Departments Values
       (1001,'Sales'),
       (1002,'R&D);

INSERT INTO EMPLOYEES(EmpId,EmpName,Email,Salary,City,DId) Values
(100,'sai','sai@gmail.com',98654.22,'vijayawada',1000),
(101,'sai teja','saiteja@gmail.com',98654.22,'ongole',1000),
(102,'ravi','ravi@gmail.com',95000.22,'darsi',1000),
(103,'raghu','raghu@gmail.com',56954.22,'chirala',1000),
(104,'vivek','vivek@gmail.com',89054.22,'kochi',1000);
