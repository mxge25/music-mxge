# MXGE Premium 0.2.2-beta.1

**MXGE Premium is an experimental beta checked on one phone only.**

## الجديد

- اتصلّح فشل البحث والتشغيل على أندرويد الجديد (ظهر على Galaxy A16 بأندرويد 16).

## What is new

- Fixes search and playback failing on newer Android (seen on a Galaxy A16 with Android 16): the bundled extractor could not be unpacked.

## Before you install

- Android 8+. Use `arm64-v8a` on modern phones.
- The `armeabi-v7a` file is not verified: an earlier one closed at start in one test.
- Updates over 0.2.x and keeps your likes and playlists.
- Online audio comes from YouTube and lyrics from LRCLIB. Personal use only; it may be against those services' terms, and it can stop working when they change.
- Online features need a device with 4 KB memory pages. Playing phone files does not.
