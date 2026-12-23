PlantSystemMgr: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "18eddtgeXBMIZzvOvKnXSsh", "PlantSystemMgr");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.PlantSystemMgr = void 0;
var i = t("../gameconfigs/CFMgr"), n = t("../gameconfigs/LangMgr"), r = t("../gui/uicomponents/Alert"), a = t("../models/HomePlantModel"), s = t("../models/vos/RoleBaseInfo"), l = t("./TimeMgr"), c = function() {
function t() {}
t.prototype.getCurStateNeedTime = function(t, e, o) {
for (var n = i.getItem(t, "home_plant_crop"), r = {
0: 0,
1: n.seedtime,
2: n.seedling,
3: n.grow,
4: n.mature,
5: n.ten,
6: n.fifty,
7: n.hundred
}[e], s = n.speed, l = a.HomePlantModel.curHomeScene, c = -1, p = 0; p < s.length; p++) if (l == s[p]) {
c = p;
break;
}
c >= 0 && (r *= 1 - n.effect);
o.hasOwnProperty("eid") && o.eid > 0 && (r += i.getItem(o.eid, "home_plant_cropevent").addtime);
return r;
};
t.prototype.getCropShowTime = function(t, e, o) {
var n = e, r = .001 * l.TimeMgr.getSTimestamp(), a = 0, s = 0;
o.hasOwnProperty("m") && o.m.hasOwnProperty("c") && (s = o.m.c);
var c = i.getItem(2, "home_plant_details").num;
s > 0 && (a = s * c);
var p = r - n + a;
p <= 0 && (p = 0);
return p;
};
t.prototype.getCropPestState = function(t) {
var e = 1;
if (t.hasOwnProperty("eid") && 4 == t.eid) {
var o = i.getItem(t.eid, "home_plant_cropevent"), n = .001 * l.TimeMgr.getSTimestamp(), r = o.develop[0], a = o.develop[0] + o.develop[1], s = o.develop[0] + o.develop[1] + o.develop[2], c = n - t.et;
c <= r ? e = 1 : c <= a ? e = 2 : c <= s && (e = 3);
}
return e;
};
t.prototype.getSceneObjectPosition = function(t, e) {
var o = {
1147: cc.v2(299, 689),
1118: cc.v2(758, 670),
1119: cc.v2(0, 587),
1120: cc.v2(128, 497)
}, i = {
1147: cc.v2(740, 777),
1118: cc.v2(365, 680),
1119: cc.v2(650, 731),
1120: cc.v2(1119, 839)
}, n = {
1147: cc.v2(1295, 539),
1118: cc.v2(1275, 650),
1119: cc.v2(1300, 440),
1120: cc.v2(1280, 290)
}, r = {
1147: cc.v2(789, 70),
1118: cc.v2(173, 400),
1119: cc.v2(938, 720),
1120: cc.v2(900, 560)
}, a = {
1147: cc.v2(90, 160),
1118: cc.v2(333, 70),
1119: cc.v2(0, 350),
1120: cc.v2(0, 480)
}, s = cc.v2(0, 0);
"dog" == e ? s = o[t] : "door" == e ? s = i[t] : "water" == e ? s = n[t] : "sale" == e ? s = r[t] : "friend" == e && (s = a[t]);
return s;
};
t.prototype.getDogMovePox = function(t, e) {
var o = {
1147: cc.v2(475, 689),
1118: cc.v2(451, 650),
1119: cc.v2(445, 620),
1120: cc.v2(380, 510)
}, i = {
1147: cc.v2(245, 36),
1118: cc.v2(224, 5),
1119: cc.v2(235, 0),
1120: cc.v2(180, 80)
}, n = {
1147: cc.v2(495, 21),
1118: cc.v2(432, 32),
1119: cc.v2(465, 0),
1120: cc.v2(410, 80)
}, r = cc.v2(0, 0);
"A" == e ? r = o[t] : "B" == e ? r = i[t] : "C" == e && (r = n[t]);
return r;
};
t.prototype.getLandStartPox = function(t, e) {
var o = {
1147: cc.v2(582, 498),
1118: cc.v2(698, 431),
1119: cc.v2(521, 386),
1120: cc.v2(537, 367)
}, i = {
1147: cc.v2(499, 514),
1118: cc.v2(573, 468),
1119: cc.v2(473, 424),
1120: cc.v2(445, 368)
}, n = {
1147: cc.v2(299, 514),
1118: cc.v2(455, 468),
1119: cc.v2(298, 425),
1120: cc.v2(295, 368)
};
cc.v2(0, 0);
return 4 == e ? o[t] : 9 == e ? i[t] : n[t];
};
t.prototype.getCropGrowingTime = function(t, e) {
for (var o = i.getItem(e, "home_plant_crop"), n = a.HomePlantModel.curHomeScene, r = -1, s = 1, l = o.speed, c = 0; c < l.length; c++) if (n == l[c]) {
r = c;
break;
}
r >= 0 && (s = 1 - o.effect);
var p = i.getItem(e, "home_plant_crop"), h = 0;
2 == t ? h = p.seedtime * s : 3 == t ? h = parseInt(p.seedtime + p.seedling) * s : 4 == t ? h = parseInt(p.seedtime + p.seedling + p.grow) * s : 5 == t ? h = parseInt(p.seedtime + p.seedling + p.grow + p.mature) * s : 6 == t ? h = parseInt(p.seedtime + p.seedling + p.grow + p.mature + p.ten) * s : 7 == t && (h = parseInt(p.seedtime + p.seedling + p.grow + p.mature + p.ten + p.fifty) * s);
return 0 + h;
};
t.prototype.setButtonTipStateValue = function() {
if (!cc.sys.localStorage.getItem(s.RoleBaseInfo.roleID + "homeCrop")) {
r.default.show(n.getText(3318));
cc.sys.localStorage.setItem(s.RoleBaseInfo.roleID + "homeCrop", "1");
}
};
t.prototype.productHomeEvent = function(t, e) {
var o = i.getItem(t, "home_plant_adventure"), a = n.getText(3161), s = n.getText(o.describe), l = i.getItem(e.itemId, "item"), c = s + "\n" + n.getText(750) + "  " + n.getText(l.Name) + " x" + e.num;
r.default.show(c, [ {
flag: 0,
name: n.getText("11505")
} ], null, a, !1);
};
return t;
}();
o.PlantSystemMgr = new c();
cc._RF.pop();
}, {
"../gameconfigs/CFMgr": "CFMgr",
"../gameconfigs/LangMgr": "LangMgr",
"../gui/uicomponents/Alert": "Alert",
"../models/HomePlantModel": "HomePlantModel",
"../models/vos/RoleBaseInfo": "RoleBaseInfo",
"./TimeMgr": "TimeMgr"
} ],