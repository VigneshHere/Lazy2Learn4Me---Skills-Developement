# Cloudflare D1 Database Schema Design (Draft)

> **Phase 1 Status:** Design documentation and draft SQL migration only (`migrations/0001_initial_schema.sql`). **No D1 database is provisioned or bound in Phase 1.**

## Entity-Relationship Diagram

```mermaid
erDiagram
    classes ||--o{ class_skills : "includes"
    skills ||--o{ class_skills : "mapped to"
    students ||--o{ learning_sessions : "starts"
    classes ||--o{ learning_sessions : "tracks"
    learning_sessions ||--o{ activity_responses : "collects"
    skills ||--o{ activity_responses : "assesses"
    students ||--o{ progress_records : "earns"
    classes ||--o{ progress_records : "measures"
    skills ||--o{ progress_records : "tracks"
    learning_sessions ||--o{ teacher_report_logs : "notifies"

    skills {
        TEXT id PK
        INTEGER display_order
        TEXT title
        TEXT short_title
        TEXT accent_tone
        TEXT created_at
    }
    classes {
        TEXT id PK
        TEXT slug UK
        TEXT number_label
        TEXT title
        TEXT status
        INTEGER estimated_minutes
        TEXT difficulty_label
        TEXT created_at
    }
    students {
        TEXT id PK
        TEXT display_name
        TEXT grade_level
        TEXT preferred_language
        TEXT guardian_consent_status
        TEXT guardian_consent_at
        TEXT created_at
    }
    learning_sessions {
        TEXT id PK
        TEXT student_id FK
        TEXT class_id FK
        TEXT status
        TEXT started_at
        TEXT completed_at
    }
    activity_responses {
        TEXT id PK
        TEXT session_id FK
        TEXT skill_id FK
        TEXT activity_key
        TEXT response_json
        INTEGER score
        TEXT submitted_at
    }
    progress_records {
        TEXT student_id PK_FK
        TEXT class_id PK_FK
        TEXT skill_id PK_FK
        INTEGER progress_percent
        TEXT updated_at
    }
    teacher_report_logs {
        TEXT id PK
        TEXT session_id FK
        TEXT recipient_alias
        TEXT delivery_status
        TEXT sent_at
        TEXT error_summary
        TEXT created_at
    }
```

## Privacy & Student Safety Notes (For Future Phases)

- Collect **minimal student data** (display name, grade level, language preference).
- Enforce `guardian_consent_status = 'approved'` before storing activity responses or triggering teacher email summaries for school students.
- Store the Google Apps Script webhook URL and shared HMAC/bearer secret exclusively in Cloudflare Pages Functions environment secrets — never inside frontend source code or D1 rows.
