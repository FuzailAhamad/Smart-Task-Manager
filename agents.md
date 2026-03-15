# AI Guidance Rules

This document defines guidelines for using AI tools while developing this project.

## Coding Principles

- Keep the code simple and readable
- Avoid unnecessary complexity
- Follow REST API conventions
- Maintain clear separation between frontend and backend

## Backend Rules

- API endpoints must follow REST principles
- All database interactions should use SQLAlchemy ORM
- Input validation should be performed before database operations
- API responses should be JSON formatted

## Frontend Rules

- UI components should remain modular
- Avoid large monolithic components
- Maintain clean separation between UI and API logic

## Safety Rules

- Do not modify database schema without review
- Do not introduce breaking API changes without updating frontend
- Ensure generated code is reviewed before use

## AI Usage Policy

AI-generated code must:
- be reviewed
- be tested
- not introduce unnecessary dependencies