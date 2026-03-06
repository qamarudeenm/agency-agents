-- GCDP Database Schema
-- Run automatically on first Docker startup

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users table with role-based access
CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    full_name VARCHAR(100) NOT NULL,
    role VARCHAR(50) NOT NULL DEFAULT 'general_user',
    institution VARCHAR(255),
    is_verified BOOLEAN DEFAULT false,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_users_role ON users(role);
CREATE INDEX IF NOT EXISTS idx_users_institution ON users(institution);

-- Curriculum Categories (hierarchical)
CREATE TABLE IF NOT EXISTS curriculum_categories (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(100) NOT NULL,
    slug VARCHAR(100) UNIQUE NOT NULL,
    parent_id UUID REFERENCES curriculum_categories(id) ON DELETE CASCADE,
    description TEXT,
    created_by UUID REFERENCES users(id) ON DELETE SET NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_categories_slug ON curriculum_categories(slug);
CREATE INDEX IF NOT EXISTS idx_categories_parent ON curriculum_categories(parent_id);

-- Curricula (main content)
CREATE TABLE IF NOT EXISTS curricula (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    category_id UUID REFERENCES curriculum_categories(id) ON DELETE SET NULL,
    institution_id UUID REFERENCES users(id) ON DELETE SET NULL,
    level VARCHAR(100),
    description TEXT,
    content JSONB NOT NULL,
    version INTEGER DEFAULT 1,
    is_published BOOLEAN DEFAULT false,
    is_featured BOOLEAN DEFAULT false,
    view_count INTEGER DEFAULT 0,
    created_by UUID REFERENCES users(id) ON DELETE SET NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_curricula_slug ON curricula(slug);
CREATE INDEX IF NOT EXISTS idx_curricula_category ON curricula(category_id);
CREATE INDEX IF NOT EXISTS idx_curricula_institution ON curricula(institution_id);
CREATE INDEX IF NOT EXISTS idx_curricula_published ON curricula(is_published);
CREATE INDEX IF NOT EXISTS idx_curricula_featured ON curricula(is_featured);

-- Comments with threading and approval
CREATE TABLE IF NOT EXISTS comments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    curriculum_id UUID REFERENCES curricula(id) ON DELETE CASCADE,
    parent_comment_id UUID REFERENCES comments(id) ON DELETE CASCADE,
    user_id UUID REFERENCES users(id) ON DELETE SET NULL,
    content TEXT NOT NULL,
    is_approved BOOLEAN DEFAULT false,
    is_deleted BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_comments_curriculum ON comments(curriculum_id);
CREATE INDEX IF NOT EXISTS idx_comments_parent ON comments(parent_comment_id);
CREATE INDEX IF NOT EXISTS idx_comments_approved ON comments(is_approved);
CREATE INDEX IF NOT EXISTS idx_comments_user ON comments(user_id);

-- User Access Grants
CREATE TABLE IF NOT EXISTS user_access (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    curriculum_id UUID REFERENCES curricula(id) ON DELETE CASCADE,
    granted_by UUID REFERENCES users(id) ON DELETE SET NULL,
    access_level VARCHAR(50) DEFAULT 'read',
    granted_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    expires_at TIMESTAMP WITH TIME ZONE,
    UNIQUE(user_id, curriculum_id)
);

CREATE INDEX IF NOT EXISTS idx_access_user ON user_access(user_id);
CREATE INDEX IF NOT EXISTS idx_access_curriculum ON user_access(curriculum_id);

-- Activity Log (for audit trail)
CREATE TABLE IF NOT EXISTS activity_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE SET NULL,
    action VARCHAR(100) NOT NULL,
    entity_type VARCHAR(50),
    entity_id UUID,
    metadata JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_activity_user ON activity_logs(user_id);
CREATE INDEX IF NOT EXISTS idx_activity_entity ON activity_logs(entity_type, entity_id);
CREATE INDEX IF NOT EXISTS idx_activity_created ON activity_logs(created_at);

-- Insert default superadmin user
-- Email: admin@gcdp.local
-- Password: admin123 (hashed with bcrypt)
INSERT INTO users (email, password_hash, full_name, role, institution, is_verified)
VALUES (
    'admin@gcdp.local',
    '$2b$10$rH9zqX8FQ7N.Pz3kGKZtqO1vY8vK5jZxQ9wR3tU7vX2yL4mN6pO8q',
    'Super Admin',
    'superadmin',
    'GCDP Headquarters',
    true
) ON CONFLICT (email) DO NOTHING;

-- Insert default categories
INSERT INTO curriculum_categories (name, slug, description, created_by) VALUES
    ('National Curriculum', 'national-curriculum', 'Curricula from NERDC and Federal Ministry of Education', NULL),
    ('Higher Education', 'higher-education', 'University and tertiary institution curricula', NULL),
    ('Technical & Vocational', 'technical-vocational', 'NBTE and NABTEB curricula', NULL),
    ('Arabic & Islamic Studies', 'arabic-islamic-studies', 'NBAIS and Islamic education curricula', NULL),
    ('Professional Development', 'professional-development', 'TRCN, PSIN, ASCON professional curricula', NULL)
ON CONFLICT (slug) DO NOTHING;
