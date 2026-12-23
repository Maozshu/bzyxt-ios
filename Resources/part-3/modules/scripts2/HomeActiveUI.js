HomeActiveUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "fbc45h/jotP8rJ0IzyGVbNi", "HomeActiveUI");
var i, s = this && this.__extends || (i = function(t, e) {
return (i = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(t, e) {
t.__proto__ = e;
} || function(t, e) {
for (var o in e) Object.prototype.hasOwnProperty.call(e, o) && (t[o] = e[o]);
})(t, e);
}, function(t, e) {
i(t, e);
function o() {
this.constructor = t;
}
t.prototype = null === e ? Object.create(e) : (o.prototype = e.prototype, new o());
}), n = this && this.__decorate || function(t, e, o, i) {
var s, n = arguments.length, r = n < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, o) : i;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, e, o, i); else for (var a = t.length - 1; a >= 0; a--) (s = t[a]) && (r = (n < 3 ? s(r) : n > 3 ? s(e, o, r) : s(e, o)) || r);
return n > 3 && r && Object.defineProperty(e, o, r), r;
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.HomeActiveUI = void 0;
var r = t("../../../scripts/core/events/MessageCenter"), a = t("../../../scripts/core/ui/mgrs/PopUpMgr"), c = t("../../../scripts/mgrs/BundleMgr"), l = t("../../../scripts/mgrs/GSceneMgr"), p = t("../../../scripts/models/GrowthModel"), h = t("../../../scripts/utils/EvName"), d = t("../../../scripts/gui/uiComSCript/ComBgUI"), u = t("../../../scripts/models/SchoolModel"), g = t("../../../scripts/mgrs/TimeMgr"), f = cc._decorator.ccclass, m = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.curSelect = 1;
e.listAy = [];
e.btnNode = null;
e.type = null;
e.loading = !1;
e.actDataMap = {};
e.loadScritName = "";
return e;
}
e.prototype.onLoad = function() {
var e = this;
t.prototype.onLoad.call(this);
l.GSceneMgr.hideScene();
var o = this;
this.loading = !0;
c.default.prefabs.load("activeUI/HomeActiveToggle", cc.Prefab, function(t, i) {
if (cc.isValid(o.downNode)) {
o.btnNode = cc.instantiate(i);
o.downNode.addChild(o.btnNode);
o.loading = !1;
e.listAy = p.GrowthModel.getActiveSortData(e.data);
o.btnNode.addComponent("HomeActiveToggle").setBtns(o.listAy);
}
});
this.topMenu.active = !1;
};
e.prototype.addEventListeners = function() {
t.prototype.addEventListeners.call(this);
r.MessageCenter.on(h.EvName.CHANGE_ACTIVE_PAGE, this.setShowUI, this);
r.MessageCenter.on(h.EvName.START_EXAMINATION, this.onStartExamination, this);
r.MessageCenter.on(h.EvName.NEW_ROLE_RECHARGE_EVENT, this.newRoleDataEvent, this);
};
e.prototype.removeEventListeners = function() {
t.prototype.removeEventListeners.call(this);
r.MessageCenter.off(h.EvName.CHANGE_ACTIVE_PAGE, this.setShowUI, this);
r.MessageCenter.off(h.EvName.START_EXAMINATION, this.onStartExamination, this);
r.MessageCenter.off(h.EvName.NEW_ROLE_RECHARGE_EVENT, this.newRoleDataEvent, this);
};
e.prototype.setData = function(t, e) {
this.data = t;
this.type = e;
this.actDataMap = t.dataArr;
};
e.prototype.setShowUI = function(t, e) {
var o = this, i = e.prefabName;
this.loading = !0;
if ("DigginggridsUI" == i) {
var s = g.TimeMgr.getSTimestamp();
e.data.endTime - s <= 0 && (i = "DigginggridsEndUI");
}
this.loadScritName = i;
c.default.prefabs.load("activeUI/" + i, cc.Prefab, function(t, s) {
if (o.loadScritName == i) {
o.midleNode.destroyAllChildren();
if (s) {
var n = cc.instantiate(s), r = o.btnNode.getComponent("HomeActiveToggle").flag, a = i.split("/"), c = a[a.length - 1], l = [ "NewYear23", "ScrapeLotteryUI", "SwordsManUI", "BombBeastUI", "SFPackUI", "TorchAltarUI", "BMConsUI", "BrewingUI", "MysteriousPrayUI" ], p = l.indexOf(c);
p >= 0 ? n.addComponent(l[p]).setData(o.listAy[r]) : "SevendayActiveUI" == i ? n.getComponent("SevendayActiveUI").setData(o.data, o.listAy[r].tips) : "DailyMissionUI" == i ? n.getComponent("DailyMissionUI").setData(o.actDataMap) : "ArenaOpen" == i ? n.addComponent("SchoolArenaDescribeUI").setData(o.data) : "DailyGiftUI" == i ? n.addComponent("LotteryUI").setData(e.data) : "NewGFUI" == i ? n.addComponent("NewGFUI") : "chuochuoLuckUI" == i ? n.addComponent("chuochuoLuck").setData(e.data) : "sevendays" == i ? n.addComponent("sevendays").setData(e.data) : "Recruit" == i ? n.getComponent("Recruit").setData(e.data) : "ReturnUI" == i || ("qiuxueRewardl" == i ? 2 == u.SchoolModel.idRwType ? n.addComponent("GrowthRewardMasterUI").setData(e.data) : 1 == u.SchoolModel.idRwType && n.addComponent("GrowthRewardPupilUI").setData(e.data) : "FirstChargeUI" == i ? n.addComponent("FirstChargeUI").setData(e.data) : "AddCostUI" == i ? n.addComponent("AddCostUI").setData(o.listAy[r]) : "FireCelebrateUI" == i ? n.getComponent("FireUI").setData(o.listAy[r]) : "DigginggridsUI" == i ? n.addComponent("DigginggridsUI").setData(e.data) : "DigginggridsEndUI" == i && n.addComponent("DigginggridsEndUI").setData(e.data));
o.midleNode.addChild(n);
o.loading = !1;
} else {
cc.log("There is no such prefab " + i + " to load! Be careful.");
o.loading = !1;
}
}
});
};
e.prototype.newRoleDataEvent = function(t, e) {
var o = this;
this.loading = !0;
this.loadScritName = "LimitGiftUI";
c.default.prefabs.load("activeUI/LimitGiftUI", cc.Prefab, function(t, i) {
if ("LimitGiftUI" == o.loadScritName) {
o.midleNode.destroyAllChildren();
if (i) {
var s = cc.instantiate(i);
s.addComponent("LimitGiftUI").setData(e);
o.midleNode.addChild(s);
o.loading = !1;
} else o.loading = !1;
}
});
};
e.prototype.onStartExamination = function() {
a.PopUpMgr.removePopUp(this.node);
};
e.prototype.onBack = function() {
this.loading || a.PopUpMgr.removePopUp(this.node);
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
l.GSceneMgr.showScene();
};
return n([ f ], e);
}(d.ComBgUI);
o.HomeActiveUI = m;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gui/uiComSCript/ComBgUI": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/GSceneMgr": void 0,
"../../../scripts/mgrs/TimeMgr": void 0,
"../../../scripts/models/GrowthModel": void 0,
"../../../scripts/models/SchoolModel": void 0,
"../../../scripts/utils/EvName": void 0
} ],