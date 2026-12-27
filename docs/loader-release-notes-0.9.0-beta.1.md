# MXGE Loader 0.9.0-beta.1 · code 13

**أسرع، وبشكل جديد.**

- فحص جودات يوتيوب أسرع: اتقاس على الكمبيوتر من حوالي 9 ثواني لأقل من 4. التطبيق بيجهّز محرك التنزيل مرة واحدة على الموبايل (في الخلفية) بدل ما يترجمه مع كل رابط، وبيحتفظ بملفاته المؤقتة، وبينزّل أجزاء الملف بالتوازي.
- لوجو جديد: خط واحد بيكتب حرف M وينزل سهم تحميل، وشاشة بداية بترسمه (دوسة تعدّيها).
- الفيديو الطولي بقى مكتوب بجودته الصح (720p بدل 1280p).
- لو الفيديو أصلًا من غير صوت، خيار الصوت بيقول كده بوضوح.

**Faster, with a new identity.** YouTube quality lookup measured on a Windows PC: about 9 s before, under 4 s now. The extractor is prepared once on the phone in the background instead of being compiled for every link, its cache is kept, and fragments download in parallel. New single-line M-to-arrow mark with a short launch animation. Vertical videos are labelled by their real quality, and audio choices on silent videos now say why they fail.

Desktop checks: the app's own format policy and download arguments were run on Windows against public YouTube (including a 2160p video), Instagram and Facebook links. Every offered video quality matched its resolution and decoded without errors; where the source has sound, video and M4A audio packets were identical to the source (no re-encoding), and MP3 is encoded at 192 kbps. Some 1440p/2160p and Facebook qualities are AV1 or VP9, which older phones may not play; an H.264 choice is usually also offered.

**Experimental companion. Downloads from supported public links are not yet verified on physical devices.**

Phone speed, the first-run preparation, the launch animation and Gallery behaviour have not been checked on a phone. Install over the existing Loader without uninstalling. Same package and signing key; no new permission or dependency. Player is unchanged.
