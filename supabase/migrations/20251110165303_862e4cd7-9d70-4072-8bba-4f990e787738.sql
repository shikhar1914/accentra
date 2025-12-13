-- Create profiles table for user data
CREATE TABLE public.profiles (
  id UUID NOT NULL REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
  email TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL
);

-- Enable RLS
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- RLS Policies for profiles
CREATE POLICY "Users can view own profile"
  ON public.profiles FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON public.profiles FOR UPDATE
  USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON public.profiles FOR INSERT
  WITH CHECK (auth.uid() = id);

-- Create paragraphs table
CREATE TABLE public.paragraphs (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  content TEXT NOT NULL,
  difficulty TEXT CHECK (difficulty IN ('beginner', 'intermediate', 'advanced')) DEFAULT 'beginner',
  category TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL
);

-- Enable RLS
ALTER TABLE public.paragraphs ENABLE ROW LEVEL SECURITY;

-- RLS Policy for paragraphs (read-only for authenticated users)
CREATE POLICY "Authenticated users can view paragraphs"
  ON public.paragraphs FOR SELECT
  USING (auth.role() = 'authenticated');

-- Create practice_sessions table
CREATE TABLE public.practice_sessions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users ON DELETE CASCADE,
  paragraph_id UUID NOT NULL REFERENCES public.paragraphs ON DELETE CASCADE,
  transcription TEXT,
  feedback JSONB,
  score INTEGER CHECK (score >= 0 AND score <= 100),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL
);

-- Enable RLS
ALTER TABLE public.practice_sessions ENABLE ROW LEVEL SECURITY;

-- RLS Policies for practice_sessions
CREATE POLICY "Users can view own sessions"
  ON public.practice_sessions FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create own sessions"
  ON public.practice_sessions FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Create trigger function for profile creation
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, email)
  VALUES (NEW.id, NEW.email);
  RETURN NEW;
END;
$$;

-- Create trigger for new user
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Insert some sample paragraphs
INSERT INTO public.paragraphs (content, difficulty, category) VALUES
  ('The quick brown fox jumps over the lazy dog. This sentence contains every letter of the alphabet and is perfect for practicing clear pronunciation.', 'beginner', 'pronunciation'),
  ('Communication is not just about speaking clearly, but also about expressing emotions through your tone and pace. Practice varying your voice to convey different feelings.', 'intermediate', 'expression'),
  ('Mastering public speaking requires confidence, clarity, and connection with your audience. Focus on enunciation while maintaining a natural, conversational tone that engages listeners.', 'advanced', 'professional'),
  ('Technology has revolutionized how we communicate, yet the fundamental principles of effective speech remain unchanged: clarity, confidence, and authentic expression.', 'intermediate', 'general'),
  ('Every great speaker started as a beginner. Practice daily, embrace mistakes as learning opportunities, and celebrate small improvements in your pronunciation and delivery.', 'beginner', 'motivation');

-- Create updated_at trigger function
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$;

-- Add trigger for profiles
CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();