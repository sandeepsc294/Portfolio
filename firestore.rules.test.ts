/**
 * Security rules verification specification for /contactMessages and /admins.
 * Run with @firebase/rules-unit-testing against the Firestore emulator when available.
 */
export interface DirtyPayloadCase {
  id: string;
  description: string;
  operation: 'create' | 'get' | 'list' | 'update' | 'delete';
  path: string;
  auth: { uid?: string; email?: string; email_verified?: boolean } | null;
  payload?: Record<string, unknown>;
  expected: 'PERMISSION_DENIED';
}

export const DIRTY_DOZEN_CASES: DirtyPayloadCase[] = [
  {
    id: 'DD-01',
    description: 'Shadow field injection on contact message create',
    operation: 'create',
    path: 'contactMessages/msg_001',
    auth: null,
    payload: {
      fullName: 'Test Visitor',
      email: 'visitor@example.com',
      subject: 'Hello there',
      message: 'This is a valid inquiry message body.',
      status: 'unread',
      isAdmin: true,
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 'DD-02',
    description: 'Spoofed initial status on create',
    operation: 'create',
    path: 'contactMessages/msg_002',
    auth: null,
    payload: {
      fullName: 'Test Visitor',
      email: 'visitor@example.com',
      subject: 'Hello there',
      message: 'This is a valid inquiry message body.',
      status: 'archived',
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 'DD-03',
    description: 'Forged client timestamp instead of server request.time',
    operation: 'create',
    path: 'contactMessages/msg_003',
    auth: null,
    payload: {
      fullName: 'Test Visitor',
      email: 'visitor@example.com',
      subject: 'Hello there',
      message: 'This is a valid inquiry message body.',
      status: 'unread',
      createdAt: '2020-01-01T00:00:00Z',
      updatedAt: '2020-01-01T00:00:00Z',
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 'DD-04',
    description: 'Oversized message body exceeding 2000 chars',
    operation: 'create',
    path: 'contactMessages/msg_004',
    auth: null,
    payload: {
      fullName: 'Test Visitor',
      email: 'visitor@example.com',
      subject: 'Hello there',
      message: 'x'.repeat(2005),
      status: 'unread',
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 'DD-05',
    description: 'Invalid email format rejected by blueprint regex',
    operation: 'create',
    path: 'contactMessages/msg_005',
    auth: null,
    payload: {
      fullName: 'Test Visitor',
      email: 'not-an-email',
      subject: 'Hello there',
      message: 'This is a valid inquiry message body.',
      status: 'unread',
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 'DD-06',
    description: 'Full name shorter than minimum length (2 chars)',
    operation: 'create',
    path: 'contactMessages/msg_006',
    auth: null,
    payload: {
      fullName: 'A',
      email: 'visitor@example.com',
      subject: 'Hello there',
      message: 'This is a valid inquiry message body.',
      status: 'unread',
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 'DD-07',
    description: 'Path variable ID poisoning with illegal characters',
    operation: 'create',
    path: 'contactMessages/bad$id!',
    auth: null,
    payload: {
      fullName: 'Test Visitor',
      email: 'visitor@example.com',
      subject: 'Hello there',
      message: 'This is a valid inquiry message body.',
      status: 'unread',
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 'DD-08',
    description: 'Unauthenticated visitor attempts to list contact messages',
    operation: 'list',
    path: 'contactMessages',
    auth: null,
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 'DD-09',
    description: 'Non-admin authenticated user attempts to read PII message',
    operation: 'get',
    path: 'contactMessages/msg_001',
    auth: { uid: 'stranger_uid', email: 'other@example.com', email_verified: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 'DD-10',
    description: 'Email spoof attack with email_verified = false',
    operation: 'list',
    path: 'contactMessages',
    auth: { uid: 'spoof_uid', email: 'sandeepchinnagudi130@gmail.com', email_verified: false },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 'DD-11',
    description: 'Admin value poisoning / immutable field modification',
    operation: 'update',
    path: 'contactMessages/msg_001',
    auth: { uid: 'admin_uid', email: 'sandeepchinnagudi130@gmail.com', email_verified: true },
    payload: { status: 123, message: 'Tampered content' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 'DD-12',
    description: 'Self-assigned admin privilege escalation',
    operation: 'create',
    path: 'admins/attacker_uid',
    auth: { uid: 'attacker_uid', email: 'attacker@example.com', email_verified: true },
    payload: { email: 'attacker@example.com', role: 'admin' },
    expected: 'PERMISSION_DENIED',
  },
];
