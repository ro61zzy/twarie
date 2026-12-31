/** Browsers can't show a reminder while Twarie is closed without a server, and we have none. */
export const canRemind = false;

export async function startReminder(_hour: number, _title: string, _body: string) {
  return false;
}

export async function stopReminder() {}
