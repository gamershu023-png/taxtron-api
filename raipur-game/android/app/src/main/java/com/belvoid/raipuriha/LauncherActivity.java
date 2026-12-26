package com.belvoid.raipuriha;

import android.net.Uri;

/** Opens the game full screen. Links from outside get app=1 too, which is how the page knows it runs in the app. */
public class LauncherActivity extends com.google.androidbrowserhelper.trusted.LauncherActivity {
    @Override
    protected Uri getLaunchingUrl() {
        Uri url = super.getLaunchingUrl();
        return url.getQueryParameter("app") != null ? url : url.buildUpon().appendQueryParameter("app", "1").build();
    }
}
