## MXGE Control 1.1.1

**وضع «الشاشة» بقى أسرع.**

- المؤشر الموبايل بقى يرسمه بنفسه، فبيتحرك من غير ما يستنى الصورة.
- الموبايل بيمنع توفير الطاقة من إنه يهنّج الواي فاي طول ما الشاشة ظاهرة.
- الصورة بتوصل لـ30 فريم لما الكمبيوتر والشبكة ملاحقين، وغير كده 20 أو أقل.
- الكمبيوتر بيوزع تجهيز الصورة على أكتر من كور.

**حدّث الاتنين** (تطبيق الموبايل وبرنامج الكمبيوتر) عشان تاخد السرعة. النسخ القديمة لسه بتشتغل مع الجديدة، والربط والموافقة زي ما هم.

**الملفات**
- `MXGE-Control-1.1.1-arm64-v8a.apk`: لمعظم الموبايلات (أندرويد 9 أو أحدث).
- `MXGE-Control-1.1.1-armeabi-v7a.apk`: للموبايلات الأقدم.
- `MXGE-Control-Desktop.exe`: برنامج ويندوز 10 / 11 (مش محتاج تثبيت).

**حدود وضع الشاشة:** محتاج واي فاي أو كابل USB أو نقطة اتصال، مش بلوتوث. من غير صوت. مفيش صورة لشاشة القفل ولا رسائل صلاحيات الأدمن، والبرامج اللي شغالة كأدمن بتشوفها ومتقدرش تدوس فيها. مش للألعاب ولا الفيديو. اللابتوب على البطارية بيبقى أبطأ.

---

**Screen mode is faster.** The phone now draws the pointer itself, so it moves without waiting for the picture; Wi-Fi power saving is held off while the screen is shown; the picture reaches 30 a second when the computer and network keep up, otherwise 20 or less; and the computer prepares it on several processor cores. Update both the phone app and the Windows program to get the speed-up. Older versions still work with newer ones, and pairings are kept. The app gains Android's "keep awake" permission, which is granted without a prompt.

**Limits, stated plainly**
- **The Windows program is not code-signed.** SmartScreen may warn on first run.
- Screen mode needs Wi-Fi, a USB cable or a hotspot, not Bluetooth. No sound, no picture of the lock screen or administrator prompts, no clicking in programs run as administrator. Not meant for games or video.
- Checked on one Android 11 phone and one Windows 11 laptop over 2.4 GHz Wi-Fi: about 40 ms from sending a picture to hearing it was drawn. On battery the laptop was the limit: about 16 pictures a second on a busy real screen. The delay from finger to pointer has not been measured, nor have USB tethering, a hotspot, several or rotated monitors, or Android 12 and newer.
- Direct Bluetooth (without the program) needs a phone whose maker did not disable the Bluetooth HID device role; some do.
- The connection has not been independently audited.

Updates: both the app and the program look at the download page once a day (this can be turned off) and install only after you say so. Checksums are in `SHA256SUMS.txt`.
