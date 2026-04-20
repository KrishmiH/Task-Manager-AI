# Design Decisions

## 1. Overall Approach
The system was designed as a full-stack web application with clear separation between frontend, backend, and data layers. The focus was on simplicity, maintainability, and fulfilling all assessment requirements within the given time constraint.

A modular design was used to ensure that each component (API, business logic, UI) can be extended or modified independently.

---

## 2. Technology Stack Selection

### MERN Stack (MongoDB, Express, React, Node.js)
The MERN stack was selected for the following reasons:
- Full-stack JavaScript enables faster development and consistency across layers
- Strong ecosystem and community support
- Efficient handling of JSON-based APIs
- Suitable for rapid prototyping within limited time

### MongoDB (NoSQL Database)
MongoDB was chosen because:
- The assessment allows NoSQL databases
- Flexible schema design simplifies task modeling
- Easy integration with Mongoose ORM
- Reduces complexity compared to relational schema design for this use case

---

## 3. Backend Architecture

The backend follows a layered structure:

- **Routes** → handle API endpoints
- **Controllers** → manage request/response logic
- **Services** → contain business logic
- **Models** → define database schema

### Reasoning
- Improves separation of concerns
- Makes the code easier to test and maintain
- Allows business logic to be reused independently of HTTP layer

---

## 4. Data Model Design

A single `Task` model was used with the following fields:
- title
- description
- status (TODO, IN_PROGRESS, DONE)
- priority (LOW, MEDIUM, HIGH)

### Reasoning
- Keeps the system simple and focused
- Enum values enforce data consistency
- Covers all required functionality without over-complication

---

## 5. AI Feature Design

A mock AI service was implemented to generate:
- task descriptions
- task priority

### Reasoning
- The assessment recommends mock AI implementation
- Avoids dependency on external APIs (e.g., API keys, rate limits)
- Ensures consistent and testable output
- Simplifies integration and testing

### Design Choice
The AI logic was placed in a dedicated service layer (`aiService`) to:
- isolate AI logic from controllers
- allow easy replacement with a real AI API in the future

### Fallback Handling
Basic fallback logic was added to handle invalid input or failures, ensuring system reliability.

---

## 6. Frontend Architecture

The frontend was built using React with a component-based structure:

- `TaskForm` → create and update tasks
- `TaskList` → display tasks
- `TaskItem` → individual task representation

### Reasoning
- Promotes reusability and separation of UI concerns
- Keeps components simple and focused
- Improves maintainability

---

## 7. UI/UX Design Decisions

The UI was designed with a focus on usability and clarity:

- Card-based layout for better visual grouping
- Color-coded badges for status and priority
- Search and filter functionality for better interaction
- Summary dashboard for quick insights

### Reasoning
- Improves user experience without adding unnecessary complexity
- Makes the application feel more complete and interactive
- Helps users manage tasks more efficiently

---

## 8. API Design

RESTful API design was used:

- GET → retrieve data
- POST → create data
- PUT → update data
- DELETE → remove data

### Reasoning
- Follows standard web development practices
- Easy to understand and test
- Compatible with frontend and testing tools

---

## 9. Testing Strategy

The following testing approach was used:

### Unit Testing
- AI service logic tested independently
- Controller logic tested with mocked services

### Integration Testing
- API endpoint tested using Supertest

### Reasoning
- Ensures core functionality works correctly
- Verifies interaction between components
- Mocking isolates dependencies and improves test reliability

---

## 10. Trade-offs and Limitations

- Mock AI used instead of real AI integration
- No authentication or user management implemented
- UI kept lightweight instead of using full UI frameworks (e.g., Material UI)
- No pagination or advanced sorting implemented

### Reasoning
The focus was on completing all required features correctly within the given timeframe rather than adding complex features.

---

## 11. Future Improvements

- Integrate real AI API (e.g., OpenAI) for better suggestions
- Add user authentication and authorization
- Implement pagination and sorting
- Enhance UI with advanced components and animations
- Add real-time updates using WebSockets
- Improve validation and error handling

---

## 12. Conclusion

The design prioritizes simplicity, clarity, and maintainability while meeting all functional and technical requirements of the assessment. The system is structured in a way that allows future enhancements without major refactoring.