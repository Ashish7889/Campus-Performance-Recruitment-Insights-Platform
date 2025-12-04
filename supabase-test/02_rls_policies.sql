-- LEARNLYNK — TECHNICAL TEST SECTION 2 — RLS & Policies Test

-- Helper tables for team assignments (if not already present)
CREATE TABLE IF NOT EXISTS teams (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS user_teams (
  user_id TEXT NOT NULL,
  team_id TEXT NOT NULL REFERENCES teams(id) ON DELETE CASCADE,
  PRIMARY KEY (user_id, team_id)
);

-- Policy: Counselors can read leads assigned to them OR to their team; Admins can read all
CREATE POLICY "Counselors can view own or team leads; Admins can view all"
ON leads
FOR SELECT
USING (
  auth.jwt() ->> 'role' = 'admin'
  OR
  (
    auth.jwt() ->> 'role' = 'counselor'
    AND (
      owner_id = auth.uid
      OR
      id IN (
        SELECT l.id
        FROM leads l
        JOIN user_teams ut ON ut.user_id = auth.uid
        WHERE l.owner_id IN (SELECT ut2.user_id FROM user_teams ut2 WHERE ut2.team_id = ut.team_id)
      )
    )
  )
);

-- Policy: Counselors can insert leads they own; Admins can insert any
CREATE POLICY "Counselors can insert own leads; Admins can insert any"
ON leads
FOR INSERT
WITH CHECK (
  auth.jwt() ->> 'role' = 'admin'
  OR
  (auth.jwt() ->> 'role' = 'counselor' AND owner_id = auth.uid)
);

-- Optional: Policies for applications and tasks (cascaded from leads)
CREATE POLICY "Users can view applications for their leads"
ON applications
FOR SELECT
USING (
  EXISTS (
    SELECT 1 FROM leads
    WHERE leads.id = applications.lead_id
    AND (
      auth.jwt() ->> 'role' = 'admin'
      OR
      (auth.jwt() ->> 'role' = 'counselor' AND owner_id = auth.uid)
    )
  )
);

CREATE POLICY "Users can view tasks for their applications"
ON tasks
FOR SELECT
USING (
  EXISTS (
    SELECT 1 FROM applications
    JOIN leads ON leads.id = applications.lead_id
    WHERE applications.id = tasks.application_id
    AND (
      auth.jwt() ->> 'role' = 'admin'
      OR
      (auth.jwt() ->> 'role' = 'counselor' AND owner_id = auth.uid)
    )
  )
);
