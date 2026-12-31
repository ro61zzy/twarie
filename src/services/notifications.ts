import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

const CHANNEL = 'daily-reminder';

/** Browsers can't show a reminder while Twarie is closed without a server, and we have none. */
export const canRemind = true;

/** The phone itself shows the reminder every day. Nothing is sent to us. False if not allowed. */
export async function startReminder(hour: number, title: string, body: string) {
  if (Platform.OS === 'android') {
    // Android needs a channel before it can ask for permission.
    await Notifications.setNotificationChannelAsync(CHANNEL, {
      name: title,
      importance: Notifications.AndroidImportance.DEFAULT,
    });
  }

  const { granted } = await Notifications.requestPermissionsAsync();
  if (!granted) return false;

  await stopReminder();
  await Notifications.scheduleNotificationAsync({
    content: { title, body },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.DAILY,
      hour,
      minute: 0,
      channelId: CHANNEL,
    },
  });
  return true;
}

export function stopReminder() {
  return Notifications.cancelAllScheduledNotificationsAsync();
}
