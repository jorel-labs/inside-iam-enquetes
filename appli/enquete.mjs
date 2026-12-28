// Labs d'enquête : un domaine Keycloak à part, « enquete », et des traces fictives. ./labo enquete demarrer | jouer 1 à 6 | 1 à 6
// Tout se passe dans le labo. Les adresses viennent des plages réservées à la documentation (192.0.2.0, 198.51.100.0, 203.0.113.0).
const E = process.env, KC = E.URL_KEYCLOAK_INTERNE || E.URL_KEYCLOAK || 'http://localhost:8080', PUB = E.URL_KEYCLOAK || 'http://localhost:8080';
const R = 'enquete', BUREAU = '192.0.2.10', PERSONNES = ['awa', 'karim', 'salma', 'ines', 'nadia', 'nora', 'victor', 'hugo'];
const mots = { nora: 'Printemps2027' };
const mdp = (n) => mots[n] || `${n}-Labo-2027`;
const IP = { devine: '203.0.113.45', arrose: '198.51.100.77', nuit: '203.0.113.200', cle: '198.51.100.23', defi: '203.0.113.99' };
let jeton;
async function kc(chemin, methode = 'GET', corps, entetes = {}) {
  if (!jeton) jeton = (await (await fetch(`${KC}/realms/master/protocol/openid-connect/token`, { method: 'POST', body: new URLSearchParams({ grant_type: 'password', client_id: 'admin-cli', username: E.ADMIN_KEYCLOAK || 'admin', password: E.ADMIN_KEYCLOAK_MDP || 'admin-labo' }) })).json()).access_token;
  const r = await fetch(`${KC}/admin/realms${chemin}`, { method: methode, headers: { authorization: `Bearer ${jeton}`, 'content-type': 'application/json', ...entetes }, body: corps && JSON.stringify(corps) });
  const t = await r.text();
  if (!r.ok && r.status !== 404) throw new Error(`Keycloak ${methode} ${chemin} : ${r.status} ${t.slice(0, 200)}`);
  return r.status === 404 ? null : t ? JSON.parse(t) : null;
}
// Une connexion, vue de l'adresse donnée.
async function jetonDe(corps, ip) {
  const r = await fetch(`${KC}/realms/${R}/protocol/openid-connect/token`, { method: 'POST', headers: { 'x-forwarded-for': ip }, body: new URLSearchParams(corps) });
  return r.ok ? r.json() : null;
}
// Remet à zéro le compteur d'erreurs, pour que les scènes et les vérifications ne se gênent pas.
const decompte = async () => { if ((await kc(`/${R}`))?.bruteForceProtected) await kc(`/${R}/attack-detection/brute-force/users`, 'DELETE'); };
const entre = (nom, mot, ip) => jetonDe({ grant_type: 'password', client_id: 'portail', username: nom, password: mot }, ip);
const util = async (nom) => (await kc(`/${R}/users?username=${encodeURIComponent(nom)}&exact=true&briefRepresentation=false`))?.[0];
const robot = async () => (await kc(`/${R}/clients?clientId=robot-factures`))?.[0];
const pause = (ms) => new Promise((r) => setTimeout(r, ms));

export async function prepare() {
  await kc(`/${R}`, 'DELETE');
  await kc('', 'POST', {
    realm: R, displayName: 'Enquête', enabled: true, sslRequired: 'none', eventsEnabled: false, adminEventsEnabled: false,
    clients: [
      { clientId: 'portail', name: 'Portail interne', publicClient: true, directAccessGrantsEnabled: true, standardFlowEnabled: false },
      { clientId: 'robot-factures', name: 'Robot des factures', secret: 'cle-robot-2025', serviceAccountsEnabled: true, standardFlowEnabled: false, publicClient: false },
    ],
    users: [...PERSONNES, 'olivier'].map((n) => ({ username: n, enabled: true, email: `${n}@entreprise.example`, emailVerified: true, firstName: n[0].toUpperCase() + n.slice(1), lastName: n === 'olivier' ? 'Prestataire' : 'Exemple', credentials: [{ type: 'password', value: mdp(n), temporary: false }], ...(n === 'olivier' && { clientRoles: { 'realm-management': ['manage-users', 'view-users', 'query-users', 'query-groups'] } }) })),
  });
  console.log(`Domaine « enquete » prêt.\n  Console : ${PUB}/admin/master/console/#/${R}   (admin / admin-labo)`);
}
async function matin() { for (const n of ['awa', 'salma', 'ines', 'nadia', 'victor']) await entre(n, mdp(n), BUREAU); }
async function creePorte(nom, ip) {
  // Olivier, compte de prestataire, crée un compte et lui donne ses droits.
  const j = await jetonDe({ grant_type: 'password', client_id: 'admin-cli', username: 'olivier', password: mdp('olivier') }, ip);
  if (!j) return false;
  const h = { authorization: `Bearer ${j.access_token}`, 'x-forwarded-for': ip };
  await kc(`/${R}/users`, 'POST', { username: nom, enabled: true, email: `${nom}@entreprise.example`, emailVerified: true, firstName: 'Compte', lastName: 'Technique', credentials: [{ type: 'password', value: 'Porte-Labo-2027', temporary: false }] }, h);
  const u = await util(nom), c = (await kc(`/${R}/clients?clientId=realm-management`))[0], role = await kc(`/${R}/clients/${c.id}/roles/manage-users`);
  await kc(`/${R}/users/${u.id}/role-mappings/clients/${c.id}`, 'POST', [role], h);
  return true;
}
const SCENES = {
  async 1() { await matin(); await entre('karim', mdp('karim'), '192.0.2.77'); return 'Une matinée normale vient de passer.'; },
  async 2() { await matin(); for (let i = 1; i <= 12; i++) await entre('karim', `Karim${2014 + i}`, IP.devine); await entre('karim', mdp('karim'), IP.devine); return 'Karim appelle : « Mon téléphone m’a prévenu d’une connexion. Ce n’est pas moi. »'; },
  async 3() { await matin(); for (const n of [...PERSONNES, 'admin', 'test']) { await entre(n, 'Printemps2027', IP.arrose); await pause(150); } return 'Aucun appel, aucun compte bloqué. Tout a l’air calme.'; },
  async 4() { await matin(); await creePorte('svc-sauvegarde', IP.nuit); return 'Ce matin, un compte que personne ne connaît est apparu.'; },
  async 5() {
    const c = await robot(), s = c && (await kc(`/${R}/clients/${c.id}/client-secret`)).value;
    for (let i = 0; i < 4; i++) await jetonDe({ grant_type: 'client_credentials', client_id: 'robot-factures', client_secret: s }, '192.0.2.50');
    for (let i = 0; i < 6; i++) await jetonDe({ grant_type: 'client_credentials', client_id: 'robot-factures', client_secret: 'cle-robot-2025' }, IP.cle);
    return 'Un message anonyme : « La clé de votre robot est dans un dépôt public. »';
  },
  async 6() {
    await prepareDefi(); await matin();
    for (const n of [...PERSONNES, 'olivier', 'direction']) { await entre(n, 'Ete-Labo-2027', IP.defi); await pause(100); }
    await entre('olivier', mdp('olivier'), IP.defi); await creePorte('maj-serveur', IP.defi); await pause(300);
    await entre('maj-serveur', 'Porte-Labo-2027', IP.defi);
    return 'Lundi, 8 h. Le journal du week-end t’attend, et la direction veut une réponse à 10 h.';
  },
};
async function prepareDefi() {
  await prepare();
  await kc(`/${R}`, 'PUT', { eventsEnabled: true, eventsExpiration: 2592000, adminEventsEnabled: true, adminEventsDetailsEnabled: true });
  const o = await util('olivier'); await kc(`/${R}/users/${o.id}/reset-password`, 'PUT', { type: 'password', value: 'Ete-Labo-2027', temporary: false });
  await kc(`/${R}/admin-events`, 'DELETE');
}
export async function joue(n) {
  if (!SCENES[n]) return console.log('Choisis une scène : ./labo enquete jouer 1 à 6');
  if (n === '6') { mots.olivier = 'Ete-Labo-2027'; } else if (!(await kc(`/${R}`))) return console.log('Lance d’abord : ./labo enquete demarrer');
  if (n !== '6' && n !== '1' && !(await kc(`/${R}`)).eventsEnabled) return console.log('Les traces sont éteintes, tu ne verrais rien. Fais d’abord le lab 1.');
  if (n !== '6') await decompte();
  console.log(await SCENES[n]());
}
const essaie = async (nom, mot) => { await decompte(); const ok = !!(await entre(nom, mot, '192.0.2.250')); await decompte(); return ok; };
const evts = async (q) => (await kc(`/${R}/events?max=200&${q}`)) || [];
const sessions = async (u) => (u ? (await kc(`/${R}/users/${u.id}/sessions`)) || [] : []);
export const verifsEnquete = {
  async 1(_, rep) {
    const r = await kc(`/${R}`), a = (await evts('type=LOGIN')).length;
    return [
      ['Le domaine d’enquête existe', !!r, './labo enquete demarrer'],
      ['Les traces des connexions sont gardées', !!r?.eventsEnabled, 'Realm settings, Events, User events settings'],
      ['Elles sont gardées au moins 30 jours', r?.eventsExpiration >= 2592000, 'champ Expiration, sur le même écran'],
      ['Les actions des administrateurs aussi, avec leur contenu', !!r?.adminEventsEnabled && !!r?.adminEventsDetailsEnabled, 'onglet Admin events settings, avec Include representation'],
      ['La matinée est enregistrée', a > 0, './labo enquete jouer 1, après avoir allumé les traces'],
      ['Tu as trouvé d’où Karim s’est connecté', rep[0] === '192.0.2.77', './labo enquete 1 ADRESSE'],
    ];
  },
  async 2(_, rep) {
    const r = await kc(`/${R}`), k = await util('karim'), s = await sessions(k);
    return [
      ['Tu as trouvé l’adresse de l’attaquant', rep[0] === IP.devine, './labo enquete 2 ADRESSE'],
      ['Aucune session n’est ouverte depuis cette adresse', !s.some((x) => x.ipAddress === IP.devine), 'Users, karim, Sessions, Logout all sessions'],
      ['L’ancien mot de passe de Karim ne marche plus', !!k && !(await essaie('karim', mdp('karim'))), 'Users, karim, Credentials, Reset password'],
      ['Karim peut toujours travailler', !!k?.enabled, 'son compte doit rester actif'],
      ['Les essais répétés sont maintenant bloqués', !!r?.bruteForceProtected && r.failureFactor <= 10, 'Realm settings, Security defenses, Brute force detection : 10 essais au plus'],
    ];
  },
  async 3(_, rep) {
    const n = await util('nora'), r = await kc(`/${R}`);
    return [
      ['Tu as trouvé le compte touché', rep[0]?.toLowerCase() === 'nora', './labo enquete 3 IDENTIFIANT'],
      ['Son mot de passe a changé', !!n && !(await essaie('nora', 'Printemps2027')), 'Users, nora, Credentials'],
      ['Ses sessions sont fermées', !(await sessions(n)).some((x) => x.ipAddress === IP.arrose), 'Users, nora, Sessions'],
      ['Elle devra enregistrer un second facteur', !!n?.requiredActions?.includes('CONFIGURE_TOTP'), 'Users, nora, Required user actions : Configure OTP'],
      ['La politique refuse les mots de passe trop courts', Number(r?.passwordPolicy?.match(/length\((\d+)\)/)?.[1] || 0) >= 14, 'Authentication, Policies, Password policy : Minimum length 14'],
    ];
  },
  async 4(_, rep) {
    const o = await util('olivier'), p = await util('svc-sauvegarde');
    return [
      ['Tu as trouvé qui a créé le compte', rep[0]?.toLowerCase() === 'olivier', './labo enquete 4 IDENTIFIANT'],
      ['Le compte inconnu ne peut plus rien faire', !p?.enabled && !(await essaie('svc-sauvegarde', 'Porte-Labo-2027')), 'Users, svc-sauvegarde : désactive-le d’abord, pour garder la preuve'],
      ['Olivier ne peut plus entrer pour l’instant', !!o && !o.enabled, 'Users, olivier, interrupteur Enabled. On garde le compte le temps de l’enquête'],
      ['Olivier n’a plus de session ouverte', !(await sessions(o)).length, 'Users, olivier, Sessions'],
    ];
  },
  async 5(_, rep) {
    const c = await robot(), s = c && (await kc(`/${R}/clients/${c.id}/client-secret`)).value;
    const ok = async (x) => !!(await jetonDe({ grant_type: 'client_credentials', client_id: 'robot-factures', client_secret: x }, '192.0.2.50'));
    return [
      ['Tu as trouvé l’adresse inconnue', rep[0] === IP.cle, './labo enquete 5 ADRESSE'],
      ['L’ancienne clé ne marche plus', !!c && !(await ok('cle-robot-2025')), 'Clients, robot-factures, Credentials, Regenerate'],
      ['Le robot marche avec la nouvelle', !!s && (await ok(s)), 'le client doit rester actif'],
      ['Ses jetons durent cinq minutes au plus', Number(c?.attributes?.['access.token.lifespan'] || 0) > 0 && Number(c.attributes['access.token.lifespan']) <= 300, 'Clients, robot-factures, Advanced, Access Token Lifespan'],
    ];
  },
  async 6(_, rep) {
    const o = await util('olivier'), p = await util('maj-serveur'), r = await kc(`/${R}`);
    const [ip, compte, porte] = rep.map((x) => x.toLowerCase());
    return [
      ['Adresse, compte touché et porte dérobée sont justes', ip === IP.defi && compte === 'olivier' && porte === 'maj-serveur', './labo enquete 6 ADRESSE COMPTE PORTE'],
      ['La porte dérobée est fermée', !p?.enabled && !(await essaie('maj-serveur', 'Porte-Labo-2027'))],
      ['Le compte touché est coupé, sans session', !!o && !o.enabled && !(await sessions(o)).length],
      ['Les traces sont intactes', (await evts('type=LOGIN_ERROR')).length >= 9, 'ne vide jamais le journal pendant une enquête'],
      ['Le domaine résiste mieux', !!r?.bruteForceProtected && Number(r.passwordPolicy?.match(/length\((\d+)\)/)?.[1] || 0) >= 14, 'labs 2 et 3'],
    ];
  },
};
