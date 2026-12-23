Suit: [ function(t, e) {
"use strict";
cc._RF.push(e, "6576aLDDpJEX4RT1Wvz20CG", "Suit");
var o = t("./attributesystem/RawBonus"), i = t("./ConfigMgr"), n = function() {
function t(t, e) {
this.target = e;
this.id = t;
this.num = 0;
this.bonuses = {};
this.bonusesNum = {};
}
var e = t.prototype;
e.increase = function() {
++this.num;
var t = i.getItem(this.id, "suit")["attribute" + this.num];
if (t && t.length > 0) if (0 == t[0]) {
this.target.attachPassiveSkill(t[1]);
this.bonusesNum[this.num] = 1;
} else {
var e = new o(t[1]);
this.target.id2AttributeDic[t[0]].addRawBonus(e);
this.bonuses[this.num] = e;
this.bonusesNum[this.num] = 1;
}
};
e.newIncrease = function() {
++this.num;
var t = i.getItem(this.id, "suit");
this.specialIncrease(t.type);
};
e.specialIncrease = function(t) {
var e = i.suitTypeObj[t];
e.sort(function(t, e) {
return e.level - t.level;
});
for (var o = [], n = 0, r = 0; r < e.length; r++) {
var a = this.target.getSuitNum(e[r].id);
if (a > 0) {
var s = {
id: e[r].id,
num: a
};
o.push(s);
n += a;
}
}
for (var l = 0; l < o.length; l++) this.cleanSuitEffect(o[l].id, n);
this.addNewSuitEffect(o);
};
e.cleanSuitEffect = function(t, e) {
for (var o = 0; o < e; o++) this.subEffNum(t, o + 1);
};
e.addNewSuitEffect = function(t) {
for (var e = 0, o = 0; o < t.length; o++) {
o > 0 && (e += t[o - 1].num);
for (var i = e; i < t[o].num + e; i++) this.addEffNum(t[o].id, i + 1);
}
};
e.addEffNum = function(t, e) {
var n = i.getItem(t, "suit")["attribute" + e];
if (n && n.length > 0) if (0 == n[0]) {
this.target.attachPassiveSkill(n[1]);
this.bonusesNum[e] = 1;
} else {
var r = new o(n[1]);
this.target.id2AttributeDic[n[0]].addRawBonus(r);
if (this.target.suits.hasOwnProperty(t)) {
this.target.suits[t].bonuses[e] = r;
this.bonusesNum[e] = 1;
}
}
};
e.subEffNum = function(t, e) {
var o = i.getItem(t, "suit")["attribute" + e];
if (o && o.length > 0) if (0 == o[0]) {
this.target.detachPassiveSkill(o[1]);
delete this.bonusesNum[e];
} else {
var n = this.target.suits[t];
if (n.bonuses.hasOwnProperty(e)) {
var r = n.bonuses[e];
this.target.id2AttributeDic[o[0]].removeRawBonus(r);
delete this.bonusesNum[e];
delete r[e];
}
}
};
e.newDecrease = function() {
var t = i.getItem(this.id, "suit");
this.subSuitFunc(t.type);
--this.num;
};
e.subSuitFunc = function(t) {
var e = i.suitTypeObj[t];
e.sort(function(t, e) {
return e.level - t.level;
});
for (var o = [], n = 0, r = [], a = 0; a < e.length; a++) {
var s = e[a].id, l = this.target.getSuitNum(s);
if (l > 0) {
var c = {
id: s,
num: l
};
o.push(c);
n += l;
s != this.id ? r.push(c) : s == this.id && this.num - 1 > 0 && r.push({
id: s,
num: l - 1
});
}
}
for (var p = 0; p < o.length; p++) this.cleanSuitEffect(o[p].id, n);
this.addNewSuitEffect(r);
};
e.decrease = function() {
var t = i.getItem(this.id, "suit")["attribute" + this.num];
if (t && t.length > 0) if (0 == t[0]) {
this.target.detachPassiveSkill(t[1]);
delete this.bonusesNum[this.num];
} else {
var e = this.bonuses[this.num];
this.target.id2AttributeDic[t[0]].removeRawBonus(e);
delete this.bonusesNum[this.num];
delete this.bonuses[this.num];
}
--this.num;
};
return t;
}();
e.exports = n;
cc._RF.pop();
}, {
"./ConfigMgr": "ConfigMgr",
"./attributesystem/RawBonus": "RawBonus"
} ],