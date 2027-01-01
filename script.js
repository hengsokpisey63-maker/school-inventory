const SCHOOL = "School Inventory"; /* put your school name here */
const IMG = "images/f887d4.jpg";
const CAP = '<img src="images/cdc7bc.png" alt="Passerelles Numeriques logo" width="88" height="88">';
let users = [
  { id: 1, role: "student", name: "Heng Sokpisey", user: "sokpisey", email: "sokpisey@school.edu", pw: "demo1234" },
  { id: 2, role: "student", name: "Smean Vichika", user: "vichika", email: "vichika@school.edu", pw: "demo1234" },
  { id: 3, role: "student", name: "Onchu Thida", user: "thida", email: "thida@school.edu", pw: "demo1234" },
  { id: 4, role: "teacher", name: "Teacher Poleak", user: "poleak", email: "poleak@school.edu", pw: "demo1234" },
  { id: 5, role: "finance", name: "Finance Office", user: "finance", email: "finance@school.edu", pw: "demo1234" }];
try { const p = JSON.parse(localStorage.getItem("si_prof") || "{}"); users.forEach(u => { if (p[u.id]) { u.avatar = p[u.id].avatar; if (p[u.id].name) u.name = p[u.id].name } }) } catch (e) { }
function save() { try { localStorage.setItem("si_prof", JSON.stringify(Object.fromEntries(users.map(u => [u.id, { avatar: u.avatar, name: u.name }])))) } catch (e) { } }
const ST = { PT: "Pending Teacher", RT: "Rejected by Teacher", PF: "Pending Finance", RF: "Rejected by Finance", AP: "Approved", CO: "Completed", CA: "Cancelled" };
const PILL = { [ST.PT]: "warn", [ST.PF]: "warn", [ST.RT]: "bad", [ST.RF]: "bad", [ST.AP]: "ok", [ST.CO]: "pri", [ST.CA]: "bad" };
let mats = [{ id: 1, name: "Pen", cat: "Stationery", stock: 50, min: 10, on: 1 }, { id: 2, name: "Paper", cat: "Stationery", stock: 5, min: 10, on: 1 }, { id: 3, name: "Marker", cat: "Stationery", stock: 30, min: 10, on: 1 }, { id: 4, name: "Flipchart", cat: "Equipment", stock: 8, min: 5, on: 1 }];
const now = () => new Date().toLocaleString("en-GB", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" });
const H = (who, txt) => ({ t: now(), who, txt });
const R = (id, type, by, o, status, h) => ({ id, type, by, status, h, ...o });
let reqs = [
  R(1, "Material", 1, { mat: 1, qty: 10, purpose: "Project Supplies", date: "2026-12-18" }, ST.PT, [H("Heng Sokpisey", "Created request")]),
  R(2, "Money", 2, { amount: 100, purpose: "Field Trip", date: "2026-12-17" }, ST.PF, [H("Smean Vichika", "Created request"), H("Teacher Poleak", "Approved")]),
  R(3, "Money", 1, { amount: 20, purpose: "Group Activity", date: "2026-12-16" }, ST.AP, [H("Heng Sokpisey", "Created request"), H("Teacher Poleak", "Approved"), H("Finance Office", "Approved")]),
  R(4, "Material", 1, { mat: 3, qty: 6, purpose: "Class Activity", date: "2026-12-14" }, ST.RT, [H("Heng Sokpisey", "Created request"), H("Teacher Poleak", "Rejected: Quantity is too high")]),
  R(5, "Material", 3, { mat: 4, qty: 2, purpose: "Competition", date: "2026-12-16" }, ST.PT, [H("Onchu Thida", "Created request")]),
  R(6, "Material", 3, { mat: 2, qty: 3, purpose: "Event", date: "2026-12-20" }, ST.PF, [H("Onchu Thida", "Created request"), H("Teacher Poleak", "Approved")]),
  R(7, "Material", 2, { mat: 1, qty: 5, purpose: "Class work", date: "2026-12-10" }, ST.CO, [H("Smean Vichika", "Created request"), H("Teacher Poleak", "Approved"), H("Finance Office", "Approved"), H("Finance Office", "Marked as delivered, stock reduced by 5")])];
let moves = [{ t: "10 Dec 09:30", mat: 1, type: "Out", q: 5, req: 7, by: "Finance Office" }], money = [];
let S = { uid: 0, view: "dash", q: "", type: "Material", rt: "student", dark: matchMedia("(prefers-color-scheme: dark)").matches };
const $ = s => document.querySelector(s), U = id => users.find(u => u.id == id), me = () => U(S.uid), mat = id => mats.find(m => m.id == id);
const code = (p, n) => p + "-" + String(n).padStart(3, "0");
const fmt = d => d ? new Date(d + "T00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : "";
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const title = r => r.type == "Material" ? `${mat(r.mat).name} × ${r.qty}` : `$${Number(r.amount).toFixed(2)} cash`;
const pill = s => `<span class="pill p-${PILL[s]}">${s}</span>`;
const ini = n => n.split(" ").map(w => w[0]).slice(0, 2).join("");
const av = (u, s) => u.avatar ? `<img class="av" src="${u.avatar}" width="${s}" height="${s}" alt="">` : `<div class="av" style="width:${s}px;height:${s}px;font-size:${s / 2.6}px">${ini(u.name)}</div>`;
function toast(m) { const t = document.createElement("div"); t.className = "toast"; t.textContent = m; document.body.append(t); setTimeout(() => t.remove(), 2800) }
function modal(h) { $("#modal").innerHTML = h ? `<div class="modal" onclick="if(event.target==this)modal()"><div class="card">${h}</div></div>` : "" }
const low = () => mats.filter(m => m.on && m.stock <= m.min), act = () => mats.filter(m => m.on);
const NAV = { student: [["dash", "⌂", "Dashboard"], ["form", "✚", "New Request"], ["mine", "☰", "My Requests"], ["profile", "☺", "Profile"]], teacher: [["dash", "⌂", "Dashboard"], ["appr", "✔", "Approval Requests"], ["hist", "⏲", "History"], ["profile", "☺", "Profile"]], finance: [["dash", "⌂", "Dashboard"], ["stock", "▣", "Stock Management"], ["reqs", "☰", "Requests"], ["tx", "⇄", "Transactions"], ["hist", "⏲", "History"], ["profile", "☺", "Profile"]] };

/* ---------- login ---------- */
function login(err) {
  const r = S.rt, d = users.find(u => u.role == r); $("#root").innerHTML = `<div class="login"><div class="hero" style="background-image:linear-gradient(rgba(25,70,170,.25),rgba(20,50,140,.85)),url(${IMG})">${CAP}<h1>${SCHOOL}<br>and Request Management System</h1><div>Manage. Request. Track.</div></div>
<div class="lbox"><div><h1 style="text-align:center">Welcome Back!</h1><p class="mute" style="text-align:center;margin:4px 0 18px">Sign in to your account</p>
<label for="em" style="margin-top:0">Email or username</label><input id="em" value="${d.email}" autocomplete="username">
<label for="pw">Password</label><div class="pw"><input id="pw" type="password" value="demo1234" autocomplete="current-password"><button type="button" aria-label="Show password" onclick="const p=$('#pw');p.type=p.type=='password'?'text':'password'">👁</button></div>
<div class="err">${err || ""}</div><button class="b big" style="width:100%" onclick="doLogin()">Login</button>
<p style="text-align:center"><a href="#" onclick="toast('Ask the finance office to reset your password.');return false">Forgot password?</a></p>
<div class="mute sm">Demo accounts (password demo1234):</div><div class="chips">${["student", "teacher", "finance"].map(k => `<button onclick="S.rt='${k}';login()">${k[0].toUpperCase() + k.slice(1)}</button>`).join("")}</div>
<p class="mute sm" style="text-align:center;margin-top:22px">© 2026 ${SCHOOL} System</p></div></div></div>`
}
function doLogin() { const v = $("#em").value.trim().toLowerCase(), p = $("#pw").value; if (!v || !p) return login("Enter your email or username and password."); const u = users.find(x => (x.email == v || x.user == v) && x.pw == p); if (!u) return login("Incorrect email, username or password."); S.uid = u.id; S.role = u.role; S.view = "dash"; S.q = ""; render() }

/* ---------- shared pieces ---------- */
const stat = (ic, c, l, n) => `<div class="st"><div class="si" style="background:${c}22;color:${c}">${ic}</div><div><div class="mute sm">${l}</div><div class="n">${n}</div></div></div>`;
const flt = l => { const q = S.q.toLowerCase(); return q ? l.filter(r => (code("REQ", r.id) + title(r) + r.purpose + r.status + U(r.by).name).toLowerCase().includes(q)) : l };
function rtable(list, by, a) { return `<div class="tw"><table><thead><tr><th>#</th><th>Type</th>${by ? "<th>Requester</th>" : ""}<th>Item / Purpose</th><th>Date</th><th>Status</th><th>Actions</th></tr></thead><tbody>${list.length ? list.map(r => `<tr><td>${code("REQ", r.id)}</td><td>${r.type}</td>${by ? `<td>${esc(U(r.by).name)}</td>` : ""}<td><b>${esc(title(r))}</b><div class="mute sm">${esc(r.purpose)}</div></td><td>${fmt(r.date)}</td><td>${pill(r.status)}</td><td><div class="acts">${a ? a(r) : ""}<button class="b view" onclick="detail(${r.id})">View</button></div></td></tr>`).join("") : '<tr><td colspan="7" class="empty">No requests found</td></tr>'}</tbody></table></div>` }
const tAct = r => r.status == ST.PT ? `<button class="b ok" onclick="decide(${r.id},'T',1)">Approve</button><button class="b bad" onclick="decide(${r.id},'T',0)">Reject</button>` : "";
const fAct = r => r.status == ST.PF ? `<button class="b ok" onclick="decide(${r.id},'F',1)">Approve</button><button class="b bad" onclick="decide(${r.id},'F',0)">Reject</button>` : r.status == ST.AP ? `<button class="b" onclick="deliver(${r.id})">Mark as Delivered</button>` : "";
const sAct = r => r.status == ST.PT ? `<button class="b line" onclick="cancel(${r.id})">Cancel</button>` : "";
const mine = () => reqs.filter(r => r.by == S.uid);
const srch = () => `<input class="search" placeholder="Search by keyword" aria-label="Search" value="${esc(S.q)}" oninput="S.q=this.value;$('#tb').innerHTML=tbl()">`;
function tbl() { const v = S.view; if (v == "mine") return rtable(flt(mine()), false, sAct); if (v == "appr") return rtable(flt(reqs), true, tAct); if (v == "reqs") return rtable(flt(reqs), true, fAct); if (v == "stock") return stockT(); return "" }
function stockT() { const q = S.q.toLowerCase(), l = act().filter(m => m.name.toLowerCase().includes(q)); return `<div class="tw"><table><thead><tr><th>#</th><th>Material</th><th>Category</th><th>Current stock</th><th>Minimum</th><th>Status</th><th>Actions</th></tr></thead><tbody>${l.length ? l.map(m => `<tr><td>${code("MAT", m.id)}</td><td><b>${esc(m.name)}</b></td><td>${esc(m.cat)}</td><td style="${m.stock <= m.min ? "color:var(--bad);font-weight:600" : ""}">${m.stock}</td><td>${m.min}</td><td>${m.stock <= m.min ? '<span class="pill p-warn">Low Stock</span>' : '<span class="pill p-ok">In Stock</span>'}</td><td><div class="acts"><button class="b" onclick="restock(${m.id})">+ Stock</button><button class="b line" onclick="editMat(${m.id})">Edit</button><button class="b bad" onclick="delMat(${m.id})">Delete</button></div></td></tr>`).join("") : '<tr><td colspan="7" class="empty">No materials found</td></tr>'}</tbody></table></div>` }

/* ---------- pages ---------- */
const P = {
  dash() {
    const r = S.role, u = me();
    if (r == "student") {
      const a = mine(), c = s => a.filter(x => s.includes(x.status)).length; return `<h1>Student Dashboard</h1><div class="card" style="margin-top:14px"><h2 style="font-size:18px">Hello, ${esc(u.name.split(" ").pop())}!</h2><div class="mute">Here is your request summary</div><div class="stats" style="margin-bottom:0">${stat("▤", "#2f6bf0", "Total Requests", a.length)}${stat("◔", "#1e9e5a", "Pending", c([ST.PT, ST.PF]))}${stat("✔", "#e08a00", "Approved", c([ST.AP, ST.CO]))}${stat("✖", "#e5484d", "Rejected", c([ST.RT, ST.RF]))}</div></div>
<div class="g2"><div class="card"><div style="display:flex;justify-content:space-between"><h2>Recent Requests</h2><a href="#" onclick="go('mine');return false">View All →</a></div>${rtable(a.slice(0, 4), false, sAct)}</div><div class="qa"><h2 style="margin:0">Quick Actions</h2><button class="b big" onclick="go('form')">+ New Request</button><button class="b big line" onclick="go('mine')">View My Requests</button></div></div>`
    }
    if (r == "teacher") { const l = reqs; return `<h1>Teacher Dashboard</h1><div class="mute">Review and approve student requests</div><div class="stats">${stat("◔", "#e08a00", "Awaiting review", l.filter(x => x.status == ST.PT).length)}${stat("✔", "#1e9e5a", "Sent to finance", l.filter(x => x.status == ST.PF).length)}${stat("✖", "#e5484d", "Rejected by me", l.filter(x => x.status == ST.RT).length)}${stat("▤", "#2f6bf0", "All requests", l.length)}</div><div class="card"><h2>Requests waiting for you</h2>${rtable(l.filter(x => x.status == ST.PT), true, tAct)}</div>` }
    const lw = low(); return `<h1>Finance Dashboard</h1><div class="mute">Manage inventory, approve requests, and record deliveries</div><div class="stats">${stat("▣", "#7a5af8", "Total Materials", act().length)}${stat("⚠", "#1e9e5a", "Low Stock", lw.length)}${stat("▤", "#e08a00", "Pending Approval", reqs.filter(x => x.status == ST.PF).length)}${stat("✔", "#2f6bf0", "Completed", reqs.filter(x => x.status == ST.CO).length)}</div>
<div class="g2" style="grid-template-columns:280px minmax(0,1fr)"><div class="alert"><b style="color:var(--bad)">⚠ Stock Alert</b><p style="margin:8px 0">${lw.length ? "Some materials are running low:" : "All materials are above minimum."}</p>${lw.map(m => `<div>• ${esc(m.name)} (${m.stock} left)</div>`).join("")}<button class="b bad big" style="margin-top:12px" onclick="go('stock')">View Stock</button></div>
<div class="card"><h2>Pending Finance Requests</h2>${rtable(reqs.filter(x => x.status == ST.PF), true, fAct)}</div></div><div class="card"><h2>Approved, ready to deliver</h2>${rtable(reqs.filter(x => x.status == ST.AP), true, fAct)}</div>`
  },
  form() {
    const t = S.type; return `<h1>New Request</h1><div class="mute" style="margin-bottom:14px">Please fill in the information below</div><div class="card form" style="padding:0"><div class="tabs"><button class="${t == "Material" ? "on" : ""}" onclick="S.type='Material';render()">▣ Material Request</button><button class="${t == "Money" ? "on" : ""}" onclick="S.type='Money';render()">$ Money Request</button></div><div style="padding:6px 20px 20px">
<div class="two">${t == "Material" ? `<div><label for="m">Select Material *</label><select id="m">${act().map(m => `<option value="${m.id}">${esc(m.name)} (${m.stock} in stock)</option>`).join("")}</select></div><div><label for="q">Quantity *</label><input id="q" type="number" min="1" value="1"></div>` : `<div><label for="a">Amount (USD) *</label><input id="a" type="number" min="1" step="0.01" placeholder="0.00"></div><div><label for="d0" style="visibility:hidden">.</label><div class="mute sm" style="padding-top:10px">Finance checks the budget after teacher approval.</div></div>`}
<div><label for="p">Purpose *</label><input id="p" placeholder="e.g. Class Activity"></div><div><label for="d">Required Date *</label><input id="d" type="date"></div></div>
<div class="err" id="fe"></div><div class="acts"><button class="b big" onclick="submitReq()">Submit Request</button><button class="b big line" onclick="go('dash')">Cancel</button></div></div></div>`},
  mine() { return `<h1>My Requests</h1><div class="mute" style="margin-bottom:14px">Track the status of every request you made</div><div class="card">${srch()}<div id="tb">${tbl()}</div></div>` },
  appr() { return `<h1>Approval Requests</h1><div class="mute" style="margin-bottom:14px">Approve, or reject with a reason</div><div class="card">${srch()}<div id="tb">${tbl()}</div></div>` },
  reqs() { return `<h1>Requests</h1><div class="mute" style="margin-bottom:14px">Approve requests and record deliveries</div><div class="card">${srch()}<div id="tb">${tbl()}</div></div>` },
  stock() { return `<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px"><div><h1>Materials &amp; Stock Management</h1><div class="mute">Manage school materials and stock levels</div></div><button class="b big" onclick="editMat()">+ Add Material</button></div><div class="card" style="margin-top:14px">${srch()}<div id="tb">${tbl()}</div></div>` },
  tx() { return `<h1>Transactions</h1><div class="mute" style="margin-bottom:14px">Stock movements and money handovers</div><div class="card"><h2>Stock movements</h2><div class="tw"><table><thead><tr><th>Time</th><th>Material</th><th>Type</th><th>Qty</th><th>Request</th><th>By</th></tr></thead><tbody>${moves.map(m => `<tr><td>${m.t}</td><td>${esc(mat(m.mat).name)}</td><td>${m.type}</td><td>${m.q}</td><td>${m.req ? code("REQ", m.req) : "-"}</td><td>${m.by}</td></tr>`).join("")}</tbody></table></div></div><div class="card"><h2>Money transactions</h2><div class="tw"><table><thead><tr><th>Time</th><th>Request</th><th>Approved</th><th>Paid</th><th>By</th></tr></thead><tbody>${money.length ? money.map(m => `<tr><td>${m.t}</td><td>${code("REQ", m.req)}</td><td>$${m.ap.toFixed(2)}</td><td>$${m.paid.toFixed(2)}</td><td>${m.by}</td></tr>`).join("") : '<tr><td colspan="5" class="empty">No money handed over yet</td></tr>'}</tbody></table></div></div>` },
  hist() { const l = reqs.flatMap(r => r.h.map(x => ({ ...x, r }))).reverse(); return `<h1>History</h1><div class="mute" style="margin-bottom:14px">Who did what, and when</div><div class="card tw"><table><thead><tr><th>Time</th><th>Request</th><th>Actor</th><th>Action</th></tr></thead><tbody>${l.map(x => `<tr><td>${x.t}</td><td>${code("REQ", x.r.id)}</td><td>${esc(x.who)}</td><td>${esc(x.txt)}</td></tr>`).join("")}</tbody></table></div>` },
  profile() {
    const u = me(); return `<h1>Profile</h1><div class="mute" style="margin-bottom:14px">Update your name and profile photo</div><div class="card form"><div class="prof">${av(u, 110)}<div><div class="acts"><label class="b big" style="margin:0;cursor:pointer">Upload photo<input type="file" accept="image/*" hidden onchange="upload(this)"></label>${u.avatar ? '<button class="b big line" onclick="me().avatar=null;save();render()">Remove</button>' : ""}</div><div class="mute sm" style="margin-top:8px">JPG or PNG, up to 8 MB. Your photo is cropped to a square.</div></div></div>
<div class="two"><div><label for="pn">Full name</label><input id="pn" value="${esc(u.name)}"></div><div><label>Role</label><input value="${u.role[0].toUpperCase() + u.role.slice(1)}" disabled></div><div><label>Username</label><input value="${u.user}" disabled></div><div><label>Email</label><input value="${u.email}" disabled></div></div><div class="err" id="pe"></div><button class="b big" onclick="saveName()">Save changes</button></div>`
  }
};
function go(v) { S.view = v; S.q = ""; render() }
function render() {
  if (!S.uid) return login(); document.documentElement.dataset.theme = S.dark ? "dark" : "light"; const u = me(), n = S.role == "teacher" || S.role == "finance" ? 0 : 0;
  const cnt = S.role == "teacher" ? reqs.filter(r => r.status == ST.PT).length : S.role == "finance" ? reqs.filter(r => r.status == ST.PF || r.status == ST.AP).length : mine().filter(r => r.status == ST.PT || r.status == ST.PF).length;
  $("#root").innerHTML = `<div class="app"><aside class="side"><div class="logo">${CAP}<span>${SCHOOL}</span></div><nav class="nav">${NAV[S.role].map(([v, i, t]) => `<button class="${S.view == v ? "on" : ""}" onclick="go('${v}')"><span>${i}</span>${t}</button>`).join("")}</nav><button class="out" onclick="S.uid=0;login()"><span>⏻</span>Logout</button></aside>
<main class="main"><div class="top"><button class="ic" aria-label="Theme" onclick="S.dark=!S.dark;render()">${S.dark ? "☀" : "☾"}</button><button class="ic" aria-label="Notifications" onclick="go('dash');toast('${cnt} request(s) need attention')">🔔${cnt ? `<span class="dot">${cnt}</span>` : ""}</button><button class="me" onclick="go('profile')">${av(u, 32)}<span>${esc(u.name.split(" ")[0])}<span class="mute" style="font-weight:400"> ${u.role[0].toUpperCase() + u.role.slice(1)}</span></span></button></div>${P[S.view]()}</main></div>`
}

/* ---------- actions ---------- */
function upload(inp) { const f = inp.files[0]; if (!f) return; if (!f.type.startsWith("image/")) return toast("Choose an image file (JPG or PNG)."); if (f.size > 8e6) return toast("That image is over 8 MB. Choose a smaller one."); const rd = new FileReader(); rd.onload = () => { const im = new Image(); im.onload = () => { const c = document.createElement("canvas"); c.width = c.height = 240; const s = Math.min(im.width, im.height); c.getContext("2d").drawImage(im, (im.width - s) / 2, (im.height - s) / 2, s, s, 0, 0, 240, 240); me().avatar = c.toDataURL("image/jpeg", .85); save(); render(); toast("Profile photo updated") }; im.onerror = () => toast("Could not read that image."); im.src = rd.result }; rd.readAsDataURL(f) }
function saveName() { const v = $("#pn").value.trim(); if (!v) return $("#pe").textContent = "Enter your full name."; me().name = v; save(); render(); toast("Profile saved") }
function submitReq() {
  const p = $("#p").value.trim(), d = $("#d").value, e = m => $("#fe").textContent = m, t = S.type; let r = R(Math.max(...reqs.map(x => x.id)) + 1, t, S.uid, { purpose: p, date: d }, ST.PT, [H(me().name, "Created request")]);
  if (t == "Material") { const q = +$("#q").value, m = mat($("#m").value); if (!(q > 0)) return e("Quantity must be at least 1."); if (q > m.stock) return e(`Only ${m.stock} ${m.name} in stock. Lower the quantity.`); r.mat = m.id; r.qty = q } else { const a = +$("#a").value; if (!(a > 0)) return e("Enter an amount greater than 0."); r.amount = a }
  if (!p) return e("Enter the purpose."); if (!d) return e("Choose the date you need it."); reqs.unshift(r); go("mine"); toast("Request sent. Status: Pending Teacher")
}
function cancel(id) { const r = reqs.find(x => x.id == id); if (r.by != S.uid) return; r.status = ST.CA; r.h.push(H(me().name, "Cancelled request")); render(); toast("Request cancelled") }
function decide(id, step, ok) {
  if (S.role != (step == "T" ? "teacher" : "finance")) return toast("You do not have permission to do this."); const r = reqs.find(x => x.id == id); if (ok) { r.status = step == "T" ? ST.PF : ST.AP; r.h.push(H(me().name, "Approved")); render(); return toast(step == "T" ? "Approved. Sent to finance" : "Approved. Ready for delivery") }
  modal(`<h2>Reject ${code("REQ", id)}</h2><div class="mute">${esc(title(r))}</div><label for="rs">Reason (required)</label><textarea id="rs" rows="3"></textarea><div class="err" id="me"></div><div class="acts"><button class="b bad big" onclick="reject(${id},'${step}')">Reject request</button><button class="b line big" onclick="modal()">Back</button></div>`)
}
function reject(id, step) { const v = $("#rs").value.trim(); if (!v) return $("#me").textContent = "A reason is required to reject."; const r = reqs.find(x => x.id == id); r.status = step == "T" ? ST.RT : ST.RF; r.h.push(H(me().name, "Rejected: " + v)); modal(); render(); toast("Request rejected") }
function deliver(id) { if (S.role != "finance") return; const r = reqs.find(x => x.id == id); if (r.type == "Money") return modal(`<h2>Record handover ${code("REQ", id)}</h2><label for="pa">Amount handed over (USD)</label><input id="pa" type="number" step="0.01" value="${r.amount}"><div class="err" id="me"></div><div class="acts"><button class="b big" onclick="finish(${id})">Confirm handover</button><button class="b line big" onclick="modal()">Back</button></div>`); finish(id) }
function finish(id) {
  const r = reqs.find(x => x.id == id); let note; if (r.type == "Material") { const m = mat(r.mat); if (r.qty > m.stock) return toast(`Not enough stock: ${m.stock} left, ${r.qty} needed`); m.stock -= r.qty; moves.unshift({ t: now(), mat: m.id, type: "Out", q: r.qty, req: r.id, by: me().name }); note = `Marked as delivered, stock reduced by ${r.qty}` } else { const a = +$("#pa").value; if (!(a > 0)) return $("#me").textContent = "Enter the amount handed over."; money.unshift({ t: now(), req: r.id, ap: r.amount, paid: a, by: me().name }); note = `Handed over $${a.toFixed(2)}` }
  r.status = ST.CO; r.h.push(H(me().name, note)); modal(); render(); toast("Request completed")
}
function editMat(id) { const m = id ? mat(id) : { name: "", cat: "Stationery", stock: 0, min: 5 }; modal(`<h2>${id ? "Edit" : "Add"} material</h2><label for="nn">Name</label><input id="nn" value="${esc(m.name)}"><div class="two"><div><label for="nc">Category</label><select id="nc">${["Stationery", "Equipment", "Other"].map(c => `<option ${c == m.cat ? "selected" : ""}>${c}</option>`).join("")}</select></div><div><label for="nm">Minimum level</label><input id="nm" type="number" min="0" value="${m.min}"></div>${id ? "" : `<div><label for="ns">Starting stock</label><input id="ns" type="number" min="0" value="0"></div>`}</div><div class="err" id="me"></div><div class="acts"><button class="b big" onclick="saveMat(${id || 0})">Save material</button><button class="b line big" onclick="modal()">Back</button></div>`) }
function saveMat(id) { const n = $("#nn").value.trim(); if (!n) return $("#me").textContent = "Enter a material name."; const o = { name: n, cat: $("#nc").value, min: Math.max(0, +$("#nm").value) }; if (id) Object.assign(mat(id), o); else mats.push({ id: Math.max(...mats.map(m => m.id)) + 1, stock: Math.max(0, +$("#ns").value), on: 1, ...o }); modal(); render(); toast("Material saved") }
function delMat(id) { const m = mat(id); modal(`<h2>Delete ${esc(m.name)}?</h2><p class="mute">It will be hidden from the list and request form. Past records are kept.</p><div class="acts"><button class="b bad big" onclick="mat(${id}).on=0;modal();render();toast('Material deleted')">Delete</button><button class="b line big" onclick="modal()">Back</button></div>`) }
function restock(id) { const m = mat(id); modal(`<h2>Add stock: ${esc(m.name)}</h2><div class="mute">Currently ${m.stock} on hand</div><label for="rq">Quantity received</label><input id="rq" type="number" min="1" value="10"><div class="err" id="me"></div><div class="acts"><button class="b big" onclick="doRestock(${id})">Add stock</button><button class="b line big" onclick="modal()">Back</button></div>`) }
function doRestock(id) { const q = +$("#rq").value; if (!(q > 0)) return $("#me").textContent = "Enter a quantity above 0."; mat(id).stock += q; moves.unshift({ t: now(), mat: id, type: "In", q, req: 0, by: me().name }); modal(); render(); toast("Stock updated") }
function detail(id) { const r = reqs.find(x => x.id == id); modal(`<h2>${code("REQ", id)} · ${r.type}</h2>${pill(r.status)}<p><b>${esc(title(r))}</b><br><span class="mute">${esc(r.purpose)} · needed ${fmt(r.date)}<br>Requested by ${esc(U(r.by).name)}</span></p><b>History</b><div class="tl">${r.h.map(x => `<div><b>${esc(x.who)}</b> ${esc(x.txt)}<div class="mute sm">${x.t}</div></div>`).join("")}</div><button class="b line big" onclick="modal()">Close</button>`) }
login();
;
const PE = "Pending", AP = "Approved", RJ = "Rejected", RE = "Returned";
Object.assign(PILL, { [PE]: "warn", [AP]: "ok", [RJ]: "bad", [RE]: "pri" }); ST.PT = PE; PILL[ST.CA] = "bad";
const ROLES = ["admin", "finance", "education", "teacher", "student"];
const LB = { admin: "System Admin", finance: "Finance / Staff", education: "Education Teacher", teacher: "Normal Teacher", student: "Student" };
const iso = () => new Date().toLocaleDateString("en-CA");
let budgets = { Science: 2000, Office: 1500, Finance: 1000 }, nid = 100;
users.push({ id: 6, role: "admin", name: "System Admin", user: "sysadmin", email: "sysadmin@school.edu", pw: "admin123" }, { id: 8, role: "education", name: "Education Teacher", user: "edu", email: "edu@school.edu", pw: "demo1234" });
users.forEach(u => u.status = "active");
const mk = (id, type, by, o) => ({ id, type, by, status: PE, h: [H(U(by).name, "Created request")], created: iso(), date: "2027-01-04", ...o });
reqs = [mk(1, "Material", 1, { mat: 1, qty: 10, purpose: "Project supplies", ret: "2027-01-08" }), mk(2, "Money", 4, { dept: "Science", item: "Test tubes", qty: 50, price: .8, amount: 40, purpose: "Test tubes × 50: lab class" })];
try { const d = JSON.parse(localStorage.getItem("si_v2")); if (d) ({ users, mats, reqs, moves, budgets, nid } = d) } catch (e) { }
users.forEach(u => { if (u.role == "office") u.role = "finance" });
save = () => { try { localStorage.setItem("si_v2", JSON.stringify({ users, mats, reqs, moves, budgets, nid })) } catch (e) { } };
const mail = (to, m) => alert(`Simulated email to ${to}\n\n${m}`);
const approver = r => S.role == "finance" || S.role == "education" && ["student", "teacher"].includes(U(r.by).role);
const can = r => r.status == PE && (r.type == "Money" ? S.role == "finance" && r.by != S.uid : approver(r));
const A = r => (typeof extra == "function" ? extra(r) : "") + (can(r) ? `<button class="b ok" onclick="decide(${r.id},1)">Approve</button><button class="b bad" onclick="decide(${r.id},0)">Reject</button>` : "") + (r.type == "Material" && r.status == AP && approver(r) ? `<button class="b" onclick="giveBack(${r.id})">Mark returned</button>` : "") + (r.status == PE && r.by == S.uid ? `<button class="b line" onclick="cancel(${r.id})">Cancel</button>` : "");
const seen = () => reqs.filter(r => r.by == S.uid || S.role == "admin" || (r.type == "Material" ? approver(r) : S.role == "finance"));
function decide(id, ok) {
  const r = reqs.find(x => x.id == id); if (!can(r)) return toast("Not allowed");
  if (!ok) { const why = prompt("Reason for rejecting"); if (!why) return; r.status = RJ; r.h.push(H(me().name, "Rejected: " + why)); return render() }
  if (r.type == "Material") { const m = mat(r.mat); if (r.qty > m.stock) return toast("Not enough stock"); m.stock -= r.qty; moves.unshift({ t: now(), mat: m.id, type: "Out", q: r.qty, req: id, by: me().name }) }

  r.status = AP; r.h.push(H(me().name, "Approved")); render()
}
function giveBack(id) { const r = reqs.find(x => x.id == id); if (r.status != AP || !approver(r)) return; mat(r.mat).stock += r.qty; r.status = RE; r.h.push(H(me().name, "Returned")); moves.unshift({ t: now(), mat: r.mat, type: "In", q: r.qty, req: id, by: me().name }); render() }
const nav = (v, i, t) => [v, i, t], D = nav("dash", "⌂", "Dashboard"), F = nav("form", "✚", "New Request"), M = nav("mine", "☰", "My Requests"), AV = nav("appr", "✔", "Approvals"), SK = nav("stock", "▣", "Inventory"), EX = nav("exp", "⇩", "Reports"), HI = nav("hist", "⏲", "History"), PR = nav("profile", "☺", "Profile");
Object.assign(NAV, { student: [D, SK, F, M, PR], teacher: [D, SK, F, M, PR], education: [D, SK, F, M, AV, PR], finance: [D, SK, F, M, AV, EX, HI, PR], admin: [D, nav("users", "☻", "Users"), PR] });
const head = (t, s) => `<h1>${t}</h1><div class="mute" style="margin-bottom:14px">${s}</div>`;
tbl = () => S.view == "stock" ? (S.role == "finance" ? stockT() : `<div class="tw"><table><tr><th>Material</th><th>Category</th><th>Stock</th></tr>${act().filter(m => m.name.toLowerCase().includes(S.q.toLowerCase())).map(m => `<tr><td>${esc(m.name)}</td><td>${esc(m.cat)}</td><td>${m.stock}</td></tr>`).join("")}</table></div>`) : rtable(flt(S.view == "mine" ? reqs.filter(r => r.by == S.uid) : seen()), S.view != "mine", A);
const list = (t, s) => () => head(t, s) + `<div class="card">${srch()}<div id="tb">${tbl()}</div></div>`;
P.mine = list("My Requests", "Status, borrow dates and history of your requests"); P.appr = list("Requests", "Review and approve");
const sl = list("Inventory", "Current materials and stock");
P.stock = () => (S.role == "finance" ? '<button class="b big" style="float:right" onclick="editMat()">+ Add Material</button>' : "") + sl();
P.dash = () => { if (S.role == "admin") return head("Admin Dashboard", "Manage the people who use this system") + `<div class="stats">${stat("☻", "#2f6bf0", "Users", users.length)}${stat("✔", "#1e9e5a", "Active", users.filter(u => u.status == "active").length)}${stat("✖", "#e5484d", "Banned", users.filter(u => u.status != "active").length)}</div><button class="b big" onclick="go('users')">Manage users</button>`; const l = seen(), c = s => l.filter(r => r.status == s).length; return head(LB[S.role] + " Dashboard", "Hello, " + esc(me().name)) + `<div class="stats">${stat("▤", "#2f6bf0", "Requests", l.length)}${stat("◔", "#e08a00", "Pending", c(PE))}${stat("✔", "#1e9e5a", "Approved", c(AP))}${stat("⚠", "#e5484d", "Low stock", low().length)}</div><div class="card"><h2>Recent requests</h2>${rtable(l.slice(0, 6), true, A)}</div>` };
P.form = () => {
  const canM = ["student", "teacher", "education", "admin"].includes(S.role), canC = S.role != "student"; if (!canM) S.type = "Money"; if (!canC) S.type = "Material"; const m = S.type == "Material", inp = (id, l, t = "text") => `<div><label for="${id}">${l}</label><input id="${id}" type="${t}"></div>`;
  return head("New Request", "All fields are required") + `<div class="card form">${canM && canC ? `<div class="tabs"><button class="${m ? "on" : ""}" onclick="S.type='Material';render()">Material Request</button><button class="${m ? "" : "on"}" onclick="S.type='Money';render()">Money Request</button></div>` : ""}<div class="two">${m ? `<div><label for="m">Material</label><select id="m">${act().map(x => `<option value="${x.id}">${esc(x.name)} (${x.stock})</option>`).join("")}</select></div>${inp("q", "Quantity", "number")}${inp("d", "Borrow date", "date")}${inp("rd", "Return date", "date")}` : `${inp("dp", "Department")}${inp("it", "Item name")}${inp("q", "Quantity", "number")}${inp("pc", "Unit price (USD)", "number")}`}${inp("p", m ? "Purpose" : "Reason")}</div><div class="err" id="fe"></div><button class="b big" onclick="submitReq()">Submit Request</button></div>`
};
submitReq = () => {
  const v = i => ($("#" + i)?.value || "").trim(), e = t => $("#fe").textContent = t, q = +v("q"), p = v("p"); if (!(Number.isInteger(q) && q > 0)) return e("Quantity must be a whole number, 1 or more."); if (!p) return e("Fill in every field."); let o;
  if (S.type == "Material") { if (!v("d") || v("rd") < v("d")) return e("Choose dates; return cannot be before borrow."); o = { mat: +v("m"), qty: q, date: v("d"), ret: v("rd"), purpose: p + " (return " + fmt(v("rd")) + ")" } }
  else { const price = +v("pc"); if (!v("dp") || !v("it") || !(price > 0)) return e("Fill in every field."); o = { dept: v("dp"), item: v("it"), qty: q, price, amount: q * price, date: iso(), purpose: `${v("it")} × ${q}: ${p}` } }
  reqs.unshift(mk(++nid, S.type, S.uid, o)); go("mine"); toast("Request sent")
};
P.users = () => head("Users", "Create, edit, ban and delete accounts") + `<button class="b big" onclick="editUser()">+ Create user</button><div class="card tw" style="margin-top:14px"><table><tr><th>Name</th><th>Email</th><th>Role</th><th>Status</th><th>Actions</th></tr>${users.map(u => `<tr><td>${esc(u.name)}</td><td>${esc(u.email)}</td><td>${LB[u.role]}</td><td>${u.status}</td><td><button class="b" onclick="editUser(${u.id})">Edit / reset password</button> ${u.id != S.uid ? `<button class="b line" onclick="ban(${u.id})">${u.status == "active" ? "Ban" : "Activate"}</button> <button class="b bad" onclick="delUser(${u.id})">Delete</button>` : ""}</td></tr>`).join("")}</table></div>`;
function editUser(id) { const u = id ? U(id) : { name: "", email: "", role: "student" }; modal(`<h2>${id ? "Edit" : "Create"} user</h2><label>Name</label><input id="un" value="${esc(u.name)}"><label>Email</label><input id="ue" value="${esc(u.email)}"><label>Role</label><select id="ur" ${id == S.uid ? "disabled" : ""}>${ROLES.filter(r => r != "admin" || u.role == "admin").map(r => `<option value="${r}" ${r == u.role ? "selected" : ""}>${LB[r]}</option>`).join("")}</select><label>${id ? "New password (leave empty to keep)" : "Password"}</label><input id="up"><div class="err" id="me"></div><button class="b big" onclick="saveUser(${id || 0})">Save</button>`) }
function saveUser(id) {
  const name = $("#un").value.trim(), email = $("#ue").value.trim().toLowerCase(), role = $("#ur").value, pw = $("#up").value;
  if (!name || !email.includes("@") || ((!id || pw) && pw.length < 6)) return $("#me").textContent = "Enter a name, email and a 6+ character password.";
  if (users.some(u => u.email == email && u.id != id)) return $("#me").textContent = "Email already used.";
  if (id) Object.assign(U(id), { name, email, role }, pw ? { pw } : {}); else { users.push({ id: ++nid, name, email, role, pw, user: email.split("@")[0], status: "active" }); mail(email, `Welcome!\nEmail: ${email}\nPassword: ${pw}`) } modal(); render()
}
function ban(id) { const u = U(id); u.status = u.status == "active" ? "inactive" : "active"; render() }
function delUser(id) { if (reqs.some(r => r.by == id)) return toast("This user has requests. Ban instead."); if (confirm("Delete this user?")) { users = users.filter(u => u.id != id); render() } }
P.exp = () => head("Reports", "Filters apply to request reports") + `<div class="card form"><div class="two"><div><label>Report</label><select id="xt"><option>Money requests</option><option>Borrow requests</option><option>Inventory</option></select></div><div><label>Status</label><select id="xs"><option>all</option><option>Pending</option><option>Approved</option><option>Rejected</option></select></div><div><label>From</label><input id="xf" type="date"></div><div><label>To</label><input id="xo" type="date"></div></div><p class="acts">${["csv", "xlsx", "pdf"].map(f => `<button class="b big" onclick="dl('${f}')">${f.toUpperCase()}</button>`).join("")}</p></div>`;
function dl(f) {
  const t = $("#xt").value, s = $("#xs").value, a = $("#xf").value, b = $("#xo").value, money = t[0] == "M"; let head, rows, total;
  if (t[0] == "I") { head = ["ID", "Name", "Category", "Stock"]; rows = act().map(m => [m.id, m.name, m.cat, m.stock]); total = "Total stock: " + rows.reduce((n, r) => n + r[3], 0) }
  else {
    const l = reqs.filter(r => r.type == (money ? "Money" : "Material") && (s == "all" || r.status == s) && (!a || (money ? r.created : r.date) >= a) && (!b || (money ? r.created : r.date) <= b));
    head = money ? ["ID", "Requester", "Department", "Item", "Qty", "Unit price", "Total", "Reason", "Status", "Created"] : ["ID", "Requester", "Item", "Qty", "Purpose", "Borrow", "Return", "Status"];
    rows = l.map(r => money ? [r.id, U(r.by).name, r.dept, r.item, r.qty, r.price, r.amount, r.purpose, r.status, r.created] : [r.id, U(r.by).name, mat(r.mat).name, r.qty, r.purpose, r.date, r.ret, r.status]);
    total = money ? "Total amount: $" + l.filter(r => !r.step1).reduce((n, r) => n + r.amount, 0).toFixed(2) : "Total quantity: " + l.reduce((n, r) => n + r.qty, 0)
  }
  const name = t.replace(" ", "_"), info = `${t} | ${iso()} | status: ${s} | ${a || "start"} to ${b || "today"}`;
  if (f == "csv") { const c = x => { let v = String(x); if (/^[=+\-@]/.test(v)) v = "'" + v; return `"${v.replace(/"/g, '""')}"` }, l = document.createElement("a"); l.href = URL.createObjectURL(new Blob(["\ufeff" + [head, ...rows, [total]].map(r => r.map(c).join(",")).join("\r\n")])); l.download = name + ".csv"; return l.click() }
  if (f == "xlsx") { if (!window.XLSX) return toast("Excel export needs internet"); const w = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(w, XLSX.utils.aoa_to_sheet([[info], head, ...rows, [total]]), "Report"); return XLSX.writeFile(w, name + ".xlsx") }
  if (!window.jspdf) return toast("PDF export needs internet"); const d = new jspdf.jsPDF({ orientation: "landscape" }); d.text(info, 14, 14); d.autoTable({ startY: 20, head: [head], body: rows, foot: [[{ content: total, colSpan: head.length }]], showFoot: "lastPage" }); d.save(name + ".pdf")
}
const oLogin = login, oRender = render;
login = err => {
  if (!users.some(u => u.role == S.rt)) S.rt = "admin"; oLogin(err); const d = users.find(u => u.role == S.rt); $("#pw").value = d.pw;
  $(".chips").innerHTML = ROLES.map(k => `<button onclick="S.rt='${k}';login()">${LB[k]}</button>`).join("");
  $(".chips").insertAdjacentHTML("afterend", '<p><button class="b line big" style="width:100%" onclick="otp()">Login with a one-time code</button></p>')
};
function enter(u) { S.uid = u.id; S.role = u.role; S.view = "dash"; S.q = ""; render() }
doLogin = () => { const v = $("#em").value.trim().toLowerCase(), u = users.find(x => (x.email == v || x.user == v) && x.pw == $("#pw").value); if (!u) return login("Incorrect email, username or password."); if (u.status != "active") return login("This account is inactive."); enter(u) };
function otp() { const v = $("#em").value.trim().toLowerCase(), u = users.find(x => (x.email == v || x.user == v) && x.status == "active"); if (!u) return login("Enter the email of an active account."); const c = String(100000 + crypto.getRandomValues(new Uint32Array(1))[0] % 900000); mail(u.email, "Your login code is " + c); const i = prompt("Enter the 6-digit code"); if (i === c) enter(u); else if (i !== null) login("Wrong code.") }
render = () => {
  mats.forEach(m => m.min = 4); const fresh = mats.filter(m => m.on && m.stock < 5 && !m.warned); mats.forEach(m => m.warned = m.stock < 5);
  if (S.uid) { oRender(); const n = seen().filter(can).length, b = $('[aria-label="Notifications"]'); b.innerHTML = "🔔" + (n ? `<span class="dot">${n}</span>` : ""); b.onclick = () => toast(n + " request(s) waiting for you"); if (fresh.length) mail("finance@school.edu", "Low stock: " + fresh.map(m => `${m.name} (${m.stock})`).join(", ")) } else login(); save()
};
render();
;
let cfg = {}; try { cfg = JSON.parse(localStorage.getItem("si_mail")) || {} } catch (e) { }
const ready = () => cfg.service && cfg.template && cfg.key;
async function sendPw(u) {
  const pw = Array.from(crypto.getRandomValues(new Uint32Array(8)), n => "ABCDEFGHJKMNPQRSTUVWXYZ23456789"[n % 31]).join("");
  const text = `Hello ${u.name},\nEmail: ${u.email}\nYour one-time password: ${pw}\nIt works for one login only.`;
  if (!ready()) mail(u.email, text);
  else try {
    const r = await fetch("https://api.emailjs.com/api/v1.0/email/send", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ service_id: cfg.service, template_id: cfg.template, user_id: cfg.key, template_params: { to_email: u.email, subject: "Your School Inventory password", message: text } }) });
    if (!r.ok) throw Error(await r.text())
  } catch (e) { toast("Email not sent: " + e.message); return false }
  u.pw = pw; u.once = true; save(); toast("Password sent to " + u.email); return true
}
editUser = id => { const u = id ? U(id) : { name: "", email: "", role: "student" }; modal(`<h2>${id ? "Edit" : "Create"} user</h2><label>Name</label><input id="un" value="${esc(u.name)}"><label>Email</label><input id="ue" type="email" value="${esc(u.email)}"><label>Role</label><select id="ur" ${id == S.uid ? "disabled" : ""}>${ROLES.filter(r => r != "admin" || u.role == "admin").map(r => `<option value="${r}" ${r == u.role ? "selected" : ""}>${LB[r]}</option>`).join("")}</select>${id ? "" : '<p class="mute sm">A password is created and emailed automatically.</p>'}<div class="err" id="me"></div><button class="b big" onclick="saveUser(${id || 0})">${id ? "Save" : "Create and send password"}</button>`) };
saveUser = async id => {
  const name = $("#un").value.trim(), email = $("#ue").value.trim().toLowerCase(), role = $("#ur").value;
  if (!name || !/^\S+@\S+\.\S+$/.test(email)) return $("#me").textContent = "Enter a name and a valid email.";
  if (users.some(u => u.email == email && u.id != id)) return $("#me").textContent = "Email already used.";
  modal(); if (id) { Object.assign(U(id), { name, email, role }); return render() }
  const u = { id: ++nid, name, email, role, pw: null, once: true, user: email.split("@")[0], status: "active" }; users.push(u); render(); await sendPw(u); render()
};
const usersPage = P.users;
P.users = () => usersPage().replaceAll("Edit / reset password", "Edit").replace(/<button class="b" onclick="editUser\((\d+)\)">Edit<\/button>/g, (m, id) => m + (U(id).role == "admin" ? "" : ` <button class="b ok" onclick="sendPw(U(${id}))">Send new password</button>`));
const baseLogin = login;
login = err => { baseLogin(err); if (users.find(u => u.role == S.rt).once) $("#pw").value = ""; const b = $('[onclick="otp()"]'); b.textContent = "Email me a new password" };
otp = async () => { const v = $("#em").value.trim().toLowerCase(), u = users.find(x => (x.email == v || x.user == v) && x.status == "active" && x.role != "admin"); if (!u) return login("Enter the email of an active student or staff account."); await sendPw(u); $("#pw").value = "" };
doLogin = () => {
  const v = $("#em").value.trim().toLowerCase(), p = $("#pw").value, u = users.find(x => (x.email == v || x.user == v) && p && x.pw === p);
  if (!u) return login("Wrong email or password. A one-time password works only once."); if (u.status != "active") return login("This account is inactive.");
  if (u.once) { u.pw = null; save() } enter(u)
};
NAV.admin.splice(2, 0, ["mailset", "✉", "Email Setup"]);
P.mailset = () => head("Email Setup", "Keys from your emailjs.com account. Without them, passwords appear in a pop-up.") + `<div class="card form">${[["service", "Service ID"], ["template", "Template ID"], ["key", "Public Key"]].map(([k, l]) => `<label>${l}</label><input id="c_${k}" value="${esc(cfg[k] || "")}">`).join("")}<p><button class="b big" onclick="saveMail()">Save</button></p></div>`;
function saveMail() { for (const k of ["service", "template", "key"]) cfg[k] = $("#c_" + k).value.trim(); try { localStorage.setItem("si_mail", JSON.stringify(cfg)) } catch (e) { } toast("Email settings saved") }
render();
;
if (0) users.push({ id: ++nid, role: "finance", name: "Finance Office 2", user: "finance2", email: "finance2@school.edu", pw: "demo1234", status: "active" });
const firstDecide = decide;
decide = (id, ok) => {
  const r = reqs.find(x => x.id == id);
  if (ok && r.type == "Money" && U(r.by).role != "finance" && can(r)) { r.status = AP; r.step1 = true; r.h.push(H(me().name, "Approved. Finance must now request the money")); render(); return toast("Approved. Now press Request this money") }
  firstDecide(id, ok)
};
function extra(r) { return S.role == "finance" && r.step1 && r.status == AP && !reqs.some(x => x.src == r.id && x.status != RJ && x.status != ST.CA) ? `<button class="b" onclick="second(${r.id})">Request this money</button>` : "" }
function second(id) {
  const r = reqs.find(x => x.id == id); if (!extra(r)) return;
  reqs.unshift(mk(++nid, "Money", S.uid, { src: id, dept: r.dept, item: r.item, qty: r.qty, price: r.price, amount: r.amount, date: iso(), purpose: `${r.purpose} (for ${code("REQ", id)})` }));
  r.h.push(H(me().name, "Requested the money")); render(); toast("Sent. Another Finance account must approve it")
}
save();
;
users.forEach(u => u.once = false);
const newPw = () => Array.from(crypto.getRandomValues(new Uint32Array(8)), n => "ABCDEFGHJKMNPQRSTUVWXYZ23456789"[n % 31]).join("");
sendPw = async (u, pw = newPw()) => {
  const text = `Hello ${u.name},\nEmail: ${u.email}\nYour password: ${pw}\nYou can use it every time until the Admin changes it.`;
  if (!ready()) mail(u.email, text);
  else try {
    const r = await fetch("https://api.emailjs.com/api/v1.0/email/send", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ service_id: cfg.service, template_id: cfg.template, user_id: cfg.key, template_params: { to_email: u.email, subject: "Your School Inventory password", message: text } }) });
    if (!r.ok) throw Error(await r.text())
  } catch (e) { toast("Email not sent: " + e.message); return false }
  u.pw = pw; u.once = false; delete u.reset; save(); toast("Password sent to " + u.email); return true
};
const fpLogin = login;
login = err => {
  fpLogin(err); const d = users.find(u => u.role == S.rt); if (d && d.pw != "demo1234") $("#pw").value = "";
  const o = $('[onclick="otp()"]'); if (o) o.closest("p").remove();
  const a = $(".lbox a"); a.onclick = () => { forgotPage(); return false }
};
function forgotPage() { $(".lbox").innerHTML = `<div><h1 style="text-align:center">Forgot Password</h1><p class="mute" style="text-align:center">Type your email. The Admin will send you a new password.</p><label for="fem">Email</label><input id="fem" type="email"><div class="err" id="ferr"></div><button class="b big" style="width:100%" onclick="askReset()">Send to Admin</button><p><button class="b line big" style="width:100%" onclick="login()">Back to Login</button></p></div>` }
function askReset() {
  const v = $("#fem").value.trim().toLowerCase(); if (!/^\S+@\S+\.\S+$/.test(v)) return $("#ferr").textContent = "Enter a valid email.";
  const u = users.find(x => x.email.toLowerCase() == v && x.role != "admin" && x.status == "active"); if (u) { u.reset = new Date().toLocaleString(); save() }
  login(); toast("If this email has an account, the Admin can now see your request.")
}
function resetModal(id) { const u = U(id); modal(`<h2>Reset password</h2><p>${esc(u.name)} (${esc(u.email)})</p><label for="rp">New password (6 or more characters)</label><input id="rp" value="${newPw()}"><div class="err" id="rerr"></div><button class="b big" onclick="doReset(${id})">Save and send email</button>`) }
async function doReset(id) {
  const pw = $("#rp").value.trim(); if (pw.length < 6) return $("#rerr").textContent = "Use 6 or more characters.";
  if (await sendPw(U(id), pw)) { modal(); render() }
}
const waiting = () => { const l = users.filter(u => u.reset); return `<div class="card tw" style="margin:14px 0"><h2>Forgot password requests (${l.length})</h2>${l.length ? `<table>${l.map(u => `<tr><td>${esc(u.name)}</td><td>${esc(u.email)}</td><td>${esc(u.reset)}</td><td><button class="b ok" onclick="resetModal(${u.id})">Reset password</button></td></tr>`).join("")}</table>` : '<p class="mute">No requests.</p>'}</div>` };
const fpDash = P.dash; P.dash = () => fpDash() + (S.role == "admin" ? waiting() : "");
P.users = () => head("Users", "Create, edit, ban and delete accounts") + `<button class="b big" onclick="editUser()">+ Create user</button>` + waiting() + `<div class="card tw"><table><tr><th>Name</th><th>Email</th><th>Role</th><th>Status</th><th>Actions</th></tr>${users.map(u => `<tr><td>${esc(u.name)}</td><td>${esc(u.email)}</td><td>${LB[u.role]}</td><td>${u.status}</td><td><button class="b" onclick="editUser(${u.id})">Edit</button>${u.role == "admin" ? "" : ` <button class="b ok" onclick="resetModal(${u.id})">Reset password</button> <button class="b line" onclick="ban(${u.id})">${u.status == "active" ? "Ban" : "Activate"}</button> <button class="b bad" onclick="delUser(${u.id})">Delete</button>`}</td></tr>`).join("")}</table></div>`;
/* Open directly as the default Admin */
enter(users.find(u => u.role == "admin"));
;
const gLogin = login;
login = err => {
  gLogin(err); if (S.rt == "admin") { const a = users.find(u => u.role == "admin"); $("#em").value = a.email; $("#pw").value = a.pw }
  const n = $(".chips").previousElementSibling; n.textContent = "Demo accounts (password demo1234, System Admin: admin123):"
};
const gAsk = askReset;
askReset = () => {
  const v = $("#fem").value.trim().toLowerCase(), u = users.find(x => x.email.toLowerCase() == v && x.role != "admin" && x.status == "active"); gAsk();
  const a = users.find(x => x.role == "admin");
  if (u && ready()) fetch("https://api.emailjs.com/api/v1.0/email/send", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ service_id: cfg.service, template_id: cfg.template, user_id: cfg.key, template_params: { to_email: a.email, subject: "Forgot password request", message: `${u.name} (${u.email}) forgot the password. Open Users and click Reset password.` } }) }).catch(() => { })
};
;
/* Admin never needs to log in */
const kLogin = login;
login = err => {
  kLogin(err); const b = [...document.querySelectorAll(".chips button")].find(x => x.textContent == "System Admin"); if (b) { b.textContent = "System Admin (no login)"; b.onclick = () => enter(users.find(u => u.role == "admin")) }
  $(".chips").previousElementSibling.textContent = "Demo accounts (password demo1234):"
};
;
function delAll() {
  if (!confirm("Delete ALL users except System Admin? Their requests are deleted too. This cannot be undone.")) return;
  users = users.filter(u => u.role == "admin"); reqs = []; save(); render(); toast("All users deleted")
}
const mUsers = P.users; P.users = () => mUsers().replace('+ Create user</button>', '+ Create user</button> <button class="b bad big" onclick="delAll()">Delete all users</button>');
render();
;
delUser = id => {
  const u = U(id); if (reqs.some(r => r.by == id && r.type == "Material" && r.status == AP)) return alert("This user still has borrowed items. Finance / Staff must mark them returned first, or use Ban.");
  if (!confirm("Delete " + u.name + "? Their requests are deleted too.")) return;
  users = users.filter(x => x.id != id); reqs = reqs.filter(r => r.by != id); save(); render(); toast("User deleted")
};
;
/* Admin can request too; delete confirmation is shown inside the page */
NAV.admin.splice(NAV.admin.length - 1, 0, F, M);
const ask = (text, yes) => { modal(`<h2>Please confirm</h2><p>${esc(text)}</p><button class="b bad big" id="yes">Yes, delete</button> <button class="b line big" onclick="modal()">Cancel</button>`); $("#yes").onclick = () => { modal(); yes(); save(); render() } };
delUser = id => {
  const u = U(id); if (reqs.some(r => r.by == id && r.type == "Material" && r.status == AP)) return modal(`<h2>Can't delete yet</h2><p>${esc(u.name)} still has borrowed items. Finance / Staff must click Mark returned first, or use Ban.</p><button class="b big" onclick="modal()">OK</button>`);
  ask("Delete " + u.name + "? Their requests are deleted too.", () => { users = users.filter(x => x.id != id); reqs = reqs.filter(r => r.by != id); toast("User deleted") })
};
delAll = () => ask("Delete ALL users except System Admin? Their requests are deleted too.", () => { users = users.filter(u => u.role == "admin"); reqs = []; toast("All users deleted") });
render();
;
/* Passwords never expire */
users.forEach(u => u.once = false);
doLogin = () => {
  const v = $("#em").value.trim().toLowerCase(), pw = $("#pw").value.trim(), u = users.find(x => (x.email.toLowerCase() == v || x.user == v) && pw && x.pw === pw);
  if (!u) return login("Wrong email or password. If you forgot it, click Forgot password.");
  if (u.status != "active") return login("This account is inactive."); enter(u)
};
;
/* Admin bell: count and list forgot-password requests */
function showResets() { const l = users.filter(u => u.reset); modal(`<h2>Password requests (${l.length})</h2>${l.length ? l.map(u => `<p><b>${esc(u.name)}</b> (${esc(u.email)}) requested a new password.<br><span class="mute">${esc(u.reset)}</span><br><button class="b ok" onclick="resetModal(${u.id})">Reset password</button></p>`).join("") : "<p>No new requests.</p>"}<button class="b line" onclick="modal()">Close</button>`) }
const bellRender = render;
render = () => { bellRender(); if (S.uid && S.role == "admin") { const n = users.filter(u => u.reset).length, b = $('[aria-label="Notifications"]'); b.innerHTML = "🔔" + (n ? `<span class="dot">${n}</span>` : ""); b.onclick = showResets } };
render();
;
/* New Request form: original two-tab design */
P.form = () => {
  if (S.role == "finance") S.type = "Money"; const m = S.type == "Material", tab = (t, l) => `<button class="${S.type == t ? "on" : ""}" onclick="S.type='${t}';render()">${l}</button>`;
  return `<h1>New Request</h1><div class="mute" style="margin-bottom:14px">Please fill in the information below</div><div class="card form" style="padding:0"><div class="tabs">${S.role == "finance" ? "" : tab("Material", "▣ Material Request")}${tab("Money", "$ Money Request")}</div><div style="padding:6px 20px 20px"><div class="two">${m ? `<div><label for="m">Select Material *</label><select id="m">${act().map(x => `<option value="${x.id}">${esc(x.name)} (${x.stock} in stock)</option>`).join("")}</select></div><div><label for="q">Quantity *</label><input id="q" type="number" min="1" value="1"></div>` : `<div><label for="a">Amount (USD) *</label><input id="a" type="number" min="1" step="0.01" placeholder="0.00"></div><div><div class="mute sm" style="padding-top:38px">Finance / Staff will review your request.</div></div>`}<div><label for="p">Purpose *</label><input id="p" placeholder="e.g. Class Activity"></div><div><label for="d">Required Date *</label><input id="d" type="date"></div></div><div class="err" id="fe"></div><div class="acts"><button class="b big" onclick="submitReq()">Submit Request</button><button class="b big line" onclick="go('dash')">Cancel</button></div></div></div>`
};
submitReq = () => {
  const v = i => ($("#" + i)?.value || "").trim(), err = t => $("#fe").textContent = t, p = v("p"), d = v("d"); let o;
  if (S.type == "Material") { const q = +v("q"); if (!(Number.isInteger(q) && q > 0)) return err("Quantity must be a whole number, 1 or more."); if (!p || !d) return err("Fill in every field."); o = { mat: +v("m"), qty: q, purpose: p, date: d, ret: "" } }
  else { const a = +v("a"); if (!(a > 0)) return err("Enter an amount above 0."); if (!p || !d) return err("Fill in every field."); o = { dept: LB[S.role], item: p, qty: 1, price: a, amount: a, purpose: p, date: d } }
  reqs.unshift(mk(++nid, S.type, S.uid, o)); go("mine"); toast("Request sent")
};
;
/* The Student button always fills a working demo student */
const sLogin = login;
login = err => {
  sLogin(err); const b = [...document.querySelectorAll(".chips button")].find(x => x.textContent == "Student"); if (!b) return;
  b.onclick = () => {
    let u = users.find(x => x.email == "student@school.edu"); if (!u) { u = { id: ++nid, role: "student", name: "Demo Student", user: "student", email: "student@school.edu" }; users.push(u) }
    Object.assign(u, { role: "student", status: "active", pw: "demo1234", once: false }); save(); S.rt = "student"; login(); $("#em").value = u.email; $("#pw").value = u.pw
  }
};
if (!S.uid) login();
