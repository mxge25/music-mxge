'use strict';
const release = { published: true, tag: 'v1.0.0-beta.1-build.10' };
const companionRelease = { published: true, tag: 'mxge-loader-v0.8.1-beta.1' };
const scannerRelease = { published: true, tag: 'mxge-scanner-v0.2.0-beta.1' };
const premiumRelease = { published: true, tag: 'mxge-premium-v0.2.2-beta.1' };
const controlRelease = { published: false, tag: 'mxge-control-v1.0.0' };
let language = 'ar';
let toastTimer;
const languageButton = document.querySelector('#language');
const toast = document.querySelector('#toast');
function notify(ar, en) {
  toast.textContent = language === 'ar' ? ar : en;
  toast.classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('visible'), 4000);
}
function setLanguage(value) {
  language = value;
  document.documentElement.lang = value;
  document.documentElement.dir = value === 'ar' ? 'rtl' : 'ltr';
  for (const element of document.querySelectorAll('[data-ar][data-en]')) element.textContent = element.dataset[value];
  for (const element of document.querySelectorAll('[data-label-ar]')) element.setAttribute('aria-label', value === 'ar' ? element.dataset.labelAr : element.dataset.labelEn);
  languageButton.textContent = value === 'ar' ? 'English ↗' : 'العربية ↗';
  languageButton.lang = value === 'ar' ? 'en' : 'ar';
  languageButton.setAttribute('aria-label', value === 'ar' ? 'Switch to English' : 'التبديل للعربية');
  document.title = value === 'ar' ? 'MXGE — نزّل. احفظ. استمتع.' : 'MXGE — Find it. Keep it. Enjoy it.';
  toast.classList.remove('visible');
}
languageButton.addEventListener('click', () => setLanguage(language === 'ar' ? 'en' : 'ar'));
document.querySelector('#release-status').hidden = release.published;
document.querySelector('#companion-status').hidden = companionRelease.published;
document.querySelector('#scanner-status').hidden = scannerRelease.published;
for (const element of document.querySelectorAll('[data-status="premium"]')) element.hidden = premiumRelease.published;
for (const element of document.querySelectorAll('[data-status="control"]')) element.hidden = controlRelease.published;
const releases = { player: release, companion: companionRelease, scanner: scannerRelease, premium: premiumRelease, control: controlRelease };
for (const link of document.querySelectorAll('[data-asset]')) {
  const available = releases[link.dataset.release || 'player']?.published === true;
  if (!available) link.setAttribute('aria-disabled', 'true');
  link.addEventListener('click', event => {
    if (!available) {
      event.preventDefault();
      notify('جارٍ التحقق من ملفات هذا التطبيق على GitHub. جرّب لاحقًا.', 'The app’s GitHub release files are being verified. Please try again later.');
    }
  });
}
