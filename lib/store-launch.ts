// Store copies only identify themselves through document.referrer on the first page
// load of a launch. This inline script records it before React hydrates or any
// redirect replaces it. The key must match STORE_APP_KEY in trial-guard.tsx.
const STORE_APP_KEY = 'ekit_store_launch_v2'
const ANDROID_PACKAGE = process.env.ANDROID_PACKAGE_NAME?.trim() || 'studbudapps.com'

export const REMEMBER_STORE_LAUNCH = `try{var r=document.referrer.replace(/\\/$/,'');if(r==='app-info://platform/microsoft-store'||r===${JSON.stringify(
  `android-app://${ANDROID_PACKAGE}`,
)}){localStorage.setItem('${STORE_APP_KEY}','1')}}catch(e){};`
