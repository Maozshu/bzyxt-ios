RogueSuit: [ function(t, e) {
"use strict";
cc._RF.push(e, "31164ppseVGoLGoDub9LyBx", "RogueSuit");
var o = t("./attributesystem/RawBonus"), i = t("./ConfigMgr"), n = function() {
function t(t, e) {
this.target = e;
this.id = t;
this.num = 0;
this.bonuses = {};
}
var e = t.prototype;
e.increase = function() {
var t = i.getItem(this.id, "rogue_suit").attribute.split("|");
if (t && t.length > 0) for (var e = 0; e < t.length; e++) {
var n = t[e].split(",");
if (n && n.length > 0) if (1 == n[0]) this.target.addRogueSkill(n[1], 1); else if (2 == n[0]) {
var r = new o(0, .01 * Number(n[2]));
if (this.target.id2AttributeDic[n[1]]) {
this.target.id2AttributeDic[n[1]].addRawBonus(r);
this.bonuses[this.num] = r;
++this.num;
}
} else if (3 == n[0]) this.target.initBuffs.push(n[1]); else if (6 == n[0]) this.target.initDeBuffs.push(n[1]); else if (20 == n[0] && this.target.id2AttributeDic[n[1]]) {
r = new o(Number(n[2]));
this.target.id2AttributeDic[n[1]].addRawBonus(r);
this.bonuses[this.num] = r;
++this.num;
}
}
};
e.decrease = function() {
var t = i.getItem(this.id, "rogue_suit").attribute.split("|");
if (t && t.length > 0) for (var e = 0; e < t.length; e++) {
var o = t[e].split(",");
if (o && o.length > 0) if (1 == o[0]) this.target.addRogueSkill(o[2], 0); else if (3 == o[0]) (n = this.target.initBuffs.indexOf(o[1])) >= 0 && this.target.initBuffs.splice(n, 1); else if (6 == o[0]) {
var n;
(n = this.target.initDeBuffs.indexOf(o[1])) >= 0 && this.target.initDeBuffs.splice(n, 1);
} else if ((2 == o[0] || 20 == o[0]) && this.target.id2AttributeDic[o[1]]) {
var r = this.bonuses[this.num];
this.target.id2AttributeDic[o[1]].removeRawBonus(r);
delete this.bonuses[this.num];
--this.num;
}
}
};
return t;
}();
e.exports = n;
cc._RF.pop();
}, {
"./ConfigMgr": "ConfigMgr",
"./attributesystem/RawBonus": "RawBonus"
} ],