## MXGE Control 1.0.0

موبايلك الأندرويد بقى ماوس وكيبورد للكمبيوتر: تاتش باد، ماوس هوائي، كيبورد، تحكم في الصوت والفيديو، وأزرار اختصارات.

**الملفات**
- `MXGE-Control-1.0.0-arm64-v8a.apk`: لمعظم الموبايلات (أندرويد 9 أو أحدث).
- `MXGE-Control-1.0.0-armeabi-v7a.apk`: للموبايلات الأقدم.
- `MXGE-Control-Desktop.exe`: برنامج ويندوز 10 / 11 (مش محتاج تثبيت).

**طريقة التشغيل**
1. شغّل البرنامج على الكمبيوتر. لو ويندوز سأل عن الـ Firewall وافق على Private networks.
2. ثبّت التطبيق على الموبايل، وخلّي الاتنين على نفس الشبكة.
3. دوس «دوّر على الكمبيوتر»، وقارن الرقم، ووافق في الاتنين.

**الأمان:** الاتصال مشفّر وعلى الشبكة المحلية بس، ومفيش موبايل يتحكم قبل ما توافق عليه. اللي توافق عليه يقدر يتحكم في الكمبيوتر، فمتوافقش على حد متعرفوش. التطبيق والبرنامج بيتصلوا بالإنترنت بس علشان يدوّروا على تحديث.

---

Your Android phone as a trackpad, air mouse, keyboard, media remote and shortcut deck for a computer. Android 9+; the Windows program needs Windows 10 or 11.

**Limits, stated plainly**
- **The Windows program is not code-signed.** SmartScreen may warn on first run.
- Direct Bluetooth (without the program) needs a phone whose maker did not disable the Bluetooth HID device role; some do.
- Checked on one Android 11 phone and one Windows 11 computer. Android 12 and newer are not verified on a device.
- The connection has not been independently audited.

Updates: both the app and the program look at the download page once a day (this can be turned off) and install only after you say so. Checksums are in `SHA256SUMS.txt`.
