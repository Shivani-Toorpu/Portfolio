export type ContactPayload = {
  firstName: string;
  lastName: string;
  email: string;
  message: string;
};
export async function sendContact(payload: ContactPayload) {
  // Web3Forms uses a public form identifier in browser submissions.
  const accessKey =
    process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim() ||
    'd36ebd72-3e3f-4b3b-9d54-c50d6046a406';
  const { firstName, lastName, email, message } = payload;
  if (
    [firstName, lastName].some((n) => typeof n !== 'string' || n.length > 60) ||
    typeof message !== 'string' ||
    !message.trim() ||
    message.length > 2000 ||
    typeof email !== 'string' ||
    email.length > 120 ||
    !/^[^\s@,<>]+@[^\s@,<>]+\.[^\s@,<>]+$/.test(email)
  )
    return false;
  const response = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      access_key: accessKey,
      subject: 'Portfolio inquiry',
      name:
        [firstName, lastName].filter(Boolean).join(' ') || 'Portfolio visitor',
      email,
      message,
    }),
    signal: AbortSignal.timeout(15000),
  });
  return response.ok && (await response.json()).success === true;
}
