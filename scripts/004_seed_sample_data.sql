-- Insert sample todos for demonstration (only if user exists)
-- This will be replaced with real user data once authentication is working

-- Note: This script should only run after a user has signed up and confirmed their email
-- The user_id should be replaced with actual authenticated user IDs

-- Sample data structure for reference:
-- INSERT INTO public.todos (user_id, title, description, priority, due_date, completed)
-- VALUES 
--   (auth.uid(), 'Complete project proposal', 'Finish the Q4 project proposal and send to stakeholders', 'high', '2024-02-15', false),
--   (auth.uid(), 'Team meeting preparation', 'Prepare agenda and materials for weekly team sync', 'medium', '2024-02-12', false),
--   (auth.uid(), 'Code review', 'Review pull requests from team members', 'medium', '2024-02-13', true),
--   (auth.uid(), 'Update documentation', 'Update API documentation with latest changes', 'low', '2024-02-20', false),
--   (auth.uid(), 'Client presentation', 'Prepare slides for client presentation next week', 'urgent', '2024-02-14', false);

-- This script is intentionally left mostly commented out because:
-- 1. We need authenticated users first
-- 2. auth.uid() only works in the context of an authenticated session
-- 3. We'll add real data through the app interface instead
