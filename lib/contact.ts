export type ContactMessage = {
  name: string;
  email: string;
  projectType: string;
  budget: string;
  message: string;
};

export type ContactResult = { ok: true; demo: boolean } | { ok: false; error: string };

/**
 * Frontend-only stub. Nothing is sent anywhere yet.
 * Replace the body with a request to the real backend when it exists.
 */
export async function submitContact(message: ContactMessage): Promise<ContactResult> {
  void message;
  await new Promise((resolve) => setTimeout(resolve, 1400));
  return { ok: true, demo: true };
}
