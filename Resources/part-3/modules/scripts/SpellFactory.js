SpellFactory: [ function(t, e) {
"use strict";
cc._RF.push(e, "d0912GnBXhMy6xaOsFHoxyg", "SpellFactory");
var o = t("../../ConfigMgr"), i = t("./Spell"), n = t("./SkillTypeDmgSpell"), r = t("./SkillAttrBonusSpell"), a = t("./HitEfSpell"), s = t("./CastEfSpell"), l = t("./ReplaceUltSkillSpell"), c = t("./RestoreHPSpell"), p = t("./DecSpell13"), h = t("./DecSpell14"), u = t("./DecSpell15"), f = t("./Spell17"), d = t("./Change25SESpell"), g = t("./ChangeToMpAtkSpell"), m = t("./Spell21"), y = t("./Spell23"), v = t("./Spell25"), _ = t("./AddDmgExtraSpell"), S = t("./Spell27"), M = t("./EvilBonusSpell"), I = t("./Spell30"), E = t("./Spell31"), T = t("./Spell32"), b = t("./Spell33"), C = t("./Spell36"), A = t("./Spell39"), k = t("./Spell41"), N = t("./Spell42"), R = t("./Spell38"), D = t("./DecSpell34"), P = t("./DecSpell40"), O = t("./DecSpell35"), B = t("./Spell43"), w = t("./DecSpell24"), L = t("./Spell44"), U = t("./Spell46"), x = t("./Spell47"), F = t("./Spell10"), H = t("./Spell48"), j = t("./Spell49"), G = t("./DecSpell5"), q = t("./DecSpell37"), V = t("./Spell2"), W = t("./Spell28"), K = t("./Spell20"), Y = t("./DecSpell50"), Q = t("./Spell51"), J = t("./Spell52"), z = t("./Spell53"), X = t("./Spell54"), Z = t("./Spell55"), $ = t("./Spell56"), tt = t("./Spell57"), et = t("./Spell58"), ot = t("./Spell59"), it = t("./Spell60"), nt = t("./Spell61"), rt = t("./Spell62"), at = t("./Spell64"), st = t("./Spell65"), lt = t("./Spell66"), ct = t("./Spell67"), pt = t("./Spell68"), ht = t("./Spell69"), ut = t("./Spell70"), ft = t("./Spell71"), dt = t("./Spell72"), gt = t("./Spell73"), mt = t("./Spell75"), yt = t("./Spell76"), vt = t("./Spell77"), _t = t("./Spell78"), St = t("./Spell79"), Mt = t("./Spell80"), It = t("./Spell81"), Et = t("./Spell82"), Tt = t("./Spell83"), bt = t("./Spell84"), Ct = t("./Spell85"), At = t("./Spell86"), kt = t("./Spell87"), Nt = t("./Spell88"), Rt = t("./Spell89"), Dt = t("./Spell90"), Pt = t("./Spell91"), Ot = t("./Spell92"), Bt = t("./Spell93"), wt = t("./Spell94"), Lt = t("./Spell95"), Ut = t("./Spell96"), xt = t("./Spell97"), Ft = t("./Spell98"), Ht = function() {
function t() {}
t.createSpell = function(t, e) {
var Ht, jt = o.getItem(t, "skill_Trick");
switch (jt.type) {
case 1:
Ht = new n();
break;

case 2:
Ht = new V();
break;

case 3:
Ht = new r();
break;

case 4:
Ht = new a();
break;

case 5:
Ht = new G();
break;

case 7:
Ht = new s();
break;

case 9:
Ht = new l();
break;

case 10:
Ht = new F();
break;

case 12:
Ht = new c();
break;

case 13:
Ht = new p();
break;

case 14:
Ht = new h();
break;

case 15:
Ht = new u();
break;

case 17:
Ht = new f();
break;

case 18:
Ht = new d();
break;

case 19:
Ht = new g();
break;

case 20:
Ht = new K();
break;

case 21:
Ht = new m();
break;

case 23:
Ht = new y();
break;

case 24:
Ht = new w();
break;

case 25:
Ht = new v();
break;

case 26:
Ht = new _();
break;

case 27:
Ht = new S();
break;

case 28:
Ht = new W();
break;

case 29:
Ht = new M();
break;

case 30:
Ht = new I();
break;

case 31:
Ht = new E();
break;

case 32:
Ht = new T();
break;

case 33:
Ht = new b();
break;

case 34:
Ht = new D();
break;

case 35:
Ht = new O();
break;

case 36:
Ht = new C();
break;

case 37:
Ht = new q();
break;

case 38:
Ht = new R();
break;

case 39:
Ht = new A();
break;

case 40:
Ht = new P();
break;

case 41:
Ht = new k();
break;

case 42:
Ht = new N();
break;

case 43:
Ht = new B();
break;

case 44:
Ht = new L();
break;

case 46:
Ht = new U();
break;

case 47:
Ht = new x();
break;

case 48:
Ht = new H();
break;

case 49:
Ht = new j();
break;

case 50:
Ht = new Y();
break;

case 51:
Ht = new Q();
break;

case 52:
Ht = new J();
break;

case 53:
Ht = new z();
break;

case 54:
Ht = new X();
break;

case 55:
Ht = new Z();
break;

case 56:
Ht = new $();
break;

case 57:
Ht = new tt();
break;

case 58:
Ht = new et();
break;

case 59:
Ht = new ot();
break;

case 60:
Ht = new it();
break;

case 61:
Ht = new nt();
break;

case 62:
Ht = new rt();
break;

case 64:
Ht = new at();
break;

case 65:
Ht = new st();
break;

case 66:
Ht = new lt();
break;

case 67:
Ht = new ct();
break;

case 68:
Ht = new pt();
break;

case 69:
Ht = new ht();
break;

case 70:
Ht = new ut();
break;

case 71:
Ht = new ft();
break;

case 72:
Ht = new dt();
break;

case 73:
Ht = new gt();
break;

case 75:
Ht = new mt();
break;

case 76:
Ht = new yt();
break;

case 77:
Ht = new vt();
break;

case 78:
Ht = new _t();
break;

case 79:
Ht = new St();
break;

case 80:
Ht = new Mt();
break;

case 81:
Ht = new It();
break;

case 82:
Ht = new Et();
break;

case 83:
Ht = new Tt();
break;

case 84:
Ht = new bt();
break;

case 85:
Ht = new Ct();
break;

case 86:
Ht = new At();
break;

case 87:
Ht = new kt();
break;

case 88:
Ht = new Nt();
break;

case 89:
Ht = new Rt();
break;

case 90:
Ht = new Dt();
break;

case 91:
Ht = new Pt();
break;

case 92:
Ht = new Ot();
break;

case 93:
Ht = new Bt();
break;

case 94:
Ht = new wt();
break;

case 95:
Ht = new Lt();
break;

case 96:
Ht = new Ut();
break;

case 97:
Ht = new xt();
break;

case 98:
Ht = new Ft();
break;

default:
Ht = new i();
}
Ht.id = t;
Ht.func = e;
Ht.type = jt.type;
return Ht;
};
return t;
}();
e.exports = Ht;
cc._RF.pop();
}, {
"../../ConfigMgr": "ConfigMgr",
"./AddDmgExtraSpell": "AddDmgExtraSpell",
"./CastEfSpell": "CastEfSpell",
"./Change25SESpell": "Change25SESpell",
"./ChangeToMpAtkSpell": "ChangeToMpAtkSpell",
"./DecSpell13": "DecSpell13",
"./DecSpell14": "DecSpell14",
"./DecSpell15": "DecSpell15",
"./DecSpell24": "DecSpell24",
"./DecSpell34": "DecSpell34",
"./DecSpell35": "DecSpell35",
"./DecSpell37": "DecSpell37",
"./DecSpell40": "DecSpell40",
"./DecSpell5": "DecSpell5",
"./DecSpell50": "DecSpell50",
"./EvilBonusSpell": "EvilBonusSpell",
"./HitEfSpell": "HitEfSpell",
"./ReplaceUltSkillSpell": "ReplaceUltSkillSpell",
"./RestoreHPSpell": "RestoreHPSpell",
"./SkillAttrBonusSpell": "SkillAttrBonusSpell",
"./SkillTypeDmgSpell": "SkillTypeDmgSpell",
"./Spell": "Spell",
"./Spell10": "Spell10",
"./Spell17": "Spell17",
"./Spell2": "Spell2",
"./Spell20": "Spell20",
"./Spell21": "Spell21",
"./Spell23": "Spell23",
"./Spell25": "Spell25",
"./Spell27": "Spell27",
"./Spell28": "Spell28",
"./Spell30": "Spell30",
"./Spell31": "Spell31",
"./Spell32": "Spell32",
"./Spell33": "Spell33",
"./Spell36": "Spell36",
"./Spell38": "Spell38",
"./Spell39": "Spell39",
"./Spell41": "Spell41",
"./Spell42": "Spell42",
"./Spell43": "Spell43",
"./Spell44": "Spell44",
"./Spell46": "Spell46",
"./Spell47": "Spell47",
"./Spell48": "Spell48",
"./Spell49": "Spell49",
"./Spell51": "Spell51",
"./Spell52": "Spell52",
"./Spell53": "Spell53",
"./Spell54": "Spell54",
"./Spell55": "Spell55",
"./Spell56": "Spell56",
"./Spell57": "Spell57",
"./Spell58": "Spell58",
"./Spell59": "Spell59",
"./Spell60": "Spell60",
"./Spell61": "Spell61",
"./Spell62": "Spell62",
"./Spell64": "Spell64",
"./Spell65": "Spell65",
"./Spell66": "Spell66",
"./Spell67": "Spell67",
"./Spell68": "Spell68",
"./Spell69": "Spell69",
"./Spell70": "Spell70",
"./Spell71": "Spell71",
"./Spell72": "Spell72",
"./Spell73": "Spell73",
"./Spell75": "Spell75",
"./Spell76": "Spell76",
"./Spell77": "Spell77",
"./Spell78": "Spell78",
"./Spell79": "Spell79",
"./Spell80": "Spell80",
"./Spell81": "Spell81",
"./Spell82": "Spell82",
"./Spell83": "Spell83",
"./Spell84": "Spell84",
"./Spell85": "Spell85",
"./Spell86": "Spell86",
"./Spell87": "Spell87",
"./Spell88": "Spell88",
"./Spell89": "Spell89",
"./Spell90": "Spell90",
"./Spell91": "Spell91",
"./Spell92": "Spell92",
"./Spell93": "Spell93",
"./Spell94": "Spell94",
"./Spell95": "Spell95",
"./Spell96": "Spell96",
"./Spell97": "Spell97",
"./Spell98": "Spell98"
} ],