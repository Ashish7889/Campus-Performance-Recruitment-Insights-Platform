-- SECTION 2: RLS & Policies Test
-- Goal: Counselors can read leads assigned to them OR their team.
-- Admins can read all leads.
-- Tables: leads, user_teams, teams
-- JWT role: auth.jwt() -> role: "admin" or "counselor"

-- Enable RLS on leads
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;

-- Helper tables (assumed to exist in the same DB)
-- CREATE TABLE user_teams (user_id UUID, team_id UUID, PRIMARY KEY (user_id, team_id));
-- CREATE TABLE teams (id UUID, name TEXT, PRIMARY KEY (id));

-- 1) SELECT policy for leads
CREATE POLICY "Counselors can see own or team leads"
ON leads FOR SELECT
USING (
    -- Admins bypass RLS automatically (role = 'admin')
    auth.jwt() ->> 'role' = 'admin'
    OR
    -- Counselors: owner_id = their user_id
    (auth.jwt() ->> 'role' = 'counselor' AND owner_id = auth.uid)
    OR
    -- Counselors: leads assigned to any of their teams
    (
        auth.jwt() ->> 'role' = 'counselor'
        AND owner_id IN (
            SELECT ut.user_id
            FROM user_teams ut
            WHERE ut.team_id IN (
                SELECT team_id
                FROM user_teams
                WHERE user_id = auth.uid
            )
        )
    )
);

-- 2) INSERT policy for leads
-- Allow counselors and admins to insert leads (counselors can only assign to themselves)
CREATE POLICY "Counselors can insert leads for themselves; admins can insert any"
ON leads FOR INSERT
WITH CHECK (
    auth.jwt() ->> 'role' = 'admin'
    OR
    (auth.jwt() ->> 'role' = 'counselor' AND owner_id = auth.uid)
);

-- Optional: UPDATE/DELETE policies can be added similarly if needed.
