/* =====================================================================
   config.js — Koneksi Supabase RevitBook Monitoring (Dinas)
   Muat SETELAH library supabase-js dan SEBELUM script halaman:

     <script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.js"></script>
     <script src="config.js"></script>

   Hasil:
     window.APP_CONFIG  -> { SUPABASE_URL, SUPABASE_KEY, TABEL }
     window.sb          -> client Supabase siap pakai (null bila gagal dibuat)
   ===================================================================== */
(function () {
  'use strict';

  var RAW_URL  = 'https://fqdqujqxikchsoupirno.supabase.co/rest/v1/';
  var ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZxZHF1anF4aWtjaHNvdXBpcm5vIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTYzNDcwMDAsImV4cCI6MjExMTkyMzAwMH0.AUyYILoImStr9Lj1LVyQ4iOFczO7XFsqkdVmet_7D8I';

  /* supabase-js butuh URL dasar proyek, tanpa akhiran /rest/v1/ */
  var BASE_URL = RAW_URL.replace(/\/rest\/v1\/?$/, '').replace(/\/+$/, '');

  window.APP_CONFIG = {
    SUPABASE_URL: BASE_URL,
    SUPABASE_KEY: ANON_KEY,
    TABEL: {
      identitas_program_dinas: 'identitas_program_dinas'
    }
  };

  window.sb = null;
  if (window.supabase && typeof window.supabase.createClient === 'function') {
    window.sb = window.supabase.createClient(BASE_URL, ANON_KEY);
  } else {
    console.error('[config.js] Library supabase-js belum dimuat. Pasang script supabase-js sebelum config.js.');
  }
})();