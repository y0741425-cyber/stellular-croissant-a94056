# Firebase Security Spec

## Data Invariants
- `users/{userId}`: Only the user themselves can read/write their data. `role` is immutable once set in this basic version, or at least protected.
- `notes/{noteId}`: 
  - `read`: Any authenticated user can read notes.
  - `write`: Only users with `role == 'teacher'` in their user document can create/update notes.
  - `teacherId` must match `request.auth.uid`.
  - `chapterName`, `class`, `subject` must be valid strings with size limits.

## The "Dirty Dozen" Payloads

1. **Identity Spoofing**: Attempt to create a note with someone else's `teacherId`.
2. **Role Escalation**: Attempt to change own role to 'teacher' after being a student (if I enforce immutability).
3. **Shadow Field Injection**: Attempt to create a note with an extra `isVerified` field.
4. **ID Poisoning**: Attempt to use a 1MB string as a note ID.
5. **PII Leak**: Attempt to read another user's private data (not applicable here as we don't have private data besides the user doc).
6. **Query Scraping**: Attempt to list all users without being an admin.
7. **Resource Exhaustion**: Attempt to upload a 10MB text blob as `chapterName`.
8. **Relational Sync Break**: Create note for a class that doesn't exist (hard to enforce without a classes collection, but I can check strings).
9. **Timestamp Spoofing**: Provide a client-side `createdAt` for a note.
10. **State Shortcutting**: Bypass role selection and write to notes as an un-roled user.
11. **Malicious ID**: Use special characters in document IDs.
12. **Unauthorized Deletion**: A student attempting to delete a note.

## Test Runner (Mock)
/* In a real project, this would be a Vitest/Jest file using @firebase/rules-unit-testing */
/* For now, we will use it to guide the rule generation */
