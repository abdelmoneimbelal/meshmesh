package com.instinct.meshmesh;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;

/** Fires the reminder, then arms the next one for tomorrow's wall-clock time. */
public class ReminderReceiver extends BroadcastReceiver {
    static final String ACTION_FIRE = "com.instinct.meshmesh.REMIND";

    @Override
    public void onReceive(Context context, Intent intent) {
        if (intent == null || !ACTION_FIRE.equals(intent.getAction())) return;
        if (!Reminder.isEnabled(context)) return;
        Reminder.notify(context);
        Reminder.schedule(context);
    }
}
