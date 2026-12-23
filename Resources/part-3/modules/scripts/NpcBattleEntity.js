NpcBattleEntity: [ function(t, e) {
"use strict";
cc._RF.push(e, "4dd98RdZyJJUII2x9O8iXn3", "NpcBattleEntity");
function o(t, e) {
for (var o = 0; o < e.length; o++) {
var i = e[o];
i.enumerable = i.enumerable || !1;
i.configurable = !0;
"value" in i && (i.writable = !0);
Object.defineProperty(t, i.key, i);
}
}
function i(t, e, i) {
e && o(t.prototype, e);
i && o(t, i);
Object.defineProperty(t, "prototype", {
writable: !1
});
return t;
}
function n(t, e) {
t.prototype = Object.create(e.prototype);
t.prototype.constructor = t;
r(t, e);
}
function r(t, e) {
return (r = Object.setPrototypeOf || function(t, e) {
t.__proto__ = e;
return t;
})(t, e);
}
var a = t("./BattleEntity"), s = t("./ConfigMgr"), l = function(t) {
n(e, t);
function e() {
var e;
(e = t.call(this) || this).face = 0;
e.type = 2;
e._npcID = 0;
e.auto = 1;
return e;
}
var o = e.prototype;
o.getTotalLook = function() {
return this.face;
};
o.appearanceScore = function() {
return s.getConst("58");
};
o.confirmDmgObj = function(e) {
this.hp.remaining = e.hp;
var o = !1;
if (this.battleSystem.hpPercentage && this.battleSystem.hpPercentage[this.npcID] && this.hp.remaining <= this.battleSystem.hpPercentage[this.npcID]) {
this.hp.remaining <= 0 && (this.hp.remaining = 1);
o = !0;
console.log("转场条件：" + this.battleSystem.hpPercentage[this.npcID] + " Hp: " + this.hp.remaining + " maxHp: " + this.hp.finalValue);
this.battleSystem.transitionID = parseInt(this.npcID);
}
o || t.prototype.confirmDmgObj.call(this, e);
};
i(e, [ {
key: "npcID",
get: function() {
return this._npcID;
},
set: function(t) {
this._npcID = t;
}
}, {
key: "numStuffed",
get: function() {
var t = 0, e = s.getItem(this.npcID, "npc");
if (e) {
var o = e.scale;
2 == o.length && (t = (o[0] + o[1] - 200) / 2);
}
return t;
}
} ]);
return e;
}(a);
e.exports = l;
cc._RF.pop();
}, {
"./BattleEntity": "BattleEntity",
"./ConfigMgr": "ConfigMgr"
} ],