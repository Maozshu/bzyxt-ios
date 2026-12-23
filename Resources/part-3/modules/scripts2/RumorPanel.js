RumorPanel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "54705yawTdA9YMne3PDoRXJ", "RumorPanel");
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
o.RumorPanel = void 0;
var r = t("../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../scripts/models/RumorModel"), l = t("../../../scripts/mgrs/TimeMgr"), p = t("../../../scripts/models/ActiveModel"), h = t("../../../scripts/gameconfigs/LangMgr"), d = t("../../../scripts/core/events/MessageCenter"), u = t("../../../scripts/utils/EvName"), g = t("../../../scripts/models/DartModel"), f = t("../../../scripts/models/WMapAdvModel"), m = t("../../../scripts/mgrs/BundleMgr"), v = t("../../../scripts/mgrs/LayerMgr"), y = t("../../../scripts/gui/uicomponents/Alert"), I = t("../../../scripts/models/vos/RoleBaseInfo"), b = t("../../../scripts/models/StoreModel"), C = t("../../../scripts/models/WorldBossModel"), _ = t("../../../scripts/gameconfigs/CFMgr"), M = t("../../../scripts/mgrs/GSceneMgr"), B = cc._decorator.ccclass, N = function(e) {
s(o, e);
function o() {
var t = null !== e && e.apply(this, arguments) || this;
t.prefabName = "noticeboard/NoticeBoardUI";
t.sprite_button1 = null;
t.sprite_button2 = null;
t.sprite_button3 = null;
t.desLabel1 = null;
t.desLabel2 = null;
t.desLabel3 = null;
t.activePic = null;
t.updateBtn = null;
t.forcastBtn = null;
t.delegateLabel = null;
return t;
}
o.prototype.onLoad = function() {
e.prototype.onLoad.call(this);
this.sprite_button1 = this.getPathByNode("backNode/button1");
this.sprite_button2 = this.getPathByNode("sprite/button2");
this.sprite_button3 = this.getPathByNode("sprite/button3");
this.desLabel1 = this.getPathByNode("sprite/notice_f1/label1");
this.desLabel2 = this.getPathByNode("sprite/notice_f2/label2");
this.desLabel3 = this.getPathByNode("sprite/label3");
this.delegateLabel = this.getPathByNode("sprite/delegateLabel");
this.activePic = this.getPathByNode("sprite/notice_f1/ren_1");
this.updateBtn = this.getPathByNode("sprite/button3/Background/Label");
this.forcastBtn = this.getPathByNode("sprite/button4");
this.addButtonListen(this.sprite_button1, this, this.onCloseCallBack);
this.addButtonListen(this.sprite_button2, this, this.onOpenBook);
this.addButtonListen(this.sprite_button3, this, this.onUpdateCallBack);
this.addButtonListen(this.forcastBtn, this, this.onClickForcastBtn);
this.desLabel2.getComponent(cc.Label).string = h.getText(1103);
};
o.prototype.start = function() {
c.RumorModel.reqSpecialEvents();
};
o.prototype.addEventListeners = function() {
d.MessageCenter.on(u.EvName.SHOW_SPECIAL_EVENTS, this.onSpecialEventCallBack, this);
d.MessageCenter.on(u.EvName.ON_ACTIVE_EVENT, this.onPlayerActiveCallBack, this);
d.MessageCenter.on(u.EvName.NOTICE_BOOK_EVENT, this.onNoticeListCallBack, this);
d.MessageCenter.on(u.EvName.SCENE_CHANGED, this.onSceneChanged, this);
};
o.prototype.removeEventListeners = function() {
d.MessageCenter.off(u.EvName.SHOW_SPECIAL_EVENTS, this.onSpecialEventCallBack, this);
d.MessageCenter.off(u.EvName.ON_ACTIVE_EVENT, this.onPlayerActiveCallBack, this);
d.MessageCenter.off(u.EvName.NOTICE_BOOK_EVENT, this.onNoticeListCallBack, this);
d.MessageCenter.off(u.EvName.SCENE_CHANGED, this.onSceneChanged, this);
};
o.prototype.update = function() {
if (this.desLabel3) {
var t = l.TimeMgr.getSTimestamp(), e = c.RumorModel.getUpdateTime();
if (e > t) {
var o = e - t, i = c.RumorModel.showActiveTime(o);
this.desLabel3.getComponent(cc.Label).string = i;
} else this.desLabel3.getComponent(cc.Label).string = " 00:00";
}
};
o.prototype.onPlayerActiveCallBack = function() {
c.RumorModel.getEventCount() > 0 ? this.updateBtn.getComponent(cc.Label).string = h.getText(1107) + "(" + c.RumorModel.getEventCount() + "/" + c.RumorModel.maxCount + ")" : this.updateBtn.getComponent(cc.Label).string = h.getText(1107) + "(10" + h.getText(506) + ")";
c.RumorModel.hasSpecialEvent ? this.desLabel2.getComponent(cc.Label).string = h.getText(c.RumorModel.selectedDesID) : g.DartModel.getDartState() ? this.desLabel2.getComponent(cc.Label).string = h.getText("903") : p.ActiveModel.getSaveVillageState() ? this.desLabel2.getComponent(cc.Label).string = h.getText("1001") : f.WMapAdvModel.started && (this.desLabel2.getComponent(cc.Label).string = h.getText("1011"));
this.checkDelegate();
};
o.prototype.checkDelegate = function() {
var e = this;
Promise.resolve().then(function() {
return t("../../../scripts3/model3/DelegateModel");
}).then(function(t) {
var o = l.TimeMgr.getSTimestamp();
if ((!t.DelegateModel.dispatchEndTime || o < t.DelegateModel.dispatchTime) && t.DelegateModel.checkNotice()) {
var i = t.DelegateModel.nextDayTime, s = l.TimeMgr.getSTimestamp();
e.sprite_button3.active = s > i;
e.delegateLabel.active = !(s > i);
s > i ? t.DelegateModel.reqReceiveNotice(-1) : t.DelegateModel.noticeLabel && (e.desLabel2.getComponent(cc.Label).string = t.DelegateModel.noticeLabel);
}
});
};
o.prototype.onSpecialEventCallBack = function() {
var t = 0;
c.RumorModel.getEventCount() > 0 ? this.updateBtn.getComponent(cc.Label).string = h.getText(1107) + "(" + c.RumorModel.getEventCount() + "/" + c.RumorModel.maxCount + ")" : this.updateBtn.getComponent(cc.Label).string = h.getText(1107) + "(10" + h.getText(506) + ")";
if (C.WorldBossModel.hasEvent()) {
var e = _.getItem(C.WorldBossModel.mapID, "map"), o = _.getItem(C.WorldBossModel.bossID, "npc"), i = h.getText(e.Type), s = h.getText(862).replace(/\[1\]/, h.getText(o.NpcName)).replace(/\[3\]/, i);
this.desLabel1.getComponent(cc.Label).string = s;
t = 3;
} else if (1 == p.ActiveModel.getRandomShopState()) {
this.desLabel1.getComponent(cc.Label).string = h.getText("995");
t = 1;
} else if (2 == p.ActiveModel.getRandomShopState()) {
this.desLabel1.getComponent(cc.Label).string = h.getText("1015");
t = 2;
} else if (11 == c.RumorModel.getCurrentTypeId()) {
this.desLabel1.getComponent(cc.Label).string = h.getText("3257");
t = 4;
} else if (12 == c.RumorModel.getCurrentTypeId()) {
this.desLabel1.getComponent(cc.Label).string = h.getText("3258");
t = 5;
}
this.setActivePic(t);
this.onPlayerActiveCallBack({}, {});
};
o.prototype.setActivePic = function(t) {
this.activePic.active = !0;
this.setSpriteFrame(this.activePic, "ui/noticeboard/" + [ "peace", "shoper", "oldPeo", "Thief", "casino", "brothel" ][t]);
};
o.prototype.onUpdateCallBack = function() {
c.RumorModel.getEventCount() > 0 ? c.RumorModel.reqActiveNotice(0) : I.RoleBaseInfo.gold < 10 ? b.StoreModel.openChargeList() : y.default.show(h.getText(1106), [ {
name: h.getText(332),
flag: 0
}, {
name: h.getText(333),
flag: 1
} ], function(t) {
0 == t && c.RumorModel.reqActiveNotice(1);
});
};
o.prototype.onCloseCallBack = function() {
r.PopUpMgr.removePopUp(this.node);
};
o.prototype.onSceneChanged = function() {
1008 != M.GSceneMgr.curSceneID && r.PopUpMgr.removePopUp(this.node);
};
o.prototype.onOpenBook = function() {
c.RumorModel.reqAdventureState();
};
o.prototype.onNoticeListCallBack = function(t, e) {
m.default.prefabs.load("noticeboard/NoticeBoardHearsayUI", cc.Prefab, function(t, o) {
var i = cc.instantiate(o);
r.PopUpMgr.addPopUp(i, v.LayerMgr.popUpLayer);
i.addComponent("RumorListInfoUI").setStateData(e.state);
});
};
o.prototype.onClickForcastBtn = function() {
m.default.prefabs.load("noticeboard/WeatherForcastPanel", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
r.PopUpMgr.addPopUp(o, v.LayerMgr.popUpLayer);
});
};
return n([ B ], o);
}(a.UIComponent);
o.RumorPanel = N;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/GSceneMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/mgrs/TimeMgr": void 0,
"../../../scripts/models/ActiveModel": void 0,
"../../../scripts/models/DartModel": void 0,
"../../../scripts/models/RumorModel": void 0,
"../../../scripts/models/StoreModel": void 0,
"../../../scripts/models/WMapAdvModel": void 0,
"../../../scripts/models/WorldBossModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/utils/EvName": void 0,
"../../../scripts3/model3/DelegateModel": void 0
} ],