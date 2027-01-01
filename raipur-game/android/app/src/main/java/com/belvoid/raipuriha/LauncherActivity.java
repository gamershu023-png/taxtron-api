package com.belvoid.raipuriha;

import android.net.Uri;

/**
 * Opens the game full screen. Links from outside get app=1 too, which is how the page knows it runs in the app.
 * Any other app can start this activity with any address, so everything but the game's own page opens the normal start.
 */
public class LauncherActivity extends com.google.androidbrowserhelper.trusted.LauncherActivity {
    @Override
    protected Uri getLaunchingUrl() {
        Uri url = getIntent().getData();
        if (url == null || !isGame(url)) return Uri.parse(getString(R.string.launch_url));
        return url.getQueryParameter("app") != null ? url : url.buildUpon().appendQueryParameter("app", "1").build();
    }

    private boolean isGame(Uri url) {
        return url.isHierarchical() && "https".equals(url.getScheme()) && getString(R.string.host).equals(url.getAuthority()) && "/raipur".equals(url.getPath());
    }
}
