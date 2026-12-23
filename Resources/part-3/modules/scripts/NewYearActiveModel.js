NewYearActiveModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "3089dXSPpJHnbWvh/i3dbmR", "NewYearActiveModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.NewYearActiveModel = void 0;
var i = t("../gameconfigs/CFMgr"), n = t("../gameconfigs/LangMgr"), r = t("../core/events/MessageCenter"), a = t("../utils/EvName"), s = t("./vos/RoleBaseInfo"), l = t("./SnowManModel"), c = function() {
function t() {
this.layerNode = null;
this.actionPlayState = !1;
this.fakePlayerAy = null;
this.awardNum = 0;
this.showingPage = !1;
this.beastId = 0;
this.layerNode = null;
this.actionPlayState = !1;
this.fakePlayerAy = [];
this.awardNum = 0;
this.showingPage = !1;
}
t.prototype.init = function() {};
t.prototype.generateFakeData = function() {
var t = {};
t.age = this.getRandomNum([ [ 13, 60 ] ]);
t.coat = this.getRandomNum([ [ 2719, 2729 ], [ 2742, 2744 ] ]);
t.sex = this.getRandomNum([ [ 0, 1 ] ]);
var e = this.getRandomNum([ [ 1016, 1018 ], [ 1307, 1311 ], [ 1407, 1411 ], [ 1508, 1512 ] ]);
t.equip = e;
t.weapnDisplayID = t.equip;
t.face = this.getRandomNum([ [ -1, 4 ] ]);
t.fashi = this.getRandomNum([ [ 2623, 2649 ] ]);
t.head = 0;
t.isShowName = !0;
t.school = this.getRandomNum([ [ 0, 6 ] ]);
t.sexState = t.sex;
t.titleId = 0;
t.userName = this.getRandomName(t.sex);
t.roleSkillLevel = this.getRandomNum([ [ 1, 600 ] ]);
return t;
};
t.prototype.pushFakePlayerData = function(t) {
var e = this.fakePlayerAy.length, o = {
roleID: s.RoleBaseInfo.roleID + "fake" + e.toString(),
roleName: t.userName,
roleSchool: t.school,
roleSkillLevel: t.roleSkillLevel,
roleAge: t.age,
TotalGameTime: s.RoleBaseInfo.totalGameTime,
YoungTimes: 0,
roleSex: t.sex,
baseGengu: 0,
numDeaths: 0,
appearBase: 10,
NumStuffed: 0,
roleHead: 0
};
this.fakePlayerAy.push(o);
};
t.prototype.getRandomNum = function(t) {
var e = Math.floor(Math.random() * t.length);
return Math.floor(Math.random() * (t[e][1] - t[e][0] + 1) + t[e][0]);
};
t.prototype.getRandomName = function(t) {
var e = i.getTable("RandomName"), o = [], r = [], a = [];
for (var s in e) {
var l = e[s];
o.push(l.surname);
r.push(l.man);
a.push(l.woman);
}
var c = Math.floor(Math.random() * o.length), p = 0;
p = 0 == t ? r[Math.floor(Math.random() * r.length)] : a[Math.floor(Math.random() * a.length)];
return n.getText(o[c]) + n.getText(p);
};
t.prototype.getRandomPos = function() {
for (var t = [ [ 1120, 866 ], [ 436, 880 ], [ 1004, 616 ], [ 354, 694 ], [ 920, 892 ], [ 560, 830 ], [ 1040, 906 ], [ 462, 594 ], [ 424, 768 ], [ 1156, 750 ] ], e = [], o = 0; o < 5; o++) {
var i = Math.floor(Math.random() * t.length);
e.push(t[i]);
t.splice(i, 1);
}
return e;
};
t.prototype.setMoveLine = function(t, e, o, i, n) {
var r = n * Math.PI / 180, a = e.x + (o.x - e.x) / 4, s = cc.v2(a, i + e.y + Math.cos(r) * a), l = e.x + (o.x - e.x) / 2, c = [ s, cc.v2(l, i + e.y + Math.cos(r) * l), o ];
return cc.bezierTo(t, c).easing(cc.easeInOut(2)).clone();
};
t.prototype.getArmatureAngle = function(t, e) {
var o = e.x - t.x, i = e.y - t.y;
return 180 - Math.atan2(i, o) / Math.PI * 180;
};
t.prototype.doFakeUseSnowBall = function() {
for (var t = [], e = [ 0, 1, 2, 3, 4 ], o = [ 1, 2, 3, 4 ], i = 0; i < 3; i++) {
var n = Math.floor(Math.random() * e.length), s = Math.floor(Math.random() * o.length);
t[i] = [ e[n], o[s] ];
e.splice(n, 1);
}
r.MessageCenter.dispatch(a.EvName.FAKE_USE_SNOW_BALL, t);
};
t.prototype.judgeMapId = function(t) {
return 40036 != t;
};
t.prototype.destroy = function() {
this.actionPlayState = !1;
l.SnowManModel.destroy();
this.fakePlayerAy = [];
};
return t;
}();
o.NewYearActiveModel = new c();
cc._RF.pop();
}, {
"../core/events/MessageCenter": "MessageCenter",
"../gameconfigs/CFMgr": "CFMgr",
"../gameconfigs/LangMgr": "LangMgr",
"../utils/EvName": "EvName",
"./SnowManModel": "SnowManModel",
"./vos/RoleBaseInfo": "RoleBaseInfo"
} ],