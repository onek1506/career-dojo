'use client';

import { useEffect, useState } from 'react';
import { getUserState, type UserState } from '@/features/home/lib/user-state';
import { getStoredTestimonials, type MarcusTestimonial } from '@/features/profile/lib/testimonials';
import { saveProfile } from '@/features/onboarding/lib/profile';
import BottomNav from '@/features/home/BottomNav';
import IdentityHeader from '@/features/profile/IdentityHeader';
import MarcusTestimonials from '@/features/profile/MarcusTestimonials';
import InterviewDateEditor from '@/features/profile/InterviewDateEditor';
import SettingsSection from '@/features/profile/SettingsSection';
import AccountSection from '@/features/profile/AccountSection';
import DataSection from '@/features/profile/DataSection';

export default function ProfilePage() {
  const [state, setState] = useState<UserState | null>(null);
  const [testimonials, setTestimonials] = useState<MarcusTestimonial[]>([]);

  useEffect(() => {
    setState(getUserState());
    setTestimonials(getStoredTestimonials());
  }, []);

  if (!state) {
    return (
      <div
        className="h-screen flex items-center justify-center"
        style={{ background: 'var(--is-bg-primary)', color: 'var(--is-text-muted)' }}
      >
        <span className="font-[family-name:var(--font-is-mono)] text-sm">Lade…</span>
      </div>
    );
  }


  const handleInterviewDate = (date: string | null) => {
    saveProfile({ interviewDate: date });
    setState((prev) => (prev ? { ...prev, interviewDate: date } : prev));
  };

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ background: 'var(--is-bg-primary)', color: 'var(--is-text-primary)' }}
    >
      <main className="flex-1 overflow-y-auto pb-24">
        <div className="max-w-2xl mx-auto px-6 pt-[max(2.5rem,env(safe-area-inset-top))] flex flex-col gap-8">
          <IdentityHeader
            streakDays={state.streakDays}
            completedLessons={(state.completedLessons ?? []).length}
          />
          <MarcusTestimonials testimonials={testimonials} />
          <InterviewDateEditor currentDate={state.interviewDate} onSave={handleInterviewDate} />
          <AccountSection />
          <SettingsSection />
          <DataSection />
        </div>
      </main>
      <BottomNav />
    </div>
  );
}
