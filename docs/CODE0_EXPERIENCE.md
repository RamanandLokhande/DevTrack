
# Code0 AI-Assisted Development Experience

## 1. Project Information

| Parameter | Details |
| --- | --- |
| Project Name | DevTrack |
| Project Type | Project and Issue Management System |
| Assignment | Frigga Cloud Software Developer Internship |
| Developer | Ramanand Vivek Lokhande |
| Development Environment | Visual Studio Code |
| AI Extension | Code0 |
| Model Provider | OpenRouter |
| Technology Stack | MERN |

## 2. Objective

The objective of using Code0 was to explore how AI-assisted development can improve developer productivity, support debugging, assist frontend development and improve code quality.

Code0 was used as a development assistant rather than a replacement for independent engineering decisions.

The overall development process involved AI assistance, manual implementation, code inspection, debugging and application testing.

## 3. Code0 Activities

### Activity 1: Code Review

**Objective**

Review existing application code and identify potential improvements in readability, maintainability and implementation quality.

**Representative Prompt**

> Review the existing DevTrack code and suggest improvements related to code quality, maintainability, error handling and component organization.

**How Code0 Was Used**

Code0 was used to review existing code and obtain suggestions for improving the implementation.

The focus areas included:

- Code readability and organization
- Reusable implementation patterns
- Potential implementation issues
- Error-handling practices
- Maintainability of the codebase

**Independent Verification**

The project's overall code quality was subsequently evaluated through manual code inspection, ESLint checks, functional testing and production builds.

AI-generated suggestions were treated as recommendations requiring developer judgment.

**Outcome**

Code review assistance provided an additional perspective on implementation quality and supported the development process.

**Key Learning**

AI-assisted code review is useful for identifying potential improvements, but suggestions must be evaluated against the actual project requirements and architecture.

---

### Activity 2: Debugging and Error Resolution

**Objective**

Use AI assistance to understand development errors and identify possible solutions.

**Representative Prompt**

> Analyze the current implementation and reported error. Identify possible root causes and suggest a solution without unnecessarily changing unrelated functionality.

**How Code0 Was Used**

Code0 was used as a debugging assistant during application development.

The debugging workflow focused on:

- Understanding reported errors
- Identifying possible root causes
- Exploring alternative solutions
- Reviewing affected implementation logic
- Supporting troubleshooting decisions

**Independent Verification**

The overall debugging process involved examining terminal output, reviewing source code, restarting development services where necessary and testing application functionality.

The final application was also evaluated through automated API integration tests.

**Outcome**

Code0 supported the troubleshooting process by providing additional explanations and possible approaches to resolving development issues.

**Key Learning**

AI-generated debugging suggestions are not always sufficient on their own. Understanding error messages, application behavior and the underlying implementation remains essential.

---

### Activity 3: Frontend Development

**Objective**

Use AI assistance while developing a modern, responsive and maintainable frontend for DevTrack.

**Representative Prompt**

> Assist with the development of React components for DevTrack while maintaining a consistent, minimalist interface, reusable components and responsive layouts.

**How Code0 Was Used**

Code0 was used to support frontend development activities.

The frontend development process focused on:

- React component development
- Component organization
- User interface consistency
- Responsive layouts
- Reusable interface patterns
- Integration with the existing application structure

**Independent Verification**

The completed frontend was evaluated through:

- Manual application interaction
- Desktop and mobile responsiveness checks
- Light and dark theme testing
- Form and navigation testing
- Frontend ESLint checks
- Production build verification

**Outcome**

Frontend development assistance supported the implementation process while final integration and application behavior were evaluated independently.

**Key Learning**

AI tools can accelerate frontend development, but component integration, state management, API communication and user experience still require developer involvement.

## 4. Development Workflow

The overall AI-assisted development workflow followed these principles:

1. Understand the project requirements.
2. Identify the implementation or debugging problem.
3. Request relevant AI assistance.
4. Review the suggested approach.
5. Implement or refine the solution.
6. Verify application behavior.
7. Test the implementation.
8. Document the results.

AI assistance was combined with manual development and independent verification throughout the project.

## 5. Challenges Faced While Using Code0

### OpenRouter Free-Tier Request Limit

Code0 was configured using OpenRouter as the model provider.

During development, the free-tier request limit was reached, which interrupted continued AI-assisted development through Code0.

### Approach Taken

To maintain development progress:

- Continued implementation through manual coding.
- Reviewed the existing application architecture.
- Used additional AI-assisted development tools where necessary.
- Continued debugging and testing independently.
- Prioritized completion of the core project requirements.

### Learning

This experience highlighted the importance of avoiding complete dependency on a single AI development tool.

Developers should be capable of understanding, maintaining, debugging and completing their applications even when AI assistance becomes unavailable.

## 6. Independent Testing and Verification

The following results represent the overall DevTrack development and verification process, including manual development and assistance from multiple tools.

They are not attributed exclusively to Code0.

| Verification Activity | Result |
| --- | --- |
| Manual Functional Testing | 33/33 passed |
| Automated API Integration Testing | 22/22 reported passes |
| Individual Automated Test Cases | 21 |
| Failed Automated Tests | 0 |
| Automated Test Execution Time | 3.01 seconds |
| Frontend ESLint | Passed |
| Frontend Production Build | Passed |
| Frontend Dependency Audit | 0 reported vulnerabilities |
| Backend Dependency Audit | 0 reported vulnerabilities |
| Cross-Account Resource Isolation | Verified for tested operations |
| Cascading Project and Task Deletion | Verified |

### Automated Testing Evidence

![Automated API Testing Results](screenshots/test-results.png)

## 7. Overall Project Performance Improvements

Route-based lazy loading and code splitting were implemented during the overall development process.

| Metric | Before Optimization | After Optimization |
| --- | ---: | ---: |
| Main JavaScript Bundle | 919.10 KB | 377.98 KB |
| Gzipped Main Bundle | 272.03 KB | 122.43 KB |

Main JavaScript bundle reduction: 58.88%.

Gzipped main bundle reduction: 55.00%.

These measurements represent production build output sizes rather than measured page-load times.

The improvements are reported as overall project achievements and are not attributed specifically to Code0.

## 8. Evaluation of Code0

### Benefits

- Provides an additional perspective during code review.
- Supports debugging and understanding implementation issues.
- Assists frontend development.
- Helps explore alternative implementation approaches.
- Supports learning during software development.

### Limitations

- AI-generated suggestions require independent verification.
- Suggestions may not always account for the complete application context.
- Generated implementations may require manual refinement.
- Usage depends on model-provider availability and request limits.
- AI assistance does not replace software testing or developer judgment.

## 9. Responsible AI Usage

The following principles guided AI-assisted development:

- Maintain developer responsibility for the final implementation.
- Avoid blindly accepting AI-generated code.
- Evaluate suggestions against project requirements.
- Verify application functionality through testing.
- Keep authentication credentials and environment secrets private.
- Document known limitations transparently.
- Distinguish AI assistance from independently verified outcomes.

The representative prompts in this document describe the purpose of each Code0 activity and are not verbatim conversation transcripts.

## 10. Conclusion

Code0 was used during the development of DevTrack for code review, debugging and frontend development.

The experience demonstrated the value of AI-assisted software development while highlighting the importance of independent technical knowledge, manual implementation, debugging and verification.

Despite encountering model-provider request limits, development continued through manual coding and additional development tools.

The completed application was evaluated through functional testing, automated API integration tests, security checks, dependency audits and production builds.

This experience reinforced the importance of using AI as a development assistant while maintaining developer ownership and accountability for the final software product.

---

**Author:** Ramanand Vivek Lokhande

**Project:** DevTrack - Project and Issue Management System

**GitHub Repository:** https://github.com/RamanandLokhande/DevTrack

**Assignment:** Frigga Cloud Software Developer Internship
