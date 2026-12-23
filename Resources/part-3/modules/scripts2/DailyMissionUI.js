DailyMissionUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "24645oK0INGJrnd+6veOSlC", "DailyMissionUI");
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
o.DailyMissionUI = void 0;
var r = t("../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../scripts/gameconfigs/CFMgr"), c = t("../../../scripts/gui/uicomponents/UIComponent"), l = t("../../../scripts/mgrs/BundleMgr"), p = t("../../../scripts/gameconfigs/LangMgr"), h = t("../../../scripts/mgrs/LayerMgr"), d = t("../../../scripts/mgrs/LoginMgr"), u = cc._decorator, g = u.ccclass, f = u.property, m = function(e) {
s(o, e);
function o() {
var t = null !== e && e.apply(this, arguments) || this;
t.itemTemplate = null;
t.content = null;
t.prefabName = "activeUI/DailyMissionUI";
return t;
}
o.prototype.onLoad = function() {
e.prototype.onLoad.call(this);
this.content.removeAllChildren();
for (var o = 0; o < this.dailyTaskData.length; o++) {
var i = a.getItem(o + 1, "daily_active_tips");
if (i && parseInt(i.isshow) > 0) {
var s = cc.instantiate(this.itemTemplate);
s.active = !0;
s.getComponent("EveryDayRender").setData(o + 1, this.dailyTaskData[o]);
this.content.addChild(s);
}
}
var n = this.getPathByNode("calendar"), r = n.getChildByName("Background");
this.setSpriteFrame(r, "ui/avtive/calendarICON");
this.addButtonListen(n, this, this.onClickCalendar);
var c = this.getPathByNode("survey");
if (!d.LoginMgr.checkMiniGame()) {
Promise.resolve().then(function() {
return t("../../../scripts3/model3/NewRoleDataModel");
}).then(function(t) {
var e = t.NewRoleDataModel.surveyUrl;
c.active = e.length > 0;
});
this.addButtonListen(c, this, this.onClickSurvy);
}
};
o.prototype.setData = function(t) {
this.dailyTaskData = t;
};
o.prototype.onClickCalendar = function() {
var t = "ui/avtive/calendar";
t = this.checkExchangeSpritPath(t, l.default.common);
l.default.common.load(t, cc.SpriteFrame, function(t, e) {
if (t) cc.log(t); else {
e.addRef();
var o = new cc.Node(), i = o.addComponent(cc.Sprite);
i.type = cc.Sprite.Type.SIMPLE;
i.trim = !0;
i.sizeMode = cc.Sprite.SizeMode.TRIMMED;
i.spriteFrame = e;
r.PopUpMgr.addPopUp(o, void 0, void 0, !0, void 0, function() {
e.decRef();
});
}
});
};
o.prototype.onClickSurvy = function() {
Promise.resolve().then(function() {
return t("../../../scripts3/model3/NewRoleDataModel");
}).then(function(t) {
var e = t.NewRoleDataModel.surveyUrl, o = encodeURI(e);
l.default.prefabs.load("notice/NoticeUI", cc.Prefab, function(t, e) {
var i = cc.instantiate(e);
i.addComponent("LicensesUI").setShowData(o, p.getText("6016642"));
r.PopUpMgr.addPopUp(i, h.LayerMgr.topLayer);
});
});
};
n([ f(cc.Node) ], o.prototype, "itemTemplate", void 0);
n([ f(cc.Node) ], o.prototype, "content", void 0);
return n([ g ], o);
}(c.UIComponent);
o.DailyMissionUI = m;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/mgrs/LoginMgr": void 0,
"../../../scripts3/model3/NewRoleDataModel": void 0
} ],