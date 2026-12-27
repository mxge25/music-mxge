## MXGE Control 1.1.0

جديد: **وضع «الشاشة»**. شوف شاشة الكمبيوتر على موبايلك وإنت بتتحكم فيها.

- مفتاح «ريموت | الشاشة» فوق. الريموت أحمر زي ما هو، والشاشة أزرق.
- بالطول: الصورة فوق والتاتش باد تحتها. بالعرض: الصورة بتملا الشاشة.
- تكبير 2× بيمشي ورا المؤشر.
- أول مرة لازم توافق من على الكمبيوتر، وبتظهر علامة عليه طول ما حد شايف الشاشة. الصور مشفّرة ومابتتحفظش.

**حدّث الاتنين:** تطبيق الموبايل وبرنامج الكمبيوتر. الربط القديم بيفضل زي ما هو.

**الملفات**
- `MXGE-Control-1.1.0-arm64-v8a.apk`: لمعظم الموبايلات (أندرويد 9 أو أحدث).
- `MXGE-Control-1.1.0-armeabi-v7a.apk`: للموبايلات الأقدم.
- `MXGE-Control-Desktop.exe`: برنامج ويندوز 10 / 11 (مش محتاج تثبيت).

**حدود وضع الشاشة:** محتاج واي فاي أو كابل USB أو نقطة اتصال، مش بلوتوث. من غير صوت. مفيش صورة لشاشة القفل ولا رسائل صلاحيات الأدمن، والبرامج اللي شغالة كأدمن بتشوفها ومتقدرش تدوس فيها. مش للألعاب ولا الفيديو.

---

New: **Screen mode** shows the computer's screen on the phone while you control it. Update both the phone app and the Windows program; existing pairings are kept. Seeing the screen needs its own approval on the computer, and a sign stays on the computer while someone is watching.

**Limits, stated plainly**
- **The Windows program is not code-signed.** SmartScreen may warn on first run.
- Screen mode needs Wi-Fi, a USB cable or a hotspot, not Bluetooth. No sound, no picture of the lock screen or administrator prompts, no clicking in programs run as administrator. Not meant for games or video.
- Checked on one Android 11 phone and one Windows 11 computer, over a USB debugging link: up to 20 pictures a second. **Screen mode over Wi-Fi, USB tethering or a hotspot has not been measured yet**, nor have several or rotated monitors, or Android 12 and newer.
- Direct Bluetooth (without the program) needs a phone whose maker did not disable the Bluetooth HID device role; some do.
- The connection has not been independently audited.

Updates: both the app and the program look at the download page once a day (this can be turned off) and install only after you say so. Checksums are in `SHA256SUMS.txt`.
