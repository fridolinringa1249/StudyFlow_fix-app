package com.fridolin.studyflow; // WAJIB sesuai dengan folder baru

import android.os.Bundle;
import com.getcapacitor.BridgeActivity;
import androidx.core.splashscreen.SplashScreen;

public class MainActivity extends BridgeActivity {
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        // Inisialisasi Splash Screen agar System UI tidak macet
        SplashScreen.installSplashScreen(this);
        
        super.onCreate(savedInstanceState);
    }
}