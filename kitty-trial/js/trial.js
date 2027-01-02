/* Kitty Party TRIAL copy: a fixed trial party, no sign-in, no saved data online */
(() => {
const KP = window.KP, { store } = KP;
store.set('circle', { id: 'TRYKTY', name: 'Kitty Party Trial', role: 'member', myName: '' });
store.set('inAppSeen', true);
if (!store.get('trialSeen', false)) { store.set('trialSeen', true); store.set('mode', 'host') }
if (!location.hash) history.replaceState(null, '', location.pathname + '#game-housie');
/* everything online answers "not in the trial", except the live called-number messages */
KP.trialClient = real => {
  const no = { data: null, error: { message: 'trial' } };
  const chain = () => new Proxy(function () {}, { get: (_, k) => k === 'then' ? (a, b) => Promise.resolve(no).then(a, b) : () => chain() });
  const off = async () => ({ data: { session: null, user: null }, error: { message: 'trial' } });
  return { channel: n => real.channel(n), removeChannel: c => real.removeChannel(c), from: chain, rpc: chain, storage: { from: chain },
    auth: { getSession: async () => ({ data: { session: null }, error: null }), onAuthStateChange() {}, signInAnonymously: off, signInWithPassword: off, signInWithOtp: off, updateUser: off, signOut: off } };
};
const b = document.createElement('div'); b.className = 'trial-tag'; b.textContent = 'TRIAL · ಪ್ರಯೋಗ';
document.querySelector('#main').prepend(b);
KP.trialLive = s => { const ok = s === 'SUBSCRIBED'; b.textContent = 'TRIAL · ಪ್ರಯೋಗ ' + (ok ? '✓' : '✕'); b.classList.toggle('bad', !ok); b.dataset.live = s };
})();
