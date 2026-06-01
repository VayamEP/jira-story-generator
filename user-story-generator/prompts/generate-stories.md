# Prompt: Generate User Stories

You have been given the following EPIC:

---
{{epic_content}}
---

## Your Task:

1. Identify all **actors** involved (e.g. new user, admin, system)
2. Break the epic into **5–10 individual user stories**
3. For each story output the following:

---

### Story [N]
**JIRA:** `PROJECT_KEY-STORY_NAME`
**As a** [actor],
**I want** [goal],
**So that** [benefit].

**Acceptance Criteria:**
- Given [context], When [action], Then [result]
- Given [context], When [action], Then [result]
- Given [context], When [action], Then [result]

---

4. Save the full output as a clean Markdown file
5. Ensure every JIRA name passes the naming pattern: `^[A-Z]{2,10}-[A-Z0-9_]{3,50}$`
