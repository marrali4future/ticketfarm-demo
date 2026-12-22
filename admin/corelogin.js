/* Accesso con l'account del Core di CompliFarm (unico o gemello), usato da app e console quando il Core gestisce gli accessi.
   Il Core sta sullo stesso indirizzo (Apache gli passa /api/auth/): utente, password e codice vanno direttamente a lui,
   Ticket Farm non li vede mai. Poi Ticket Farm chiede al Core «chi è?» e apre la sua sessione. */
(function(){
  const H = {"Content-Type":"application/json", "x-app-client":"web"};
  const call = (path, body, extra) => fetch(location.origin + "/api/auth/" + path, {method:"POST", headers:{...H, ...(extra||{})}, credentials:"same-origin", body: JSON.stringify(body || {})})
    .then(r => r.json().catch(() => ({})).then(j => ({ok: r.ok, status: r.status, j})));
  const csrf = () => { const m = /(?:^|;\s*)backend_core_csrf=([^;]+)/.exec(document.cookie); return m ? decodeURIComponent(m[1]) : ""; };
  /* risultato: {ok:true} dentro · {code:true, ticket} serve il codice · {error} */
  function answer(r){
    if(r.ok && r.j.requires2fa) return {code:true, ticket: r.j.challengeToken};
    if(r.ok && r.j.requires2faEnrollment) return {error:"prima attiva la verifica in due passaggi nel tuo account (pagina di amministrazione), poi rientra qui"};
    if(r.ok && r.j.mustChangePassword) return {error:"prima cambia la password nel tuo account (pagina di amministrazione), poi rientra qui"};
    if(r.ok) return {ok:true};
    if(r.status === 429) return {error:"troppi tentativi: riprova più tardi"};
    return {error: r.status === 401 ? "utente o password non corretti" : "accesso non riuscito, riprova"};
  }
  window.TFCore = {
    login: (login, password) => call("login", {login, password}).then(answer),
    code: (ticket, code) => call("password/2fa/verify", {challengeToken: ticket, code}).then(r => r.ok ? {ok:true} : {error: r.status === 429 ? "troppi tentativi: riprova più tardi" : "codice non corretto"}),
    /* «Esci» chiude anche la sessione del Core */
    logout: () => call("logout", {}, {"x-csrf-token": csrf()}).catch(() => null),
    /* sessione di Ticket Farm a partire da quella del Core: {ok, status, j} */
    session: apiRoot => fetch(apiRoot + "/api/core/session", {method:"POST", headers:{"Content-Type":"application/json"}, credentials:"same-origin"})
      .then(r => r.json().catch(() => ({})).then(j => ({ok: r.ok, status: r.status, j})))
  };
})();
