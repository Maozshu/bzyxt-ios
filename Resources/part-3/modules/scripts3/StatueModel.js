StatueModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "b979cFgNitAPLuye0ObaktQ", "StatueModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.StatueModel = void 0;
var i = t("../../scripts/core/events/MessageCenter"), s = t("../../scripts/models/CopyFightModel"), n = t("../../scripts/net/Net"), r = t("../net3/HttpConst3"), a = t("../../scripts/gameconfigs/LangMgr"), c = t("../../scripts/mgrs/BundleMgr"), p = t("../../scripts/core/ui/mgrs/PopUpMgr"), l = t("../../scripts/mgrs/LayerMgr"), h = t("../../scripts/gameconfigs/CFMgr"), u = t("../../scripts/net/HttpConst"), d = t("../../scripts/mgrs/GSceneMgr"), g = t("../../scripts/gui/uicomponents/Alert"), m = t("../../scripts/utils/EvName"), f = function() {
function t() {
this.gearId = 16839;
this.showMap = {};
this.rightMap = new Map();
this.posMap = {};
this.movingMap = new Map();
}
t.prototype.init = function() {
i.MessageCenter.on(r.HttpConst3.STC_StatueChangeNotify, this.onExchange, this);
i.MessageCenter.on(u.HttpConst.STC_OPENGEAE_NOTIFY, this.onOpenGear, this);
i.MessageCenter.on(r.HttpConst3.STC_StatueChangeRes, this.onExchangeRes, this);
i.MessageCenter.on(m.EvName.SCENE_CHANGED, this.onSceneChEvt, this);
};
t.prototype.onExchangeRes = function(t, e) {
10508 == e.error && g.default.show(a.getText(6015911));
};
t.prototype.isShow = function() {
return s.CopyFightModel.killMasterNpc.indexOf(16774) > 0;
};
t.prototype.onOpenGear = function() {
var t = d.GSceneMgr.scene, e = "", o = s.CopyFightModel.getNpcStateMap();
for (var i in o) {
var n = h.getItem(i, "elite_npc");
if (n.appearcondition && "0" != n.appearcondition) {
var r = s.CopyFightModel.checkAppearCondition(parseInt(i));
o[i] <= 0 && r && "0" != n.appearText && (e = n.appearText);
t.elitSceneNpc && t.elitSceneNpc[i] && (t.elitSceneNpc[i].active = r);
}
}
s.CopyFightModel.updateNpcState();
"" != e && g.default.show1(a.getText(e));
};
t.prototype.setData = function(t) {
this.showMap = t;
this.rightMap.clear();
for (var e = h.getItem(1, "statuegear").npcid.split("|"), o = 0; o < e.length; o++) {
var i = e[o].split(",");
this.rightMap.set(parseInt(i[0]), parseInt(i[1]));
}
};
t.prototype.moveTo = function(t, e, o) {
var i = this, s = this.showMap[t], n = cc.v2(this.posMap[t][0], this.posMap[t][1]), r = cc.v2(this.posMap[o][0], this.posMap[o][1]), a = cc.v2((n.x + r.x) / 2, (n.y + r.y) / 2), c = n.x < r.x ? -1 : 1, p = n.y < r.y ? 1 : -1, l = this.movingMap.get(s);
l && l.stop();
e.setPosition(n);
l = cc.tween(e).bezierTo(1, cc.v2(a.x + 200 * c, a.y), cc.v2(a.x, a.y + 200 * p), cc.v2(r.x, r.y)).call(function() {
i.movingMap.delete(s);
e.getComponent("Statue").showAni();
}).start();
this.movingMap.set(s, l);
};
t.prototype.onExchange = function(t, e) {
var o = e.changeId1, i = e.changeId2;
this.movingMap.clear();
var n = this.showMap[o], r = this.showMap[i], c = d.GSceneMgr.scene.statues, p = c[n], l = c[r];
this.moveTo(o, p, i);
this.moveTo(i, l, o);
var u = this.showMap[o];
this.showMap[o] = this.showMap[i];
this.showMap[i] = u;
if (this.isAllActive()) {
var m = h.getItem(this.gearId, "gear");
m.tips > 0 && g.default.show1(a.getText(m.tips));
s.CopyFightModel.addTanMu(a.getText(6013583));
}
};
t.prototype.exchange = function(t, e) {
n.Net.sendMsg(r.HttpConst3.CTS_StatueChangeReq, {
changeId1: t,
changeId2: e
});
};
t.prototype.isNpcActive = function(t) {
var e = 0;
for (var o in this.showMap) if (this.showMap[o] == t) {
e = parseInt(o);
break;
}
return this.isActive(e);
};
t.prototype.isActive = function(t) {
return this.showMap[t] == this.rightMap.get(t);
};
t.prototype.isAllActive = function() {
for (var t in this.showMap) if (!this.isActive(parseInt(t))) return !1;
return !0;
};
t.prototype.click = function(t) {
if (this.movingMap.size > 0) g.default.show(a.getText(6015911)); else {
var e = [ [ 1, 2 ], [ 2, 3 ], [ 3, 4 ], [ 4, 5 ], [ 5, 6 ], [ 6, 1 ] ];
this.exchange(e[t][0], e[t][1]);
}
};
t.prototype.show = function(t) {
this.gearId = t;
c.default.prefabs.load("fuben/ControlStatueUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
p.PopUpMgr.addPopUp(o, l.LayerMgr.popUpLayer, p.Modal.Translucent, !0);
});
};
t.prototype.getNpcId = function(t) {
return o.StatueModel.showMap[t];
};
t.prototype.signPos = function(t, e, o) {
this.posMap[t] = [ e, o ];
};
t.prototype.onSceneChEvt = function() {
this.posMap = {};
this.movingMap.clear();
};
return t;
}();
o.StatueModel = new f();
cc._RF.pop();
}, {
"../../scripts/core/events/MessageCenter": void 0,
"../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../scripts/gameconfigs/CFMgr": void 0,
"../../scripts/gameconfigs/LangMgr": void 0,
"../../scripts/gui/uicomponents/Alert": void 0,
"../../scripts/mgrs/BundleMgr": void 0,
"../../scripts/mgrs/GSceneMgr": void 0,
"../../scripts/mgrs/LayerMgr": void 0,
"../../scripts/models/CopyFightModel": void 0,
"../../scripts/net/HttpConst": void 0,
"../../scripts/net/Net": void 0,
"../../scripts/utils/EvName": void 0,
"../net3/HttpConst3": "HttpConst3"
} ],