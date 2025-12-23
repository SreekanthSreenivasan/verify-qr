package com.interior.rased;

import com.epicshaggy.biometric.NativeBiometric;
import com.getcapacitor.BridgeActivity;
import android.content.Intent;
import android.os.Bundle;


import com.instana.android.Instana;
import com.instana.android.core.InstanaConfig;

public class MainActivity extends BridgeActivity {
  @Override
  public void onCreate(Bundle savedInstanceState) {
      registerPlugin(NativeBiometric.class);
    super.onCreate(savedInstanceState);
  }
}

