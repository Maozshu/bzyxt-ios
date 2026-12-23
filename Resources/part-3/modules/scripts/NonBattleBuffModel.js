NonBattleBuffModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "2f99bbsiiVFYYGwy2jPjEOA", "NonBattleBuffModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.NonBattleBuffModel = void 0;
var i = t("../gameconfigs/CFMgr"), n = t("../utils/CryptoMgr"), r = t("./JinmaiModel"), a = t("./SkillTable"), s = t("./timebasedbuffs/TimeBasedBuffFactory"), l = t("./vos/RoleBaseInfo"), c = function() {
function t() {
this._tbbByID = {};
this.nonSkillTrainSpBonus = 0;
this._bonusMap = {};
this._tbbByID = {};
this._bonusMap = {};
this.nonSkillTrainSpBonus = 0;
}
t.prototype.addBonus = function(t, e) {
if (!this._bonusMap.hasOwnProperty(t)) {
var o = !0;
if (1064 == t || 2106 == t) {
var i = 1064 == t ? 2106 : 1064;
if (this._bonusMap[i]) if (this._bonusMap[i].num - e >= 0) o = !1; else {
this.nonSkillTrainSpBonus -= this._bonusMap[i].num;
this._bonusMap[i].turnOn = !1;
}
}
this._bonusMap[t] = {
num: e,
turnOn: o
};
this.nonSkillTrainSpBonus += o ? e : 0;
}
};
t.prototype.removeBonus = function(t) {
if (this._bonusMap.hasOwnProperty(t)) {
var e = this._bonusMap[t].num, o = this._bonusMap[t].turnOn;
o && (this.nonSkillTrainSpBonus -= e);
if (1064 == t || 2106 == t) {
var i = 1064 == t ? 2106 : 1064;
if (this._bonusMap.hasOwnProperty(i) && o) {
this._bonusMap[i].turnOn = !0;
this.nonSkillTrainSpBonus += this._bonusMap[i].num;
}
}
delete this._bonusMap[t];
}
};
t.prototype.getBonus = function(t) {
var e = 0;
this._bonusMap.hasOwnProperty(t) && this._bonusMap[t].turnOn && (e = this._bonusMap[t].num);
return e;
};
Object.defineProperty(t.prototype, "tbbByID", {
get: function() {
return this._tbbByID;
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(t.prototype, "speedBonus", {
get: function() {
var t = a.SkillTable.getSkillLevel(1113), e = 0;
if (t > 0) {
var o = i.getItem(1062, "buff"), n = i.getLvDataAdj(t);
e = 1 == o.SkillLevel ? n[1062] : o.DataN[0];
}
var s = r.JinmaiModel.getAcptLv(4005), l = 0;
s > 0 && (l = i.getItem(4005, "acupoint").effect[s]);
return e + l + this.nonSkillTrainSpBonus;
},
enumerable: !1,
configurable: !0
});
t.prototype.addStatus = function(t) {
if (this._tbbByID.hasOwnProperty(t.id)) this._tbbByID[t.id].duration += t.duration; else {
t.apply();
this._tbbByID[t.id] = t;
}
};
t.prototype.removeStatus = function(t) {
t.dispose();
delete this._tbbByID[t.id];
};
t.prototype.hasStatus = function(t) {
return this._tbbByID.hasOwnProperty(t) && this._tbbByID[t];
};
t.prototype.getStatus = function(t) {
return this._tbbByID.hasOwnProperty(t) ? this._tbbByID[t] : null;
};
t.prototype.update = function(t) {
for (var e in this._tbbByID) {
var o = this._tbbByID[e];
if (o.startTimestamp > 0) {
o.update(t);
o.markedForDeletion && this.removeStatus(o);
}
}
};
t.prototype.save = function() {
var t = {};
for (var e in this._tbbByID) {
var o = {};
o.id = this._tbbByID[e].id;
o.startTimestamp = this._tbbByID[e].startTimestamp;
o.duration = this._tbbByID[e].duration;
t[e] = o;
}
var r = JSON.stringify(t), a = n.encrypt(r, i.getKey(4, 7, 5, 2), "33daee8409834c00", 1);
cc.sys.localStorage.setItem(l.RoleBaseInfo.userAccount + "_nbbm", a.toString());
};
t.prototype.read = function() {
for (var t in this._tbbByID) this.removeStatus(this._tbbByID[t]);
var e = cc.sys.localStorage.getItem(l.RoleBaseInfo.userAccount + "_nbbm");
if (e && "" != e) {
var o = n.decrypt(e, i.getKey(4, 7, 5, 2), "33daee8409834c00", 1);
if ("" != o) {
var r = JSON.parse(o);
for (var t in r) {
var a = s.default.getTimeBasedBuff(r[t].id);
a.startTimestamp = r[t].startTimestamp;
a.duration = r[t].duration;
this.addStatus(a);
}
}
}
};
t.prototype.setBufferStartTime = function(t, e) {
if (!(Date.now() > t + 864e5 * e)) {
var o = s.default.getTimeBasedBuff(1043);
o.startTimestamp = t;
o.duration = 864e5 * e;
if (this._tbbByID.hasOwnProperty(o.id)) this._tbbByID[o.id].duration = o.duration; else {
o.apply();
this._tbbByID[o.id] = o;
}
}
};
t.prototype.setBufferTotalTime = function(t) {
if (!(t <= 0)) {
var e = s.default.getTimeBasedBuff(1043);
e.startTimestamp = 0;
e.duration = 1e3 * t;
if (this._tbbByID.hasOwnProperty(e.id)) {
this._tbbByID[e.id].duration = e.duration;
this._tbbByID[e.id].startTimestamp = e.startTimestamp;
} else {
e.apply();
this._tbbByID[e.id] = e;
}
}
};
t.prototype.setBufferCostStartTime = function(t, e) {
if (!(t <= 0)) {
var o = s.default.getTimeBasedBuff(1043);
o.startTimestamp = e;
o.duration = 1e3 * t;
if (this._tbbByID.hasOwnProperty(o.id)) {
this._tbbByID[o.id].duration = o.duration;
this._tbbByID[o.id].startTimestamp = o.startTimestamp;
} else {
o.apply();
this._tbbByID[o.id] = o;
}
}
};
t.prototype.setNewBufferBeginTime = function(t, e) {
this.nonSkillTrainSpBonus = 0;
delete this._tbbByID[1043];
this.setBufferStartTime(t, e);
};
t.prototype.destroy = function() {
this._bonusMap = {};
this._tbbByID = {};
this.nonSkillTrainSpBonus = 0;
cc.sys.localStorage.removeItem(l.RoleBaseInfo.userAccount + "_nbbm");
};
return t;
}();
o.NonBattleBuffModel = new c();
cc._RF.pop();
}, {
"../gameconfigs/CFMgr": "CFMgr",
"../utils/CryptoMgr": "CryptoMgr",
"./JinmaiModel": "JinmaiModel",
"./SkillTable": "SkillTable",
"./timebasedbuffs/TimeBasedBuffFactory": "TimeBasedBuffFactory",
"./vos/RoleBaseInfo": "RoleBaseInfo"
} ],