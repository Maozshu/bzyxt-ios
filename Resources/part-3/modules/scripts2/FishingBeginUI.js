FishingBeginUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "538f4pSpF9HlaIdb2J+uG61", "FishingBeginUI");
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
o.FishingBeginUI = void 0;
var r = t("../../../../scripts/gameconfigs/CFMgr"), a = t("../../../../scripts/gameconfigs/LangMgr"), c = t("../../../../scripts/core/events/MessageCenter"), l = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), p = t("../../../../scripts/mgrs/BundleMgr"), h = t("../../../../scripts/models/FishingModel"), d = t("../../../../scripts/models/InventoryDB"), u = t("../../../../scripts/models/MuzhuangModel"), g = t("../../../../scripts/models/StoreModel"), f = t("../../../../scripts/models/UserModel"), m = t("../../../../scripts/models/vos/RoleBaseInfo"), v = t("../../../../scripts/utils/EvName"), y = t("../../../../scripts/gui/uicomponents/Alert"), I = t("../../../../scripts/mgrs/LayerMgr"), b = t("../../../../scripts/mgrs/SoundMgr"), C = t("../../../../scripts/gui/uicomponents/UIComponent"), _ = t("../../../../scripts/mgrs/LoginMgr"), M = cc._decorator.ccclass, B = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "comUI/FishingBeginUI";
e.sitSp = null;
e.btn = null;
e.tispBnt = null;
e.labeltitle = null;
e.labeldes = null;
e.labelSucce = null;
e.labelLevel = null;
e.backBtn = null;
e.labelTitle = null;
e.npcid = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
b.SoundMgr.playMusic("fishing");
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
(_.LoginMgr.checkMiniGame() || _.LoginMgr.checkMiniH5()) && (this.tispBnt.getComponent(cc.Widget).top += 60);
};
e.prototype.addEventListeners = function() {
c.MessageCenter.on(v.EvName.ON_HOOK_BG_UI_CALL_BACK, this.onHookBgUICallBack, this);
c.MessageCenter.on(v.EvName.REQ_FISHING_RET, this.onFishing, this);
c.MessageCenter.on(v.EvName.ON_HOOK_BG_BACK_BUTTON, this.setBackButtonState, this);
c.MessageCenter.on(v.EvName.ON_HOOK_BG_CLOSE, this.onClose, this);
c.MessageCenter.on(v.EvName.SHOW_SWORN_UI, this.showSwornUI, this);
};
e.prototype.removeEventListeners = function() {
c.MessageCenter.off(v.EvName.ON_HOOK_BG_UI_CALL_BACK, this.onHookBgUICallBack, this);
c.MessageCenter.off(v.EvName.REQ_FISHING_RET, this.onFishing, this);
c.MessageCenter.off(v.EvName.ON_HOOK_BG_BACK_BUTTON, this.setBackButtonState, this);
c.MessageCenter.off(v.EvName.ON_HOOK_BG_CLOSE, this.onClose, this);
c.MessageCenter.off(v.EvName.SHOW_SWORN_UI, this.showSwornUI, this);
};
e.prototype.start = function() {
var t = this;
this.btn.getComponentInChildren(cc.Label).string = a.getText(656);
this.npcid = this.data.id;
var e = r.getItem(this.data.id, "fishpond");
this.labeltitle.getComponent(cc.Label).string = a.getText(e.Name);
this.labeldes.getComponent(cc.Label).string = a.getText(e.Description);
this.labelLevel.getComponent(cc.Label).string = a.getText(633) + a.getText(m.RoleBaseInfo.isvip ? 662 : 661);
"" != e.Picture && this.onChangeSitSp("ui/onhook/pool_" + e.Picture);
5 == e.Picture && p.default.common.load("ui/onhook/snow", cc.ParticleAsset, function(e, o) {
var i = new cc.Node();
i.addComponent(cc.ParticleSystem).file = o;
i.y = t.sitSp.height / 2;
t.sitSp.addChild(i);
});
h.FishingModel.fishOrMining = 0;
};
e.prototype.onHookBgUICallBack = function() {
c.MessageCenter.dispatch(v.EvName.ON_HOOK_BG_CLOSE, 1);
};
e.prototype.onClick = function() {
for (var t = r.getItem(this.npcid, "fishpond"), e = !1, o = !1, i = 0; i < t.needitem.length; ++i) if (d.InventoryDB.getItemQuantity(t.needitem[i]) > 0) {
e = !0;
break;
}
f.UserModel.entity.exp >= t.Require && (o = !0);
var s = r.getItem(t.needitem[0], "item");
if (e || o) if (!e && o) y.default.show(a.getText(528).replace(/\[1\]/, a.getText(s.Name))); else if (e && !o) y.default.show(a.getText(674).replace(/\[1\]/, t.Require)); else if (u.MuzhuangModel.checkWoodTime()) {
var n = this;
y.default.show(a.getText("1163"), [ {
flag: 0,
name: a.getText("332")
} ], function() {
h.FishingModel.reqFishing(n.npcid);
});
} else h.FishingModel.reqFishing(this.npcid); else {
var c = a.getText(3436).replace(/\[1\]/, a.getText(s.Name));
c = c.replace(/\[2\]/, t.Require);
y.default.show(c);
}
};
e.prototype.onClickTisp = function() {
m.RoleBaseInfo.isvip ? y.default.show(a.getText(632)) : y.default.show(a.getText(632), [ {
flag: 0,
name: a.getText("930")
} ], function() {
g.StoreModel.reqStoreList();
});
};
e.prototype.onFishing = function(t, e) {
var o = {
id: e.npcId
};
p.default.prefabs.load("comUI/FishingIngUI", cc.Prefab, function(t, e) {
var i = cc.instantiate(e);
l.PopUpMgr.addPopUp(i, I.LayerMgr.popUpLayer);
var s = i.addComponent("FishingIngUI");
s.setData(o);
s.setLabelTitle(a.getText(263));
});
};
e.prototype.setLabelTitle = function(t) {
if (t && this.labelTitle) {
this.labelTitle.active = !0;
this.labelTitle.getComponent(cc.Label).string = t;
}
};
e.prototype.onBack = function() {
c.MessageCenter.dispatch(v.EvName.ON_HOOK_BG_UI_CALL_BACK, 1);
};
e.prototype.onClose = function() {
c.MessageCenter.dispatch(v.EvName.CHANGE_BGM);
l.PopUpMgr.removePopUp(this.node);
};
e.prototype.setHideBackBtn = function(t) {
this.backBtn.active = t;
};
e.prototype.setBackButtonState = function(t, e) {
this.backBtn.getComponent(cc.Button).interactable = e.interactable;
this.backBtn.active = e.active;
};
e.prototype.showSwornUI = function() {};
e.prototype.onChangeSitSp = function(t) {
this.setSpriteFrame(this.sitSp, t);
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
};
return n([ M ], e);
}(C.UIComponent);
o.FishingBeginUI = B;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/BundleMgr": void 0,
"../../../../scripts/mgrs/LayerMgr": void 0,
"../../../../scripts/mgrs/LoginMgr": void 0,
"../../../../scripts/mgrs/SoundMgr": void 0,
"../../../../scripts/models/FishingModel": void 0,
"../../../../scripts/models/InventoryDB": void 0,
"../../../../scripts/models/MuzhuangModel": void 0,
"../../../../scripts/models/StoreModel": void 0,
"../../../../scripts/models/UserModel": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../../scripts/utils/EvName": void 0
} ],