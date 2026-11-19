# AI MYSTERY ROOM
## Software Requirements & Technical Specification

**Document:** `SPEC.md`  
**Version:** 1.1  
**Status:** Authoritative project specification  
**Development Method:** Spec-Driven Development (SDD)  
**Purpose:** Single source of truth for Codex  
**Frontend:** React.js + Vite  
**Backend:** Node.js + Express.js  
**Database:** MongoDB + Mongoose  
**AI Provider:** Google Gemini API  

---

# 1. Project Overview

## 1.1 Project Description

AI Mystery Room is an AI-powered mystery investigation website where users create and solve fictional mysteries based on their own stories or scenarios.

The user enters a short scenario. Gemini transforms it into a complete fictional investigation with a crime or mysterious incident, suspects, evidence, clues, witness statements, and a predetermined culprit.

The user investigates the case by examining the evidence, comparing statements, identifying contradictions, and selecting the person they believe is responsible.

After the user submits their final accusation, the application reveals whether their answer is correct and explains the case using the evidence provided.

## 1.2 Core Workflow

**User Story → AI Case Generation → Evidence Investigation → Culprit Selection → Verdict**

Example:

A user enters:

"A diamond disappeared from a hotel room during a private party. Four people had access to the room."

The system creates a mystery containing:

- A case description and incident timeline.
- Four fictional suspects.
- Suspect statements and possible motives.
- WhatsApp-style fictional conversations.
- CCTV observation records.
- Photographs or image evidence, when available.
- Witness statements and investigation reports.
- Relevant clues and misleading evidence.
- One predetermined culprit.
- A private explanation of the culprit's motive and the evidence proving their involvement.

The user examines the evidence, selects one suspect, and submits an accusation.

The backend evaluates the selection and returns the official verdict.

## 1.3 Project Objectives

1. Allow users to create personalized mystery challenges.
2. Generate coherent, solvable cases using Gemini.
3. Present evidence in interactive, realistic-looking formats.
4. Encourage logical reasoning and investigation.
5. Provide accurate, consistent verdicts.
6. Save cases and progress in MongoDB.
7. Provide a responsive, accessible interface.
8. Maintain a secure and modular codebase.

## 1.4 MVP Scope

The first version must include:

- Landing page.
- Mystery creation form.
- Gemini-powered case generation.
- Difficulty selection.
- Configurable suspect count.
- Suspect profiles.
- Evidence dashboard.
- Chat evidence viewer.
- CCTV observation viewer.
- Image evidence viewer with fallback.
- Witness statements and timeline.
- Investigation notes and progress.
- Final accusation form.
- Verdict and explanation screen.
- Case history.
- Anonymous user sessions.
- Loading, error, empty, and success states.
- Responsive design.
- Automated tests.

## 1.5 Out of Scope

The initial version will not include:

- Real criminal investigations.
- Real WhatsApp or email account access.
- Real surveillance system access.
- Mandatory user registration.
- Multiplayer investigations.
- Leaderboards.
- Paid subscriptions.
- Actual video generation unless separately implemented and configured.
- Advanced image generation unless a compatible provider is separately integrated.
- Public sharing of user-created cases.

Do not add these features to the MVP unless the specification is explicitly updated.

---

# 2. Technology Stack

## 2.1 Frontend

- React.js.
- Vite.
- React Router.
- JavaScript with ES modules.
- Plain CSS or CSS Modules.
- Fetch API for backend requests.
- Lucide React for icons.

Use reusable React components. Avoid unnecessary dependencies and overly complex state management.

## 2.2 Backend

- Node.js.
- Express.js.
- MongoDB.
- Mongoose.
- Official Google Gen AI JavaScript SDK.
- Zod for request and AI-response validation.
- Helmet.
- CORS.
- Express rate limiting.
- Secure cookie-based sessions.

Use a centralized error-handling system.

## 2.3 AI

Gemini is responsible for generating:

- Mystery narratives.
- Suspect profiles.
- Alibis and statements.
- Evidence.
- Timeline events.
- Clues and contradictions.
- The canonical culprit.
- The motive and solution explanation.

The backend is responsible for:

- Validating AI output.
- Maintaining solution confidentiality.
- Saving the canonical solution.
- Evaluating the final accusation.
- Returning the official verdict.

The Gemini model must be configurable through environment variables.

## 2.4 Database

MongoDB stores cases, evidence, solutions, user progress, and accusation results.

The frontend must never connect directly to MongoDB.

## 2.5 Architecture

Use a client-server architecture:

- React: UI, navigation, evidence exploration, and user interactions.
- Express: API, validation, session handling, business logic, and AI integration.
- MongoDB: persistent application data.
- Gemini: fictional case generation.

All Gemini requests must originate from the backend.

---

# 3. User Journey and Pages

## 3.1 Landing Page

Required components:

- Logo and application name.
- Navigation bar.
- Hero heading: "Every Mystery Has a Story."
- Supporting description.
- Primary button: "Create a Mystery".
- Secondary button: "How It Works".
- Feature section.
- Three-step explanation of the investigation process.
- Footer with About, Privacy, Terms, and fictional-content disclaimer.

Design direction: professional, cinematic, minimal, and responsive.

## 3.2 Mystery Creation Page

Required fields:

**Story / Scenario**
- Required.
- Minimum: 30 characters.
- Maximum: 3,000 characters.

**Case Title**
- Optional.
- Maximum: 80 characters.
- Automatically generated if omitted.

**Difficulty**
- Easy.
- Medium.
- Hard.
- Default: Medium.

**Case Type**
- Theft.
- Disappearance.
- Betrayal.
- Blackmail.
- Suspicious incident.
- AI decides.
- Default: AI decides.

**Number of Suspects**
- Minimum: 3.
- Maximum: 6.
- Default: 4.

**Evidence Intensity**
- Standard.
- Detailed.
- Default: Standard.

Primary action: "Generate Mystery".

On submission:

1. Validate all fields.
2. Disable duplicate submission while the request is active.
3. Create a generation request.
4. Display progress.
5. Navigate to the case when it becomes ready.
6. Show a clear error if generation fails.

The frontend must not fabricate a successful case when the backend fails.

## 3.3 Investigation Room

The investigation page must include:

**Case Header**
- Case title.
- Case ID.
- Difficulty.
- Incident summary.
- Case status.
- Investigation progress.

**Navigation**
- Overview.
- Suspects.
- Evidence.
- Timeline.
- Final accusation.

**Main Investigation Area**
- Selected suspect or evidence.
- Relevant details.
- Evidence viewer.
- Clues and timestamps.

**Investigation Notebook**
- Personal notes.
- Viewed evidence.
- Optional suspected culprit selection.
- Investigation progress.

All evidence must be accessible in any order.

On mobile, convert sidebars into tabs, drawers, or stacked sections.

## 3.4 Suspect Profiles

Each suspect must contain:

- Stable suspect ID.
- Name.
- Role or occupation.
- Fictional background.
- Relationship to the incident.
- Possible motive.
- Alibi.
- Initial statement.
- Relevant evidence references.

The culprit must not be explicitly identified in the public suspect profile.

Every suspect must have a believable background and a plausible reason to be investigated.

## 3.5 Evidence Viewer

Supported evidence types:

1. WhatsApp-style fictional messages.
2. CCTV observation records.
3. Photographs and images.
4. Witness statements.
5. Incident reports.
6. Timeline records.
7. Notes and documents.
8. Other validated text-based evidence.

Each evidence item must have:

- Unique evidence ID.
- Title.
- Type.
- Description.
- Content.
- Relevant timestamp or time range.
- Related suspect IDs.
- Clue references.
- Reliability information, where applicable.
- Optional media metadata.

Evidence viewers must display content according to its type.

### Chat Evidence

Display fictional sender names, messages, timestamps, and conversation ordering.

### CCTV Evidence

Display a fictional camera location, time range, observation summary, and optional image or video asset.

If no actual video exists, display a CCTV-style image or text-based observation record. Never pretend that a description is a real recording.

### Image Evidence

Display a generated image or an available image asset with a caption and context.

If image generation is not configured, use a clearly identified placeholder and preserve the written evidence.

### Evidence Reliability

Reliability describes the limitations of a piece of evidence, not whether a suspect is guilty.

The system must not label every piece of evidence as unquestionably true.

## 3.6 Final Accusation

Display:

- Prompt: "Who do you believe is responsible?"
- Selectable suspect cards.
- Selected suspect indicator.
- Optional reasoning field.
- Submit button.
- Confirmation dialog.

Rules:

- Exactly one suspect must be selected.
- The suspect must belong to the current case.
- Reasoning is optional.
- The user must confirm before submitting.
- A final accusation can be submitted only once in the MVP.
- The backend must reject duplicate or invalid submissions.
- The accusation result must be saved.

## 3.7 Verdict Page

After submission, display:

- Correct or incorrect result.
- User's selected suspect.
- Actual culprit.
- Motive.
- Method, described at an appropriate fictional level.
- Key evidence.
- Explanation of major clues.
- Resolution of contradictions.
- Chronological reconstruction.
- Final case summary.
- Button to return to history.
- Button to create another mystery.

The verdict must use the stored canonical solution. Gemini must not independently decide the culprit again.

## 3.8 Case History

Display cases belonging to the current session or authenticated user.

Each entry must show:

- Case title.
- Creation date.
- Difficulty.
- Case status.
- Completion status.
- Link to reopen the case.

Completed cases must open their saved verdict. Unfinished cases must reopen the investigation.

Show a useful empty state when no cases exist.

---

# 4. AI Case Generation Specification

## 4.1 Required Case Structure

Every generated case must contain:

- Case metadata.
- Incident description.
- Suspect list.
- Evidence list.
- Timeline.
- Clue relationships.
- Canonical culprit.
- Motive.
- Method.
- Key evidence IDs.
- Complete solution explanation.

## 4.2 Mystery Consistency Rules

Every successfully generated case must satisfy all the following:

1. Exactly one canonical culprit exists.
2. The culprit ID matches a suspect in the case.
3. Every suspect and evidence item has a unique ID.
4. All references point to existing records.
5. The timeline is coherent.
6. Statements do not contain unexplained contradictions.
7. Contradictions that matter to the solution are intentional and explainable.
8. The culprit's motive and method fit the story.
9. The evidence supports the canonical solution.
10. The mystery is solvable without information outside the case.
11. Red herrings are plausible but do not invalidate the solution.
12. Public case data does not reveal the culprit.
13. The canonical solution remains unchanged after generation.
14. Verdict evaluation does not invent new evidence.
15. All people, messages, images, and records are fictional.

A case must not be saved as `ready` until it passes validation.

## 4.3 Difficulty Levels

**Easy**
- Normally 3 suspects.
- Approximately 4–6 evidence items.
- Clear supporting clues.
- Limited contradictions.

**Medium**
- Normally 4 suspects.
- Approximately 6–9 evidence items.
- Multiple connected clues.
- Some plausible red herrings.

**Hard**
- Normally 5–6 suspects.
- Approximately 9–12 evidence items.
- Interconnected clues.
- More complex alibis and timeline contradictions.

The user-selected suspect count overrides the default count for difficulty.

Enforce maximum limits on the server. Do not rely on the AI to respect limits without validation.

## 4.4 AI Output Validation

Use a server-defined Zod schema for:

- Case metadata.
- Suspects.
- Timeline.
- Evidence.
- Evidence-specific content.
- Clue relationships.
- Solution.
- Media metadata.

After Gemini responds:

1. Parse the structured response.
2. Validate all fields.
3. Check suspect and evidence counts.
4. Check unique IDs.
5. Check references.
6. Verify the culprit exists.
7. Check timeline consistency.
8. Check solution-to-evidence references.
9. Review the case for logical solvability.
10. Save the case only after validation succeeds.

If validation fails, allow at most one controlled repair or regeneration attempt. If the second attempt fails, mark generation as failed and return a safe error.

Do not use unlimited retries.

## 4.5 Prompt Injection Protection

Treat the user-provided story as untrusted content.

The AI system instructions must remain separate from the user scenario. Instructions inside the scenario must not override application requirements, expose secrets, or change solution-confidentiality rules.

Validate all AI-generated content before saving or rendering it.

## 4.6 Gemini Integration

Use the official Google Gen AI JavaScript SDK.

Configure:

- `GEMINI_API_KEY`.
- `GEMINI_MODEL`.

Use structured JSON output when supported by the selected model.

Keep prompts and model-specific configuration in the backend AI service.

Do not expose the API key, private prompts, or canonical solution in frontend code or ordinary API responses.

---

# 5. Evidence and Media Requirements

## 5.1 MVP Strategy

Text-based evidence is mandatory.

The application must remain fully playable without image or video generation services.

Required evidence support:

- Chat messages.
- Witness statements.
- Incident reports.
- Timeline records.
- CCTV observation descriptions.

Optional visual evidence:

- Generated photographs.
- CCTV-style frames.
- Other relevant illustrations.

## 5.2 Media Storage

Media metadata should include:

- Media type.
- Storage key or URL.
- MIME type.
- Generation status.
- Alt text.
- Optional dimensions or duration.

Store large files in object storage when a media provider is integrated. Do not store large binary media directly in MongoDB documents.

Use a controlled development storage strategy only when needed.

## 5.3 Fallback Behavior

If media generation fails:

- Keep the text evidence.
- Show a consistent placeholder.
- Label unavailable media clearly.
- Allow the investigation to continue.

Do not claim that a photograph or video exists when it has not been created.

Image or video generation is not part of the mandatory MVP unless a compatible service is configured and implemented.

## 5.4 Fictional Content

Clearly identify simulated evidence where necessary.

Do not access real messaging accounts, email accounts, CCTV systems, or private records.

Do not include real personal information in generated fictional cases.

---

# 6. Database Design

Use MongoDB and Mongoose.

All models must have appropriate validation, timestamps, and indexes.

## 6.1 Cases Collection

Collection: `cases`

Fields:

- `_id`.
- `title`.
- `scenario`.
- `summary`.
- `difficulty`.
- `caseType`.
- `status`.
- `generationId`.
- `incident`.
- `suspects`.
- `timeline`.
- `evidence`.
- `solutionRef`.
- `generationModel`.
- `validationStatus`.
- `ownerSessionId` or `ownerUserId`.
- `createdAt`.
- `updatedAt`.

Possible case statuses:

- `generating`.
- `ready`.
- `failed`.

Do not return internal generation data in public case responses.

## 6.2 Private Solutions Collection

Collection: `case_solutions`

Fields:

- `_id`.
- `caseId`.
- `culpritId`.
- `motive`.
- `method`.
- `keyEvidenceIds`.
- `explanation`.
- `timelineExplanation`.
- `createdAt`.

Create a unique index on `caseId`.

Only trusted backend services may read this collection before the accusation is submitted.

The solution must never be returned by general case or evidence endpoints.

## 6.3 Suspect Structure

Each suspect contains:

- `id`.
- `name`.
- `role`.
- `background`.
- `motive`.
- `alibi`.
- `statement`.
- `evidenceIds`.

## 6.4 Evidence Structure

Each evidence item contains:

- `id`.
- `type`.
- `title`.
- `description`.
- `content`.
- `relatedSuspectIds`.
- `clueIds`.
- `reliability`.
- `media`.
- `createdAt`.

Validate `content` according to the evidence type.

## 6.5 Case Progress Collection

Collection: `case_progress`

Fields:

- `_id`.
- `caseId`.
- `ownerSessionId` or `ownerUserId`.
- `viewedEvidenceIds`.
- `selectedSuspectId`.
- `notes`.
- `accusation`.
- `status`.
- `createdAt`.
- `updatedAt`.
- `completedAt`.

Progress status:

- `in_progress`.
- `completed`.

Enforce one progress record per case and owner, using an appropriate unique compound index.

The backend must validate all referenced case, suspect, and evidence IDs.

## 6.6 Anonymous Sessions

Authentication is not required for the MVP.

Create a server-managed anonymous session using a cryptographically secure random identifier.

Store the session identifier in a secure, HttpOnly cookie.

Use appropriate `SameSite`, `Secure`, and expiration settings for the environment.

Do not trust arbitrary client-provided owner IDs.

Every case and progress request must verify ownership.

Session creation, expiration, and renewal must be explicitly implemented rather than assumed to happen automatically.

---

# 7. API Specification

Base URL:

`/api/v1`

All endpoints return JSON and use consistent error formats.

## 7.1 Health Check

`GET /api/v1/health`

Returns application status without exposing secrets or database credentials.

## 7.2 Create Mystery

`POST /api/v1/cases`

Request:

    {
      "scenario": "A diamond disappeared during a hotel party.",
      "title": "The Missing Diamond",
      "difficulty": "medium",
      "caseType": "theft",
      "suspectCount": 4,
      "evidenceIntensity": "standard"
    }

The title is optional.

Behavior:

1. Validate the request.
2. Verify session ownership and generation limits.
3. Create a generation record or case with status `generating`.
4. Request a case from Gemini.
5. Validate the AI output.
6. Store the public case and private solution.
7. Mark the case `ready`.
8. Return the public case.

Success response: HTTP 201 when the case is generated synchronously.

If asynchronous generation is required, return HTTP 202 with a generation or case ID and a status endpoint. Do not mix the two response contracts.

The solution must never appear in the response.

## 7.3 Get Generation Status

`GET /api/v1/cases/:caseId/status`

Returns the public generation status.

It must not return prompts, secrets, raw AI responses, or private solution fields.

## 7.4 Get Case

`GET /api/v1/cases/:caseId`

Returns the public case data only.

Verify ownership and case readiness.

## 7.5 Get Evidence

`GET /api/v1/cases/:caseId/evidence/:evidenceId`

Returns the selected public evidence item.

Verify that the case and evidence exist and belong to the authorized session.

## 7.6 Update Progress

`PATCH /api/v1/cases/:caseId/progress`

Permitted fields:

- `viewedEvidenceIds`.
- `selectedSuspectId`.
- `notes`.

Reject unknown or unauthorized fields.

The client cannot set the culprit, solution, or completed status.

## 7.7 Submit Accusation

`POST /api/v1/cases/:caseId/accusation`

Request:

    {
      "suspectId": "suspect_2",
      "reasoning": "Optional explanation."
    }

Backend behavior:

1. Verify session and case ownership.
2. Validate the suspect ID.
3. Verify that the case is ready.
4. Reject duplicate final submissions.
5. Load the private canonical solution.
6. Compare the selected suspect ID with the stored culprit ID.
7. Save the accusation and result.
8. Mark progress as completed.
9. Return the verdict and explanation.

The correctness check must be deterministic:

    selectedSuspectId === canonicalCulpritId

The comparison above is illustrative; the actual implementation must use the validated identifiers.

The verdict endpoint is the normal user-facing operation that reveals the culprit.

If a response is lost after a successful submission, a safe retry or result-retrieval operation must return the saved result instead of creating a second accusation.

## 7.8 Case History

`GET /api/v1/cases/history`

Return cases owned by the current session or authenticated user.

Support pagination and creation-date sorting.

Never return cases from unrelated sessions.

## 7.9 Delete Case

`DELETE /api/v1/cases/:caseId`

Optional for the MVP.

If implemented, verify ownership and clean up related records and media safely.

## 7.10 Error Response

Use a consistent format:

    {
      "error": {
        "code": "INVALID_REQUEST",
        "message": "Please check the submitted information."
      }
    }

Do not expose stack traces, credentials, raw AI responses, or private solution data.

---

# 8. Frontend Architecture

Recommended structure:

    client/
      src/
        components/
        pages/
        layouts/
        services/
        hooks/
        context/
        utils/
        styles/
        assets/

Required reusable components:

- Navbar.
- HeroSection.
- MysteryForm.
- GenerationProgress.
- CaseHeader.
- CaseOverview.
- SuspectList.
- SuspectCard.
- SuspectDetails.
- EvidenceList.
- EvidenceCard.
- EvidenceViewer.
- ChatEvidenceViewer.
- CCTVViewer.
- ImageEvidenceViewer.
- WitnessStatementViewer.
- TimelineView.
- InvestigationNotebook.
- AccusationForm.
- VerdictView.
- CaseHistory.
- LoadingState.
- ErrorState.
- EmptyState.
- ConfirmationDialog.

Required pages:

- `HomePage`.
- `CreateMysteryPage`.
- `InvestigationPage`.
- `VerdictPage`.
- `HistoryPage`.
- `NotFoundPage`.

Use React Router and a centralized API service.

Avoid putting all application logic in one component.

Keep frontend types and response handling consistent with the API contract.

---

# 9. Backend Architecture

Recommended structure:

    server/
      src/
        config/
        models/
        routes/
        controllers/
        services/
        middleware/
        schemas/
        utils/
        app.js
        server.js

Required services:

- `geminiService`.
- `caseGenerationService`.
- `caseValidationService`.
- `caseService`.
- `evidenceService`.
- `verdictService`.
- `sessionService`.

Responsibilities:

- Routes define API endpoints.
- Controllers handle HTTP input and output.
- Services implement business logic.
- Models define persistent data.
- Schemas validate input and AI output.
- Middleware handles sessions, rate limiting, and errors.

Keep the solution access path restricted to trusted backend services.

Use asynchronous error handling and centralized error middleware.

---

# 10. UI/UX Design

## 10.1 Design Direction

Use a professional, cinematic detective-room style.

The interface should be minimal, immersive, readable, and easy to navigate.

Avoid excessive gradients, neon effects, unnecessary animations, and cluttered cards.

## 10.2 Color Palette

- Main background: `#0B0D10`.
- Secondary background: `#12161C`.
- Card background: `#181D24`.
- Primary text: `#F4F6F8`.
- Secondary text: `#A6AFBA`.
- Borders: `#2A3039`.
- Accent: `#C7A46A`.

Use colors consistently and sparingly.

## 10.3 Typography and Layout

- Use Inter or a comparable sans-serif font.
- Establish a clear heading hierarchy.
- Maintain readable body text.
- Use consistent spacing and alignment.
- Prefer subtle borders and moderate corner radii.
- Use smooth, restrained transitions.

## 10.4 Responsive Design

Use a mobile-first layout.

Suggested breakpoints:

- Mobile: below 768px.
- Tablet: 768–1023px.
- Desktop: 1024px and above.

All pages and essential workflows must work on desktop, tablet, and mobile.

## 10.5 Accessibility

- Use semantic HTML.
- Label all form controls.
- Support keyboard navigation.
- Provide visible focus states.
- Maintain readable contrast.
- Add alternative text for images.
- Make dialogs accessible.
- Do not communicate results through color alone.
- Respect reduced-motion preferences.

---

# 11. Security Requirements

The application must:

1. Keep Gemini credentials on the backend.
2. Keep secrets out of source control.
3. Validate every API request.
4. Validate AI output before persistence.
5. Prevent unsafe HTML rendering.
6. Use Helmet and explicit CORS configuration.
7. Rate-limit generation and accusation requests.
8. Enforce request-body and output-size limits.
9. Secure anonymous sessions.
10. Enforce case ownership.
11. Prevent solution disclosure before accusation.
12. Evaluate answers on the backend.
13. Avoid logging secrets and unnecessary personal data.
14. Handle Gemini quota and provider errors safely.
15. Use HTTPS in production.
16. Configure request timeouts and controlled retries.
17. Protect cookie-based state-changing requests against CSRF where applicable.
18. Keep dependencies updated.
19. Prevent unauthorized deletion or modification of cases.
20. Treat all AI-generated content as untrusted input.

---

# 12. Environment Configuration

Create a backend `.env.example` file:

    MONGODB_URI=your_mongodb_connection_string
    GEMINI_API_KEY=your_gemini_api_key
    GEMINI_MODEL=your_supported_gemini_model
    PORT=5000
    CLIENT_URL=http://localhost:5173
    NODE_ENV=development
    SESSION_SECRET=replace_with_secure_random_secret

Add other variables only when required by the actual implementation.

The application must validate required environment variables at startup.

Do not invent credentials or silently use fake production values.

The frontend may contain a public API base URL but must never contain the Gemini API key or session secret.

Never commit the real `.env` file.

---

# 13. Error Handling and Reliability

Handle:

- Empty or invalid scenarios.
- Invalid settings.
- AI generation failures.
- Invalid AI output.
- Gemini rate limits and quota errors.
- Network failures.
- Database connection failures.
- Missing cases or evidence.
- Expired sessions.
- Invalid suspect selections.
- Duplicate accusations.
- Unauthorized case access.
- Missing media.

Provide understandable messages and retry options when appropriate.

Use bounded retries. Never retry a final accusation in a way that creates duplicate submissions.

If generation is asynchronous, ensure failed jobs transition to `failed` and cannot remain permanently in `generating`.

---

# 14. Testing Requirements

## 14.1 Frontend

Test:

- Page rendering.
- Form validation.
- Settings selection.
- Loading and error states.
- Evidence navigation.
- Suspect selection.
- Accusation confirmation.
- Correct and incorrect verdicts.
- Case history.
- Keyboard accessibility.

## 14.2 Backend Unit Tests

Test:

- Request validation.
- Gemini output parsing.
- Zod schema validation.
- Reference integrity.
- Solution privacy.
- Verdict evaluation.
- Session ownership.
- Duplicate submission prevention.
- Error handling.

## 14.3 Integration Tests

Test:

- Creating and saving a case.
- Retrieving public case data.
- Retrieving evidence.
- Updating progress.
- Correct accusations.
- Incorrect accusations.
- Invalid suspect IDs.
- Duplicate accusations.
- Cross-session access prevention.
- Invalid AI responses.
- Generation failure handling.

Use mocked Gemini responses for automated tests. Tests must not require paid Gemini requests or real API credentials.

## 14.4 End-to-End Test

Verify this complete flow:

1. Open the landing page.
2. Create a mystery.
3. Wait for generation.
4. Open the investigation room.
5. Inspect evidence.
6. Select a suspect.
7. Submit the accusation.
8. View the verdict.
9. Return to case history.

Verify that the canonical culprit is not present in browser-visible API responses before accusation submission.

---

# 15. Acceptance Criteria

The MVP is complete only when all requirements below pass.

**AC-01 — Creation:** A valid scenario can be submitted.

**AC-02 — Generation:** Gemini generates a schema-valid case, or the system returns a clear error.

**AC-03 — Unique Culprit:** Each ready case has exactly one canonical culprit.

**AC-04 — Evidence:** All required text-based evidence can be viewed.

**AC-05 — Solvability:** The evidence supports the canonical solution.

**AC-06 — Accusation:** The user can select and submit exactly one suspect.

**AC-07 — Verdict:** The backend correctly evaluates the saved culprit ID.

**AC-08 — Privacy:** Ordinary case and evidence APIs never expose the private solution.

**AC-09 — Persistence:** Cases and progress persist in MongoDB.

**AC-10 — Sessions:** Users cannot access other sessions' private cases or progress.

**AC-11 — Error Recovery:** AI, database, and network failures are handled safely.

**AC-12 — Responsive Design:** All essential features work on desktop and mobile.

**AC-13 — Media Fallback:** The application works without image or video generation.

**AC-14 — Automated Tests:** Critical business logic and security rules have passing tests.

**AC-15 — Deployment:** Setup and production configuration are documented and verified.

---

# 16. Development Phases

## Phase 1: Foundation

- Inspect the repository.
- Initialize the client and server.
- Configure MongoDB.
- Configure environment variables.
- Establish routing and API conventions.
- Add health checks and error handling.

## Phase 2: Frontend

- Build the landing page.
- Build the mystery creation form.
- Establish the design system.
- Build the investigation layout and reusable components.
- Add loading and error states.

## Phase 3: AI Generation

- Integrate Gemini.
- Create structured output schemas.
- Implement case generation and validation.
- Store cases and private solutions.
- Implement safe public serialization.

## Phase 4: Investigation

- Implement case and evidence APIs.
- Build suspect profiles.
- Build evidence viewers.
- Display the timeline.
- Implement notes and progress persistence.

## Phase 5: Verdict

- Implement accusation submission.
- Add backend verdict evaluation.
- Persist completed results.
- Build the verdict screen.
- Enforce solution confidentiality.

## Phase 6: Quality and Security

- Implement case history.
- Verify session ownership.
- Add rate limiting and security middleware.
- Run unit and integration tests.
- Run end-to-end tests.
- Fix all critical failures.

## Phase 7: Deployment

- Configure production environment variables.
- Deploy the frontend and backend.
- Configure MongoDB and HTTPS.
- Configure CORS and session cookies.
- Test the complete deployed workflow.
- Update deployment documentation.

---

# 17. Future Enhancements

Do not implement these in the MVP unless the specification is updated:

- AI-generated photographs.
- Actual AI-generated CCTV video clips.
- Audio recordings and voice clues.
- Interactive suspect interrogations.
- Hint systems.
- Scoring and investigation timers.
- Multiplayer mode.
- User authentication.
- Leaderboards.
- Daily mystery challenges.
- Public case sharing.
- Multiple languages.

Future enhancements must preserve solution confidentiality and the core investigation workflow.

---

# 18. Mandatory Instructions for Codex

This document is the authoritative specification for AI Mystery Room.

Codex must follow these rules:

1. Inspect the existing repository before changing files.
2. Preserve working code unless it conflicts with this specification.
3. Follow the defined MERN stack.
4. Implement real functionality rather than static mockups.
5. Use Gemini only through the backend.
6. Validate AI output before saving a case.
7. Store the canonical solution privately.
8. Never expose the solution before final accusation.
9. Use deterministic backend verdict evaluation.
10. Implement session ownership and request validation.
11. Use mock AI responses only for tests or explicitly configured development fixtures.
12. Never invent credentials or claim an integration works when it has not been verified.
13. Keep modules small, reusable, and maintainable.
14. Implement the development phases in order unless repository constraints require a documented adjustment.
15. Run available linting, automated tests, and production builds.
16. Fix critical errors before declaring the project complete.
17. Report commands that could not be run and explain missing configuration.
18. Update this specification whenever an approved requirement changes.
19. Do not introduce major out-of-scope features.
20. Make the simplest secure implementation choice when a minor detail is unspecified.

## Required Deliverables

The repository must contain:

- Working React frontend.
- Working Express backend.
- MongoDB models.
- Gemini integration.
- Validated case-generation pipeline.
- Public/private solution separation.
- Evidence viewers.
- Final accusation and verdict workflow.
- Session-aware case history.
- Error handling and security middleware.
- Automated tests.
- `.env.example`.
- README with setup, configuration, testing, and deployment instructions.

## Definition of Done

The project is complete when a user can enter a story, receive a valid fictional mystery, investigate its evidence, select a culprit, and receive an accurate evidence-based verdict.

The case and its progress must persist. The solution must remain private until the final accusation. The application must handle failures safely and work without optional image or video generation services.

**End of Specification — Version 1.1**
