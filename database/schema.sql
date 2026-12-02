CREATE DATABASE finassist;
USE finassist;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  mode VARCHAR(50),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE expenses (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT,
  
  amount INT,
  category VARCHAR(50),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE user_profiles (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100),
  age INT,
  gmail VARCHAR(100),
  aadhar VARCHAR(20),
  pan VARCHAR(20),
  mobile VARCHAR(15),
  bank_name VARCHAR(100),
  account_number VARCHAR(50),
  ifsc_code VARCHAR(20),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

SELECT cf.total_amount, uce.status
FROM user_chit_enrollments uce
JOIN chit_funds cf ON uce.chit_id = cf.id
WHERE uce.user_id = ?

CREATE TABLE banks (
  id INT AUTO_INCREMENT PRIMARY KEY,
  bank_name VARCHAR(100),
  bank_type VARCHAR(50),
  interest_rate DECIMAL(5,2),
  processing_fee VARCHAR(50),
  max_loan_amount VARCHAR(100),
  tenure VARCHAR(100),
  prepayment_charges VARCHAR(100),
  emi_example VARCHAR(100),
  documentation TEXT
);

INSERT INTO banks 
(bank_name, bank_type, interest_rate, processing_fee, max_loan_amount, tenure, prepayment_charges, emi_example, documentation)
VALUES
('State Bank of India', 'Government', 8.40, '1%', 'Up to ₹30 Lakhs', 'Up to 30 years', 'Nil after 1 year', '₹8,600 per ₹10L for 20 yrs', 'KYC, Income Proof, Property Docs'),

('Bank of Baroda', 'Government', 8.50, '0.75%', 'Up to ₹25 Lakhs', 'Up to 25 years', 'No charges', '₹8,650 per ₹10L for 20 yrs', 'Aadhar, PAN, Salary Slip'),

('Punjab National Bank', 'Government', 8.45, '1%', 'Up to ₹20 Lakhs', 'Up to 20 years', 'Minimal charges', '₹8,630 per ₹10L for 20 yrs', 'Income & Address Proof'),

('HDFC Bank', 'Private', 8.80, '2%', 'Up to ₹40 Lakhs', 'Up to 30 years', '2% foreclosure', '₹8,900 per ₹10L for 20 yrs', 'Online & Offline Docs'),

('ICICI Bank', 'Private', 8.75, '1.5%', 'Up to ₹35 Lakhs', 'Up to 25 years', '1% after 6 months', '₹8,870 per ₹10L for 20 yrs', 'Quick Digital Approval');
