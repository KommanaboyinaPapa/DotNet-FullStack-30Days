SELECT * FROM Accounts;
SELECT * FROM Banks;
SELECT * FROM Branches;

INSERT INTO Banks (bankId, name, establishedDate)
VALUES
(100, 'SBI', '2000-02-25'),
(101, 'IDFC', '2000-05-25'),
(102, 'HDFC', '1999-02-04'),
(103, 'KOTAK', '2000-02-25'),
(104, 'Andhra Bank', '2000-09-25');

INSERT INTO Branches
(branchID, branchName, IFSCcode, BankId, manager)
VALUES
(1001, 'Vijayawada', 'SBIN0012451', 100, 'Ramesh'),
(1002, 'Guntur', 'IDFC0012451', 101, 'Suresh'),
(1003, 'Hyderabad', 'HDFC0010001', 102, 'Rajesh'),
(1004, 'Kochi', 'KOTAK001247', 103, 'Mahesh'),
(1005, 'Gudivada', 'ANDB0012451', 104, 'Ganesh');

INSERT INTO Accounts
(accountNo, holderName, phone, bankId, branchId)
VALUES
(98745, 'rajesh', 4561230789, 100, 1001),
(98746, 'shiva', 651230789, 101, 1002),
(98747, 'druwa', 7551230789, 102, 1003),
(98748, 'prajwal', 8569230789, 103, 1004),
(98749, 'ganesh', 8561232789, 104, 1005);

SELECT
    a.accountNo,
    a.holderName,
    a.phone,
    b.name AS bankName,
    br.branchName,
    br.IFSCcode
FROM Accounts a
INNER JOIN Banks b
    ON a.bankId = b.bankId
INNER JOIN Branches br
    ON a.branchId = br.branchID;

SELECT
    a.accountNo,
    a.holderName,
    a.phone,
    b.name AS bankName,
    br.branchName,
    br.IFSCcode
FROM Accounts a
FULL OUTER JOIN Banks b
    ON a.bankId = b.bankId
FULL OUTER JOIN Branches br
    ON a.branchId = br.branchID;


SELECT
    a.accountNo,
    a.holderName,
    b.bankId,
    b.name AS bankName
FROM Accounts a
CROSS JOIN Banks b;

--projections->projecting required colums instead of entire table
 
 SELECT accountNo, holderName
FROM Accounts;

---GROUPING----
SELECT
    e.City,
    d.DeptName,
    SUM(e.Salary) AS TOTAL_SALARY,
    AVG(e.Salary) AS AVG_SALARY,
    MAX(e.Salary) AS MAX_SALARY,
    MIN(e.Salary) AS MIN_SALARY
FROM EMPLOYEES e
INNER JOIN DEPARTMENTS d
    ON e.DId = d.DeptId
GROUP BY
    e.City,
    d.DeptName;

--HAVING---