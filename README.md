
# Serverless Cloud Notes Application

### Project Documentation

## 1. Project Overview

The Serverless Cloud Notes Application is a full-stack web application built using AWS serverless services. The project demonstrates how a static frontend can securely communicate with a dynamic backend API using modern cloud architecture principles.

The system allows users to create and retrieve notes stored in DynamoDB through RESTful API endpoints.

---

## 2. Architecture Design

The application follows a decoupled serverless architecture:

Client (Browser)
→ CloudFront (CDN)
→ S3 (Static Frontend Hosting)
→ API Gateway (REST API)
→ Lambda (Business Logic)
→ DynamoDB (Database)

### Frontend Layer

* Hosted in Amazon S3
* Distributed via CloudFront
* JavaScript handles API communication using fetch()

### Backend Layer

* API Gateway (REST API)
* Lambda proxy integration enabled
* DynamoDB with composite key (noteid, notetitle)

---

## 3. Core Features

* Create Note (POST /user)
* Retrieve Note (GET /user?noteid=&notetitle=)
* Global CDN distribution via CloudFront
* CORS-enabled secure API access

---

## 4. Key Technical Learnings

### 4.1 Service Integration

Learned how to connect S3, CloudFront, API Gateway, Lambda, and DynamoDB in a production-style architecture.

### 4.2 Importance of Correct Routing

A minor issue such as a missing trailing slash in the API path resulted in 403 errors. This highlighted how precise REST API routing must be.

### 4.3 JavaScript Request Structure

The structure of the fetch() request body must exactly match Lambda expectations. Field name mismatches caused request failures, reinforcing the importance of strict naming consistency.

### 4.4 CORS Handling

Understood how CORS works, including:

* Preflight OPTIONS requests
* Access-Control-Allow-Origin header matching
* HTTP vs HTTPS origin mismatch issues

### 4.5 CloudFront Behaviors and Routing

Configured path-based routing (/user*) to forward API calls to API Gateway while serving static content from S3. Learned how cache policies, origin request policies, and invalidations affect deployment and client behavior.

---

## 5. Debugging Experience

The project involved resolving:

* 403 errors due to incorrect routing
* CORS policy mismatches
* Lambda proxy integration misunderstandings
* CloudFront origin path configuration errors
* Field naming inconsistencies between frontend and backend

These troubleshooting steps provided practical experience in real-world cloud debugging.

---

## 6. Conclusion

This project transformed theoretical knowledge of AWS serverless services into hands-on engineering experience. It demonstrated how frontend scripting, precise API configuration, and CDN routing must work together to deliver a functional, scalable web application.
