// Static HTTPS relay. No analytics, cookies, fetches or arbitrary destinations.
// OAuth credentials stay in URL fragments, never in the hosting request URL.
const result=new URLSearchParams(location.hash.slice(1)||location.search.slice(1));
history.replaceState(null,'',location.pathname);
if(!/^[a-f0-9]{64}$/.test(result.get('state')||''))document.getElementById('status').textContent='Brak prawidłowego rozpoczęcia logowania. Wróć do panelu i kliknij Odnów token.';
else{
  const allowed=new URLSearchParams();for(const key of ['state','code','access_token','error'])if(result.has(key))allowed.set(key,result.get(key));
  location.replace('http://127.0.0.1:43160/meta-return#'+allowed.toString());
}
