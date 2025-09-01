type Role = 'STUDENT' | 'MENTOR' | 'ADMIN' | 'PARTNER';
type Action = 'create' | 'read' | 'update' | 'delete' | 'manage';
type Resource = 'scholarship' | 'assessment' | 'user' | 'order' | 'content' | 'mentor' | 'referral';

interface User {
  id: string;
  roles: Role[];
}

const permissions: Record<Role, Record<Resource, Action[]>> = {
  STUDENT: {
    scholarship: ['read'],
    assessment: ['read', 'create'],
    user: ['read', 'update'],
    order: ['read', 'create'],
    content: ['read'],
    mentor: ['read'],
    referral: ['read', 'create'],
  },
  MENTOR: {
    scholarship: ['read'],
    assessment: ['read'],
    user: ['read', 'update'],
    order: ['read'],
    content: ['read', 'create'],
    mentor: ['read', 'update', 'manage'],
    referral: ['read'],
  },
  PARTNER: {
    scholarship: ['read', 'create'],
    assessment: ['read'],
    user: ['read'],
    order: ['read'],
    content: ['read'],
    mentor: ['read'],
    referral: ['read'],
  },
  ADMIN: {
    scholarship: ['create', 'read', 'update', 'delete', 'manage'],
    assessment: ['create', 'read', 'update', 'delete', 'manage'],
    user: ['create', 'read', 'update', 'delete', 'manage'],
    order: ['create', 'read', 'update', 'delete', 'manage'],
    content: ['create', 'read', 'update', 'delete', 'manage'],
    mentor: ['create', 'read', 'update', 'delete', 'manage'],
    referral: ['create', 'read', 'update', 'delete', 'manage'],
  },
};

export function can(action: Action, resource: Resource, user: User): boolean {
  return user.roles.some(role => 
    permissions[role]?.[resource]?.includes(action) || 
    permissions[role]?.[resource]?.includes('manage')
  );
}

export function hasRole(user: User, role: Role): boolean {
  return user.roles.includes(role);
}

export function requireAuth(user: User | null): asserts user is User {
  if (!user) {
    throw new Error('Authentication required');
  }
}

export function requireRole(user: User, role: Role): void {
  if (!hasRole(user, role)) {
    throw new Error(`Role ${role} required`);
  }
}