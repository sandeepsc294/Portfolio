# Security Specification — Portfolio Backend

## 1. Data Invariants
1. **Strict Contact Schema**: Every document in `/contactMessages/{messageId}` must contain strictly `fullName`, `email`, `subject`, `message`, `status`, `createdAt`, and `updatedAt` with exact types, size bounds, and valid email pattern. No extra shadow fields are allowed.
2. **Initial Status Integrity**: Public submissions must always start with `status == 'unread'`. Visitors cannot pre-mark messages as `'read'` or `'archived'`.
3. **Temporal Integrity**: `createdAt` must equal `request.time` on creation and never change on update. `updatedAt` must equal `request.time` on both creation and update.
4. **PII Isolation**: Contact messages contain sender email addresses and message contents. Neither unauthenticated visitors nor non-admin signed-in users may `get`, `list`, `update`, or `delete` any contact message.
5. **Verified Admin Gate**: Admin access requires `request.auth != null`, `request.auth.token.email_verified == true`, and either the verified owner email (`sandeepchinnagudi130@gmail.com`) or existence of `/admins/{uid}`.
6. **No Client Privilege Escalation**: `/admins/{adminId}` forbids all client `create`, `update`, and `delete` operations.
7. **ID Poisoning Guard**: Single-document operations validate `messageId` and `adminId` against `^[a-zA-Z0-9_-]+$` with length `<= 128`.
8. **Content Immutability**: On admin updates to a contact message, only `status` and `updatedAt` may change; sender identity, email, subject, message body, and `createdAt` remain immutable.

## 2. The "Dirty Dozen" Attack Payloads
1. **Shadow Field Injection (create)**: Valid contact message plus `"isAdmin": true`. Expected: `PERMISSION_DENIED`.
2. **Spoofed Initial Status (create)**: Valid contact message with `"status": "archived"`. Expected: `PERMISSION_DENIED`.
3. **Forged CreatedAt Timestamp (create)**: Valid contact message with client-supplied past timestamp instead of `request.time`. Expected: `PERMISSION_DENIED`.
4. **Oversized Message Body (create)**: `"message"` containing 2,500 characters (exceeds `2000` limit). Expected: `PERMISSION_DENIED`.
5. **Invalid Email Format (create)**: `"email": "not-an-email"`. Expected: `PERMISSION_DENIED`.
6. **Short / Empty Name (create)**: `"fullName": "A"` (below `minLength: 2`). Expected: `PERMISSION_DENIED`.
7. **Path Variable ID Poisoning (create)**: Document ID longer than 128 characters or containing special characters (`"bad$id"`). Expected: `PERMISSION_DENIED`.
8. **Unauthenticated List Scraping (list)**: Anonymous visitor attempts `getDocs(collection(db, 'contactMessages'))`. Expected: `PERMISSION_DENIED`.
9. **Non-Admin Signed-In PII Read (get/list)**: Authenticated user `other@example.com` (verified) attempts to read `/contactMessages/{id}`. Expected: `PERMISSION_DENIED`.
10. **Unverified Admin Email Spoof (list/update/delete)**: User with `email: "sandeepchinnagudi130@gmail.com"` and `email_verified: false` attempts to list messages. Expected: `PERMISSION_DENIED`.
11. **Admin Payload Tampering / Value Poisoning (update)**: Verified admin attempts to change `"message"` body or set `"status": 123` or add shadow field `"notes": "hacked"`. Expected: `PERMISSION_DENIED`.
12. **Self-Assigned Admin Record (create)**: Authenticated user attempts to create `/admins/{uid}` with `{ email, role: "admin" }`. Expected: `PERMISSION_DENIED`.
