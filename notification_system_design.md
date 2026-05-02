# Notification System Design

## Overview
The Notification System is designed to broadcast different types of events to relevant stakeholders. Notifications can be of various types such as `Placement`, `Event`, and `Result`.

## Components
1. **Notification Backend (`notification_app_be`)**
   - Built with Express.js and TypeScript.
   - Responsible for generating, retrieving, and dispatching notifications.
   - Integrates with the `logging_middleware` to ensure proper observability across all operations.

2. **Database Layer (Conceptual)**
   - To store user subscriptions and the notifications themselves.
   - Example schema fields: `ID`, `Type`, `Message`, `Timestamp`.

## Architecture Diagram
```mermaid
graph TD;
    Client-->|GET /notifications| API_Gateway;
    API_Gateway-->Notification_Service;
    Notification_Service-->Database;
    Notification_Service-->Logging_Middleware;
    Logging_Middleware-->Test_Server_Log_API;
```

## Types of Notifications
- **Placement**: Updates regarding hiring drives, interview schedules, etc.
- **Event**: General college/university events (e.g. tech-fest, farewell).
- **Result**: Exam or project review outcomes (e.g. mid-sem, external).
