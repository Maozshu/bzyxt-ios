Acupoint: [ function(t, e) {
"use strict";
cc._RF.push(e, "7f3e4iuOS1JRIe85/UyPcfq", "Acupoint");
var o = t("../attributesystem/AcupointBonus"), i = t("../ConfigMgr"), n = function() {
function t(t, e) {
this.id = t;
this.lv = e;
this.rawbonus = new o();
this.rawbonus.acpid = t;
}
var e = t.prototype;
e.apply = function(e) {
var o = i.getItem(this.id, "acupoint"), n = t.lib[o.effect[0]];
this.rawbonus.target = e;
if (0 != n) {
e.id2AttributeDic[n].addRawBonus(this.rawbonus);
var r = 0 == this.lv ? 0 : o.effect[this.lv];
o.ispercent ? this.rawbonus.baseMultiplier = .01 * r : this.rawbonus.baseValue = r;
}
};
e.dispose = function(e) {
var o = i.getItem(this.id, "acupoint"), n = t.lib[o.effect[0]];
0 != n && e.id2AttributeDic[n].removeRawBonus(this.rawbonus);
};
e.updateLv = function(t) {
this.lv = t;
var e = i.getItem(this.id, "acupoint");
this.rawbonus.baseValue = 0 == this.lv ? 0 : e.effect[this.lv];
};
return t;
}();
n.lib = {
1: 1,
2: 2,
3: 3,
4: 4,
5: 5,
6: 6,
7: 7,
8: 8,
9: 9,
10: 23,
11: 37,
12: 10,
13: 22,
14: 18,
15: 21,
16: 30,
17: 31,
18: 24,
19: 25,
20: 26,
21: 27,
22: 28,
23: 29,
24: 32,
25: 36,
26: 12,
27: 15,
28: 35,
29: 33,
30: 34,
31: 0
};
e.exports = n;
cc._RF.pop();
}, {
"../ConfigMgr": "ConfigMgr",
"../attributesystem/AcupointBonus": "AcupointBonus"
} ],