/* /request: sends the form into All Season's bugRoots database (same `requests` table and rules as the app's own
   request page), then optionally starts a customer account. No cookies, nothing stored in the browser. */
(function () {
  var f = document.getElementById("req-form");
  if (!f) return;
  var db = f.getAttribute("data-db"), key = f.getAttribute("data-key"), login = f.getAttribute("data-login");
  var msg = f.querySelector(".req-msg"), go = f.querySelector(".req-go"), pw = f.querySelector(".req-pw");
  var label = go.innerHTML;
  function v(n) { var el = f.elements[n]; return el ? String(el.value || "").trim() : ""; }
  function bad(m, field) {
    msg.textContent = m; msg.hidden = false;
    if (field && f.elements[field]) f.elements[field].focus(); else msg.scrollIntoView({ behavior: "smooth", block: "center" });
  }
  f.elements.acct.addEventListener("change", function () { pw.hidden = !f.elements.acct.checked; });
  function done(text) {
    var box = document.querySelector(".req-done");
    if (text) box.querySelector(".req-done-text").textContent = text;
    f.hidden = true; box.hidden = false;
    document.getElementById("req").scrollIntoView({ behavior: "smooth", block: "start" });
  }
  function post(path, body) {
    return fetch(db + path, {
      method: "POST",
      headers: { apikey: key, Authorization: "Bearer " + key, "Content-Type": "application/json", Prefer: "return=minimal" },
      body: JSON.stringify(body)
    });
  }
  f.addEventListener("submit", function (ev) {
    ev.preventDefault();
    if (v("company")) { done(); return; } // bots fill the hidden field
    msg.hidden = true;
    if (v("name").length < 2) return bad("Please enter your name.", "name");
    if (v("phone").replace(/\D/g, "").length < 10) return bad("Please enter a 10-digit phone number.", "phone");
    if (v("street").length < 4) return bad("Please enter the service address.", "street");
    var acct = f.elements.acct.checked;
    if (acct && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v("email"))) return bad("Add your email to create an account.", "email");
    if (acct && v("pw").length < 8) return bad("Choose a password with at least 8 characters.", "pw");
    if (!f.elements.consent.checked) return bad("Please check the box so we can contact you.");
    var svcs = Array.prototype.map.call(f.querySelectorAll("input[name=svc]:checked"), function (x) { return x.value; });
    var row = { name: v("name"), phone: v("phone"), email: v("email") || null, street: v("street"), city: v("city") || "Jonesboro",
      zip: v("zip"), services: svcs.length ? svcs : ["Not sure"], best_time: v("best_time"), notes: v("notes") || null, consent: true };
    go.disabled = true; go.textContent = "Sending…";
    post("/rest/v1/requests", row).then(function (r) {
      if (r.ok) return null;
      return r.json().catch(function () { return {}; });
    }).then(function (err) {
      if (err) {
        go.disabled = false; go.innerHTML = label;
        bad(err.code === "P0001" && err.message ? err.message : "Something went wrong sending your request. Please text or call us instead.");
        return;
      }
      if (!acct) { done(); return; }
      return post("/auth/v1/signup?redirect_to=" + encodeURIComponent(login), { email: v("email"), password: v("pw"), data: { name: v("name") } })
        .then(function (r) {
          done(r.ok ? "We got your request and will call you to schedule. We also sent a link to " + v("email") + ". Tap it to finish setting up your account." : null);
        }, function () { done(); });
    }, function () {
      go.disabled = false; go.innerHTML = label;
      bad("No connection. Please try again, or text or call us instead.");
    });
  });
})();
