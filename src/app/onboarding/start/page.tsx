'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  getProfile,
  saveProfile,
  isOnboardingComplete,
  type UserProfile,
  type EntryCategory,
} from '@/features/onboarding/lib/profile';
import CategorySelect from '@/features/onboarding/entry/CategorySelect';
import K4Orientation from '@/features/onboarding/entry/K4Orientation';

const CATEGORY_FIRST_LESSON: Record<Exclude<EntryCategory, 'k4'>, string> = {
  k1: '/lesson/k1-start-jahreskarte',
  k2: '/lesson/k2-acc-1-bridge',
  k3: '/lesson/k3-acc-1-advanced-linkages',
};

export default function OnboardingStartPage() {
  const router = useRouter();
  const [profile, setProfileState] = useState<UserProfile>(() => getProfile());
  const [currentStep, setCurrentStep] = useState(0);
  const [hydrated, setHydrated] = useState(false);

  // Refresh profile from localStorage on mount (SSR returns empty profile)
  // and short-circuit if onboarding was already completed — send them to
  // /home, not a hardcoded lesson, since the entry category now varies.
  useEffect(() => {
    const fresh = getProfile();
    setProfileState(fresh);
    setHydrated(true);
    if (isOnboardingComplete(fresh)) {
      router.replace('/home');
    }
  }, [router]);

  const updateProfile = (partial: Partial<UserProfile>) => {
    const merged = saveProfile(partial);
    setProfileState(merged);
  };

  const finishOnboarding = (destination: string) => {
    const today = new Date().toISOString().slice(0, 10);
    saveProfile({ onboardingCompletedAt: new Date().toISOString(), streakStarted: today });
    router.push(destination);
  };

  // Only reached via "Einstieg selbst wählen" on the landing page, which
  // already did the welcome job with a real question. So: pick the level,
  // then straight into the first lesson (K4 gets its orientation screen).
  const goNext = () => {
    // Read from storage: CategorySelect saves and calls onNext in the same
    // tick, so the `profile` state here is still the pre-selection value.
    const category = getProfile().entryCategory ?? 'k1';
    if (category === 'k4') {
      if (currentStep === 0) setCurrentStep(1);
      else finishOnboarding('/home');
      return;
    }
    finishOnboarding(CATEGORY_FIRST_LESSON[category]);
  };

  const goBack = () => {
    if (currentStep === 0) {
      router.push('/');
      return;
    }
    setCurrentStep((s) => s - 1);
  };

  // Avoid flicker between SSR-empty profile and hydrated profile.
  if (!hydrated) return null;

  const stepProps = {
    currentStep: currentStep + 1,
    totalSteps: profile.entryCategory === 'k4' ? 2 : 1,
    profile,
    updateProfile,
    onNext: goNext,
    onBack: goBack,
    isFirst: false,
  };

  if (currentStep === 0) return <CategorySelect {...stepProps} />;
  return <K4Orientation {...stepProps} />;
}
