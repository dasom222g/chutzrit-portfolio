-- contacts 테이블
CREATE TABLE IF NOT EXISTS contacts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  inquiry_type TEXT NOT NULL CHECK (inquiry_type IN ('개인수강', '기업출강', '공동기획')),
  message TEXT NOT NULL,
  status TEXT DEFAULT '미확인' CHECK (status IN ('미확인', '확인', '완료')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- newsletter_subscribers 테이블
CREATE TABLE IF NOT EXISTS newsletter_subscribers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  is_active BOOLEAN DEFAULT TRUE,
  subscribed_at TIMESTAMPTZ DEFAULT NOW()
);

-- RLS 활성화
ALTER TABLE contacts ENABLE ROW LEVEL SECURITY;
ALTER TABLE newsletter_subscribers ENABLE ROW LEVEL SECURITY;

-- anon: INSERT만 허용
CREATE POLICY "anon_insert_contact" ON contacts FOR INSERT TO anon WITH CHECK (true);
CREATE POLICY "anon_insert_subscriber" ON newsletter_subscribers FOR INSERT TO anon WITH CHECK (true);

-- service_role: 전체 허용 (기본 정책)