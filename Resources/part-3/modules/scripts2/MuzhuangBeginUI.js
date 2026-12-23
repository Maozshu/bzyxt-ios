MuzhuangBeginUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "6b106d6B+1MDal/Mj6QNDaW", "MuzhuangBeginUI");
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
o.MuzhuangBeginUI = void 0;
var r = t("../../../../scripts/gameconfigs/CFMgr"), a = t("../../../../scripts/gameconfigs/LangMgr"), c = t("../../../../scripts/core/events/MessageCenter"), l = t("../../../../scripts/models/MuzhuangModel"), p = t("../../../../scripts/models/StoreModel"), h = t("../../../../scripts/models/UserModel"), d = t("../../../../scripts/models/vos/RoleBaseInfo"), u = t("../../../../scripts/utils/EvName"), g = t("../../../../scripts/gui/uicomponents/Alert"), f = t("../../../../scripts/gui/uicomponents/UIComponent"), m = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), v = t("../../../../scripts/mgrs/SoundMgr"), y = t("../../../../scripts/mgrs/LoginMgr"), I = cc._decorator.ccclass, b = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "comUI/MZONHookBeginUI";
e.sitSp = null;
e.btn = null;
e.tispBnt = null;
e.labeltitle = null;
e.labeldes = null;
e.labelSucce = null;
e.labelLevel = null;
e.backBtn = null;
e.labelTitle = null;
e.flag = 1;
e._state = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
v.SoundMgr.playMusic("battle1");
this.backBtn = this.getPathByNode("UINode/CButton");
this.addButtonListen(this.backBtn, this, this.onBack);
this.sitSp = this.getPathByNode("sit_woman");
this.btn = this.getPathByNode("Button");
this.addButtonListen(this.btn, this, this.onClick);
this.tispBnt = this.getPathByNode("TispButton");
this.addButtonListen(this.tispBnt, this, this.onClickTisp);
this.labeltitle = this.getPathByNode("Label-title");
this.labeldes = this.getPathByNode("Label-des");
this.labelSucce = this.getPathByNode("DownNode/Label-success");
this.labelLevel = this.getPathByNode("DownNode/Label-level");
this.labelTitle = this.getPathByNode("Bg/TopBg/Label-title");
this.labelTitle.active = !1;
this.labeldes.getComponent(cc.Label).string = "";
this.labeltitle.getComponent(cc.Label).string = "";
this.labelSucce.getComponent(cc.Label).string = "";
this.labelLevel.getComponent(cc.Label).string = "";
this.btn.active = !0;
this.tispBnt.active = !0;
(y.LoginMgr.checkMiniGame() || y.LoginMgr.checkMiniH5()) && (this.tispBnt.getComponent(cc.Widget).top += 60);
d.RoleBaseInfo.isvip ? this.onChangeSitSp("ui/onhook/SuperWood") : this.onChangeSitSp("ui/onhook/NormalWood");
};
e.prototype.addEventListeners = function() {
c.MessageCenter.on(u.EvName.ON_HOOK_BG_UI_CALL_BACK, this.onHookBgUICallBack, this);
c.MessageCenter.on(u.EvName.ON_HOOK_BG_BACK_BUTTON, this.setBackButtonState, this);
c.MessageCenter.on(u.EvName.ON_HOOK_BG_CLOSE, this.onClose, this);
c.MessageCenter.on(u.EvName.SHOW_SWORN_UI, this.showSwornUI, this);
};
e.prototype.removeEventListeners = function() {
c.MessageCenter.off(u.EvName.ON_HOOK_BG_UI_CALL_BACK, this.onHookBgUICallBack, this);
c.MessageCenter.off(u.EvName.ON_HOOK_BG_BACK_BUTTON, this.setBackButtonState, this);
c.MessageCenter.off(u.EvName.ON_HOOK_BG_CLOSE, this.onClose, this);
c.MessageCenter.off(u.EvName.SHOW_SWORN_UI, this.showSwornUI, this);
};
e.prototype.start = function() {
var t = d.RoleBaseInfo.isvip ? 2 : 1, e = r.getItem(t, "wood");
this.labeltitle.getComponent(cc.Label).string = a.getText(607);
this.labeldes.getComponent(cc.Label).string = a.getText(612);
this.labelLevel.getComponent(cc.Label).string = a.getText(609) + a.getText(e.Name);
this.btn.getComponentInChildren(cc.Label).string = a.getText(613);
};
e.prototype.onClick = function() {
h.UserModel.entity.hunger.remaining <= 0 ? g.default.show(a.getText(386)) : l.MuzhuangModel.checkWoodTime() ? g.default.show(a.getText("1163"), [ {
flag: 0,
name: a.getText("332")
} ], function() {
l.MuzhuangModel.reqWoodTr();
}) : l.MuzhuangModel.reqWoodTr();
};
e.prototype.onClickTisp = function() {
d.RoleBaseInfo.isvip ? g.default.show(a.getText(629)) : y.LoginMgr.isMiniIos(1) ? g.default.show("打木桩每5秒获得一次收益,木桩耐久度为0时,打木桩结束.\r\n自动挂机存在误差，建议各位少侠挂机后再离线.") : g.default.show(a.getText(629), [ {
flag: 0,
name: a.getText("930")
} ], function() {
p.StoreModel.reqStoreList();
});
};
e.prototype.setLabelTitle = function(t) {
if (t && this.labelTitle) {
this.labelTitle.active = !0;
this.labelTitle.getComponent(cc.Label).string = t;
}
};
e.prototype.onBack = function() {
c.MessageCenter.dispatch(u.EvName.ON_HOOK_BG_UI_CALL_BACK, 1);
};
e.prototype.onClose = function() {
c.MessageCenter.dispatch(u.EvName.CHANGE_BGM);
m.PopUpMgr.removePopUp(this.node);
};
e.prototype.setHideBackBtn = function(t) {
this.backBtn.active = t;
};
e.prototype.setBackButtonState = function(t, e) {
this.backBtn.getComponent(cc.Button).interactable = e.interactable;
this.backBtn.active = e.active;
};
e.prototype.showSwornUI = function() {};
e.prototype.onHookBgUICallBack = function() {
c.MessageCenter.dispatch(u.EvName.ON_HOOK_BG_CLOSE, 1);
};
e.prototype.onChangeSitSp = function(t) {
this.setSpriteFrame(this.sitSp, t);
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
};
return n([ I ], e);
}(f.UIComponent);
o.MuzhuangBeginUI = b;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/LoginMgr": void 0,
"../../../../scripts/mgrs/SoundMgr": void 0,
"../../../../scripts/models/MuzhuangModel": void 0,
"../../../../scripts/models/StoreModel": void 0,
"../../../../scripts/models/UserModel": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../../scripts/utils/EvName": void 0
} ],