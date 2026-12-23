BattleDesHelper: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "705a3xD4ENH3KBJBbdS095G", "BattleDesHelper");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.BattleDesHelper = void 0;
var i = t("../../../battlesystem/battleinfo/RecordTypes"), n = t("../../../gameconfigs/CFMgr"), r = t("../../../gameconfigs/LangMgr"), a = t("../../../models/vos/RoleBaseInfo"), s = function() {
function t() {
this.player1 = null;
this.player2 = null;
this.p1s = [];
this.p2s = [];
this.positionStrArr = [ 10557, 10558, 10559, 10560, 10561 ];
}
t.prototype.getPlayer = function(t) {
if (this.player1.battleID == t) return this.player1;
for (var e = 0; e < this.p1s.length; e++) if (this.p1s[e].battleID == t) return this.p1s[e];
for (e = 0; e < this.p2s.length; e++) if (this.p2s[e].battleID == t) return this.p2s[e];
return this.player2;
};
t.prototype.parse = function(t, e) {
for (var o, a = 0; a < t.length; ++a) {
var s = t[a], l = null;
switch (s.t) {
case i.ITEM_SKILL:
var c = this.getPlayer(s.d[0]), p = n.getItem(s.d[1], "item");
l = this.replaceName(/\[5\]/g, c, r.getText(p.Data2));
e.push(this.createPItem(l, s));
break;

case i.ULTCOMP:
c = this.getPlayer(s.d[0]);
l = this.replaceName(/\[4\]/g, c, r.getText(11424));
e.push(this.createPItem(l, s));
break;

case i.NPOISONED:
var h = this.getPlayer(s.d[0]), u = this.getPlayer(s.d[1]);
l = this.replaceName(/\[4\]/g, h, r.getText(11389));
l = this.replaceName(/\[5\]/g, u, l);
e.push(this.createPItem(l, s));
break;

case i.PERISH:
var f = this.getPlayer(s.d[0]);
l = this.replaceName(/\[5\]/g, f, r.getText(10673));
e.push(this.createPItem(l, s));
break;

case i.HP_ENH_MP:
f = this.getPlayer(s.d[0]);
l = this.replaceName(/\[5\]/g, f, r.getText(10854));
e.push(this.createPItem(l, s));
break;

case i.MPSKIMMUNITY:
f = this.getPlayer(s.d[0]);
l = this.replaceName(/\[5\]/g, f, r.getText(10855));
e.push(this.createPItem(l, s));
break;

case i.USE_POTION:
var d = "", g = n.getItem(s.d[1], "item");
f = this.getPlayer(s.d[0]);
switch (g.Effect) {
case 2:
d = (d = r.getText(469).replace(/\[69\]/g, "[" + r.getText(g.Name) + "]")).replace(/\[71\]/g, r.getText(2));
break;

case 3:
d = (d = r.getText(469).replace(/\[69\]/g, "[" + r.getText(g.Name) + "]")).replace(/\[71\]/g, r.getText(3));
break;

case 6:
d = r.getText(470).replace(/\[69\]/g, "[" + r.getText(g.Name) + "]");
break;

case 23:
d = r.getText(1453).replace(/\[69\]/g, "[" + r.getText(g.Name) + "]");
break;

case 25:
d = r.getText(1452).replace(/\[69\]/g, "[" + r.getText(g.Name) + "]");
}
d = this.replaceName(/\[1\]/g, f, d);
e.push(this.createPItem(d, s));
break;

case i.WIN:
l = s.d[0] == this.player1.battleID ? r.getText(460) : r.getText(461);
e.push(this.createPItem(l, s));
break;

case i.BREATHE:
f = this.getPlayer(s.d[0]);
e.push(this.createPItem(this.replaceName(/\[4\]/g, f, r.getText(83)), s));
e.push({
description: this.replaceName(/\[4\]/g, f, r.getText(84)),
r: s.r
});
break;

case i.ESC:
f = this.getPlayer(s.d[0]);
var m = s.d[1];
e.push(this.createPItem(this.replaceName(/\[4\]/g, f, r.getText(m ? 10849 : 10850)), s));
e.push({
description: r.getText(m ? 463 : 464),
r: s.r
});
break;

case i.RETALIATE:
h = this.getPlayer(s.d[0]), u = this.getPlayer(s.d[1]);
l = this.replaceName(/\[4\]/g, h, r.getText(10848));
l = this.replaceName(/\[5\]/g, u, l);
e.push(this.createPItem(l, s));
break;

case i.EFT_OVERLAPPED:
h = this.getPlayer(s.d[0]), u = this.getPlayer(s.d[1]);
var y = n.getItem(s.d[2], "buff");
l = this.replaceName(/\[4\]/g, h, r.getText(y.diejiaDescription));
l = this.replaceName(/\[5\]/g, u, l);
e.push(this.createPItem(l, s));
break;

case i.RECKONING_RESULT:
h = this.getPlayer(s.d[0]), u = this.getPlayer(s.d[1]);
var v = n.getItem(s.d[2], "feat"), _ = (m = s.d[3], s.d[4]);
l = this.replaceName(/\[4\]/g, h, r.getText(_ ? 6001957 : m ? v.SuccessDescription : v.FaultDescription));
l = this.replaceName(/\[5\]/g, u, l);
e.push(this.createPItem(l, s));
break;

case i.SHOW_DAMAGE:
h = this.getPlayer(s.d[0]), u = this.getPlayer(s.d[1]);
var S = n.getItem(s.d[2], "skill"), M = s.d[3], I = S.Type;
if (0 != I) {
var E, T = n.getItem(I, "result");
E = M <= 0 ? r.getText(T.ATT7) : M <= 10 ? r.getText(T.ATT1) : M <= 20 ? r.getText(T.ATT2) : M <= 40 ? r.getText(T.ATT3) : M <= 60 ? r.getText(T.ATT4) : M <= 80 ? r.getText(T.ATT5) : r.getText(T.ATT6);
l = this.replaceName(/\[4\]/g, h, r.getText(10711) + E);
l = this.replaceName(/\[5\]/g, u, l);
(o = this.createPItem(l, s)).showHit = !0;
o.showHitTarget = s.d[1];
e.push(o);
}
break;

case i.PARRY:
S = n.getItem(s.d[0], "skill"), h = this.getPlayer(s.d[1]), u = this.getPlayer(s.d[2]);
var b = S.HoldDescription;
if (b.length > 0) {
var C = Math.floor(Math.random() * b.length);
l = this.replaceName(/\[4\]/g, h, r.getText(b[C]));
l = this.replaceName(/\[5\]/g, u, l);
}
e.push(this.createPItem(l, s));
break;

case i.DODGE:
f = this.getPlayer(s.d[0]);
if ((v = n.getItem(s.d[1], "feat")).MissDescription.length > 0) {
C = Math.floor(Math.random() * v.MissDescription.length);
l = (l = this.replaceName(/\[5\]/g, f, r.getText(v.MissDescription[C]))).replace(/\[8\]/g, "[" + r.getText(v.Name) + "]" + s.d[2] + "*");
}
e.push(this.createPItem(l, s));
break;

case i.STATES:
f = this.getPlayer(s.d[0]);
0 != (A = n.getItem(s.d[1], "buff")).Description && (l = (l = this.replaceName(/\[9\]/g, f, r.getText(10555))).replace(/\[10\]/g, r.getText(A.Description)));
e.push(this.createPItem(l, s));
break;

case i.STATE_IMMUNITY:
f = this.getPlayer(s.d[0]);
var A = n.getItem(s.d[1], "buff");
l = (l = this.replaceName(/\[9\]/g, f, r.getText(10556))).replace(/\[10\]/g, "[" + r.getText(A.Name) + "]");
e.push(this.createPItem(l, s));
break;

case i.ATK:
h = this.getPlayer(s.d[0]), u = this.getPlayer(s.d[1]), v = n.getItem(s.d[2], "feat");
var k = s.d[3], N = s.d[4], R = s.d[5], D = s.d[6], P = s.d[7], O = s.d[8];
(F = v.AttackDescription[Math.floor(v.AttackDescription.length * Math.random())]) || (F = 0);
if (O && h && h.partnerSkillId == O) {
l = this.replaceName(/\[4\]/g, h, r.getText(F));
l = this.replaceName(/\[9\]/g, {
name: h.partner1Name
}, l);
} else if (h.isPartner) if ((l = r.getText(F)).includes("[9]")) {
l = this.replaceName(/\[4\]/g, {
name: h.parentName
}, l);
l = this.replaceName(/\[9\]/g, h, l);
} else l = this.replaceName(/\[4\]/g, h, l); else l = this.replaceName(/\[4\]/g, h, r.getText(F));
l = this.replaceName(/\[5\]/g, u, l);
var B = Math.floor(Math.random() * this.positionStrArr.length);
l = l.replace(/\[6\]/g, r.getText(this.positionStrArr[B]));
if (N) {
g = n.getItem(N, "item");
l = l.replace(/\[7\]/g, "[" + r.getText(g.Name) + "]");
}
l = l.replace(/\[8\]/g, "[" + r.getText(v.Name) + "]" + (D ? "" : k + "*"));
if (P) {
g = n.getItem(P, "item");
l = l.replace(/\[11\]/g, "[" + r.getText(g.Name) + "]");
}
if (R) {
var w = this.replaceName(/\[4\]/g, h, r.getText(10554));
l = (w = this.replaceName(/\[5\]/g, u, w)) + l;
}
e.push(this.createPItem(l, s));
break;

case i.FROZEN:
f = this.getPlayer(s.d[0]);
e.push({
description: this.replaceName(/\[4\]/g, f, r.getText(10830)),
r: s.r
});
break;

case i.TIMEEF_TRIG:
f = this.getPlayer(s.d[0]), y = n.getItem(s.d[1], "buff");
l = (l = this.replaceName(/\[5\]/g, f, r.getText(y.EffectDes))).replace(/\[10\]/g, "[" + r.getText(y.Name) + "]");
e.push(this.createPItem(l, s));
break;

case i.REBIRTH:
f = this.getPlayer(s.d[0]);
e.push(this.createPItem(this.replaceName(/\[5\]/g, f, r.getText(11447)), s));
break;

case i.LUOYINGBF:
h = this.getPlayer(s.d[0]), u = this.getPlayer(s.d[1]), m = s.d[2];
l = this.replaceName(/\[4\]/g, h, r.getText(m ? 10651 : 10652));
l = this.replaceName(/\[5\]/g, u, l);
(o = this.createPItem(l, s)).showHit = !0;
o.showHitTarget = s.d[1];
e.push(o);
break;

case i.BYLH:
f = this.getPlayer(s.d[0]);
var L = s.d[1];
l = (l = this.replaceName(/\[5\]/g, f, r.getText(11378))).replace(/\[a\]/g, L);
(o = this.createPItem(l, s)).showHit = !0;
o.showHitTarget = s.d[0];
e.push(o);
break;

case i.XHLC:
h = this.getPlayer(s.d[0]), u = this.getPlayer(s.d[1]), L = s.d[2];
l = this.replaceName(/\[4\]/g, h, r.getText(L > 0 ? 10632 : 10633));
l = (l = this.replaceName(/\[5\]/g, u, l)).replace(/\[a\]/, L);
(o = this.createPItem(l, s)).showHit = !0;
o.showHitTarget = s.d[1];
e.push(o);
break;

case i.XHLCS:
h = this.getPlayer(s.d[0]), u = this.getPlayer(s.d[1]), L = s.d[2];
l = this.replaceName(/\[4\]/g, h, r.getText(L > 0 ? 10635 : 10636));
l = (l = this.replaceName(/\[5\]/g, u, l)).replace(/\[a\]/, L);
(o = this.createPItem(l, s)).showHit = !0;
o.showHitTarget = s.d[1];
e.push(o);
break;

case i.SHTY:
h = this.getPlayer(s.d[0]), u = this.getPlayer(s.d[1]);
var U = s.d[2], x = 10624;
1272 == s.d[3] && (x = 4393);
var F = x + U;
l = this.replaceName(/\[4\]/g, h, r.getText(F));
(o = {
description: l = this.replaceName(/\[5\]/g, u, l),
r: s.r
}).showHitTarget = s.d[1];
e.push(o);
break;

case i.SHJHB:
h = this.getPlayer(s.d[0]), u = this.getPlayer(s.d[1]);
var H = s.d[2], j = s.d[3];
F = 12200;
l = this.replaceName(/\[4\]/g, h, r.getText(F));
(o = {
description: l = (l = (l = this.replaceName(/\[5\]/g, u, l)).replace(/\[8\]/g, "[" + r.getText(n.getItem(H[0], "feat").Name) + j[0] + "]")).replace(/\[9\]/g, "[" + r.getText(n.getItem(H[1], "feat").Name) + j[1] + "]"),
r: s.r
}).showHit = !0;
o.showHitTarget = s.d[1];
e.push(o);
break;

case i.KLYH:
h = this.getPlayer(s.d[0]), u = this.getPlayer(s.d[1]), L = s.d[2];
l = this.replaceName(/\[4\]/g, h, r.getText(11388));
l = (l = this.replaceName(/\[5\]/g, u, l)).replace(/\[a\]/, L);
(o = this.createPItem(l, s)).showHit = !0;
o.showHitTarget = s.d[1];
e.push(o);
break;

case i.BUY_2_REVIVE:
h = this.getPlayer(s.d[0]);
l = this.replaceName(/\[5\]/g, h, r.getText(1626));
e.push(this.createPItem(l, s));
break;

case i.CONCEDE:
h = this.getPlayer(s.d[0]);
l = this.replaceName(/\[1\]/g, h, r.getText(4827));
e.push(this.createPItem(l, s));
break;

case i.RESOLVE:
h = this.getPlayer(s.d[0]), u = this.getPlayer(s.d[1]);
l = this.replaceName(/\[4\]/g, h, r.getText(6000200));
l = this.replaceName(/\[5\]/g, u, l);
e.push(this.createPItem(l, s));
break;

case i.TRANSFER:
h = this.getPlayer(s.d[0]), u = this.getPlayer(s.d[1]);
l = this.replaceName(/\[4\]/g, h, r.getText(6000626));
l = this.replaceName(/\[5\]/g, u, l);
e.push(this.createPItem(l, s));
break;

case i.CLEAN_STATE:
if (s.d[1]) {
h = this.getPlayer(s.d[0]);
l = this.replaceName(/\[5\]/g, h, r.getText(s.d[1]));
e.push(this.createPItem(l, s));
}
break;

default:
e.push(this.createPItem(null, s));
}
}
};
t.prototype.createPItem = function(t, e) {
return {
description: t,
statusInfo: e.status
};
};
t.prototype.replaceName = function(t, e, o) {
return o.replace(t, "[" + (e.name == a.RoleBaseInfo.userName ? r.getText("10562") : e.name) + "]");
};
return t;
}();
o.BattleDesHelper = s;
cc._RF.pop();
}, {
"../../../battlesystem/battleinfo/RecordTypes": "RecordTypes",
"../../../gameconfigs/CFMgr": "CFMgr",
"../../../gameconfigs/LangMgr": "LangMgr",
"../../../models/vos/RoleBaseInfo": "RoleBaseInfo"
} ],