import { useEffect, useState } from "react";

import { readStudentOnboardingDraft, type StudentOnboardingDraft } from "@/lib/student-onboarding";

export function useStudentOnboardingProfile(): StudentOnboardingDraft | undefined {
  const [profile, setProfile] = useState<StudentOnboardingDraft>();

  useEffect(() => {
    setProfile(readStudentOnboardingDraft());
  }, []);

  return profile;
}
