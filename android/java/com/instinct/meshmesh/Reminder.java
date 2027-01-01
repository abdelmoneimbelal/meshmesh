package com.instinct.meshmesh;

import android.app.AlarmManager;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.os.Build;

import java.util.Calendar;

/**
 * The daily reminder: one inexact alarm, re-armed for the next local wall-clock
 * time every time it fires, and again after a reboot, an update, a clock change
 * or a timezone change.
 *
 * Inexact on purpose: setWindow gives the system a fifteen minute window, so no
 * exact-alarm permission is needed and the phone can batch it with other work.
 * The time is computed from the device calendar each time, which is what keeps
 * it on 19:30 after a daylight-saving change.
 */
final class Reminder {
    static final String PREFS = "meshmesh.reminder";
    static final String KEY_ENABLED = "enabled";
    static final String KEY_HOUR = "hour";
    static final String KEY_MINUTE = "minute";
    static final String KEY_TITLE = "title";
    static final String KEY_BODY = "body";
    static final String CHANNEL = "meshmesh.daily";
    static final int NOTIFICATION_ID = 4201;
    static final int REQUEST_CODE = 4202;
    static final long WINDOW_MS = 15L * 60L * 1000L;

    private Reminder() {}

    static SharedPreferences prefs(Context context) {
        return context.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
    }

    static boolean isEnabled(Context context) {
        return prefs(context).getBoolean(KEY_ENABLED, false);
    }

    static int hour(Context context) {
        return prefs(context).getInt(KEY_HOUR, 19);
    }

    static int minute(Context context) {
        return prefs(context).getInt(KEY_MINUTE, 30);
    }

    /** The next local wall-clock time this reminder should fire. */
    static long nextTrigger(Context context, long now) {
        Calendar next = Calendar.getInstance();
        next.setTimeInMillis(now);
        next.set(Calendar.HOUR_OF_DAY, hour(context));
        next.set(Calendar.MINUTE, minute(context));
        next.set(Calendar.SECOND, 0);
        next.set(Calendar.MILLISECOND, 0);
        if (next.getTimeInMillis() <= now) {
            next.add(Calendar.DAY_OF_YEAR, 1);
        }
        return next.getTimeInMillis();
    }

    static PendingIntent intent(Context context) {
        Intent fire = new Intent(context, ReminderReceiver.class);
        fire.setAction(ReminderReceiver.ACTION_FIRE);
        int flags = PendingIntent.FLAG_UPDATE_CURRENT;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) flags |= PendingIntent.FLAG_IMMUTABLE;
        return PendingIntent.getBroadcast(context, REQUEST_CODE, fire, flags);
    }

    /** Arm the next occurrence. Safe to call from a receiver: it only replaces. */
    static void schedule(Context context) {
        if (!isEnabled(context)) return;
        AlarmManager am = (AlarmManager) context.getSystemService(Context.ALARM_SERVICE);
        if (am == null) return;
        long trigger = nextTrigger(context, System.currentTimeMillis());
        try {
            am.setWindow(AlarmManager.RTC_WAKEUP, trigger, WINDOW_MS, intent(context));
        } catch (SecurityException e) {
            // No alarm permission of any kind: nothing to do, and the screen
            // reports the reminder as off rather than pretending it is set.
            prefs(context).edit().putBoolean(KEY_ENABLED, false).apply();
        }
    }

    static void cancel(Context context) {
        AlarmManager am = (AlarmManager) context.getSystemService(Context.ALARM_SERVICE);
        if (am != null) am.cancel(intent(context));
    }

    static void set(Context context, boolean enabled, int hour, int minute, String title, String body) {
        prefs(context).edit()
                .putBoolean(KEY_ENABLED, enabled)
                .putInt(KEY_HOUR, hour)
                .putInt(KEY_MINUTE, minute)
                .putString(KEY_TITLE, title)
                .putString(KEY_BODY, body)
                .apply();
        cancel(context);
        if (enabled) schedule(context);
    }

    static void ensureChannel(Context context) {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.O) return;
        NotificationManager nm = (NotificationManager) context.getSystemService(Context.NOTIFICATION_SERVICE);
        if (nm == null) return;
        NotificationChannel channel = new NotificationChannel(CHANNEL, "Meshmesh", NotificationManager.IMPORTANCE_DEFAULT);
        channel.setDescription("Daily study reminder");
        nm.createNotificationChannel(channel);
    }

    /** Build and post the reminder notification. */
    static void notify(Context context) {
        ensureChannel(context);
        NotificationManager nm = (NotificationManager) context.getSystemService(Context.NOTIFICATION_SERVICE);
        if (nm == null) return;
        SharedPreferences p = prefs(context);
        String title = p.getString(KEY_TITLE, "Meshmesh");
        String body = p.getString(KEY_BODY, "");

        Intent open = new Intent(context, MainActivity.class);
        open.setAction(Intent.ACTION_MAIN);
        open.addCategory(Intent.CATEGORY_LAUNCHER);
        open.putExtra("route", "practice");
        open.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        int flags = PendingIntent.FLAG_UPDATE_CURRENT;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) flags |= PendingIntent.FLAG_IMMUTABLE;
        PendingIntent content = PendingIntent.getActivity(context, NOTIFICATION_ID, open, flags);

        Notification.Builder builder = Build.VERSION.SDK_INT >= Build.VERSION_CODES.O
                ? new Notification.Builder(context, CHANNEL)
                : new Notification.Builder(context);
        int icon = context.getResources().getIdentifier("ic_launcher", "mipmap", context.getPackageName());
        builder.setSmallIcon(icon > 0 ? icon : android.R.drawable.ic_dialog_info)
                .setContentTitle(title)
                .setContentText(body)
                .setStyle(new Notification.BigTextStyle().bigText(body))
                .setContentIntent(content)
                .setAutoCancel(true);
        try {
            nm.notify(NOTIFICATION_ID, builder.build());
        } catch (SecurityException e) {
            // Notifications are blocked by the system; nothing else to do.
        }
    }
}
