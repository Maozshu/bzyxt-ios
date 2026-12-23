MiningBeginUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "82b71kJRRlJCIqKAt9chITx", "MiningBeginUI");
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
o.MiningBeginUI = void 0;
var r = t("../../../../scripts/gameconfigs/CFMgr"), a = t("../../../../scripts/gameconfigs/LangMgr"), c = t("../../../../scripts/core/events/MessageCenter"), l = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), p = t("../../../../scripts/mgrs/BundleMgr"), h = t("../../../../scripts/mgrs/LayerMgr"), d = t("../../../../scripts/models/FishingModel"), u = t("../../../../scripts/models/InventoryDB"), g = t("../../../../scripts/models/MuzhuangModel"), f = t("../../../../scripts/models/StoreModel"), m = t("../../../../scripts/models/UserModel"), v = t("../../../../scripts/models/vos/RoleBaseInfo"), y = t("../../../../scripts/utils/EvName"), I = t("../../../../scripts/gui/uicomponents/Alert"), b = t("../../../../scripts/mgrs/SoundMgr"), C = t("../../../../scripts/gui/uicomponents/UIComponent"), _ = t("../../../../scripts/mgrs/LoginMgr"), M = cc._decorator.ccclass, B = function(e) {
s(o, e);
function o() {
var t = null !== e && e.apply(this, arguments) || this;
t.prefabName = "comUI/MiningBeginUI";
t.sitSp = null;
t.btn = null;
t.tispBnt = null;
t.labeltitle = null;
t.labeldes = null;
t.labelSucce = null;
t.labelLevel = null;
t.backBtn = null;
t.labelTitle = null;
t.npcid = 0;
return t;
}
o.prototype.onLoad = function() {
e.prototype.onLoad.call(this);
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
this.npcid = 0;
this.btn.active = !0;
this.tispBnt.active = !0;
(_.LoginMgr.checkMiniGame() || _.LoginMgr.checkMiniH5()) && (this.tispBnt.getComponent(cc.Widget).top += 60);
};
o.prototype.addEventListeners = function() {
c.MessageCenter.on(y.EvName.ON_HOOK_BG_UI_CALL_BACK, this.onHookBgUICallBack, this);
c.MessageCenter.on(y.EvName.REQ_FISHING_RET, this.onMining, this);
c.MessageCenter.on(y.EvName.ON_HOOK_BG_BACK_BUTTON, this.setBackButtonState, this);
c.MessageCenter.on(y.EvName.ON_HOOK_BG_CLOSE, this.onClose, this);
c.MessageCenter.on(y.EvName.SHOW_SWORN_UI, this.showSwornUI, this);
};
o.prototype.removeEventListeners = function() {
c.MessageCenter.off(y.EvName.ON_HOOK_BG_UI_CALL_BACK, this.onHookBgUICallBack, this);
c.MessageCenter.off(y.EvName.REQ_FISHING_RET, this.onMining, this);
c.MessageCenter.off(y.EvName.ON_HOOK_BG_BACK_BUTTON, this.setBackButtonState, this);
c.MessageCenter.off(y.EvName.ON_HOOK_BG_CLOSE, this.onClose, this);
c.MessageCenter.off(y.EvName.SHOW_SWORN_UI, this.showSwornUI, this);
};
o.prototype.start = function() {
this.btn.getComponentInChildren(cc.Label).string = a.getText(1305);
this.npcid = this.data.id;
var t = r.getItem(this.data.id, "fishpond");
this.labeltitle.getComponent(cc.Label).string = a.getText(t.Name);
this.labeldes.getComponent(cc.Label).string = a.getText(t.Description);
this.labelLevel.getComponent(cc.Label).string = a.getText(1272) + ": " + a.getText(v.RoleBaseInfo.isvip ? 1274 : 1273);
"" != t.Picture && this.onChangeSitSp("ui/onhook/pool_" + t.Picture);
d.FishingModel.fishOrMining = 1;
};
o.prototype.onClick = function() {
for (var t = r.getItem(this.npcid, "fishpond"), e = !1, o = !1, i = 0; i < t.needitem.length; ++i) if (u.InventoryDB.getItemQuantity(t.needitem[i]) > 0) {
e = !0;
break;
}
m.UserModel.entity.exp >= t.Require && (o = !0);
var s = r.getItem(t.needitem[0], "item");
if (e || o) if (!e && o) I.default.show(a.getText(528).replace(/\[1\]/, a.getText(s.Name))); else if (e && !o) I.default.show(a.getText(674).replace(/\[1\]/, t.Require)); else if (g.MuzhuangModel.checkWoodTime()) {
var n = this;
I.default.show(a.getText("1163"), [ {
flag: 0,
name: a.getText("332")
} ], function() {
d.FishingModel.reqFishing(n.npcid);
});
} else d.FishingModel.reqFishing(this.npcid); else {
var c = a.getText(3436).replace(/\[1\]/, a.getText(s.Name));
c = c.replace(/\[2\]/, t.Require);
I.default.show(c);
}
};
o.prototype.onClickTisp = function() {
v.RoleBaseInfo.isvip ? I.default.show(a.getText(1275)) : I.default.show(a.getText(1275), [ {
flag: 0,
name: a.getText("930")
} ], function() {
f.StoreModel.reqStoreList();
});
};
o.prototype.onHookBgUICallBack = function() {
c.MessageCenter.dispatch(y.EvName.ON_HOOK_BG_CLOSE, 1);
};
o.prototype.onMining = function(e, o) {
var i = {
id: o.npcId
};
p.default.prefabs.load("comUI/MiningIngUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
l.PopUpMgr.addPopUp(o, h.LayerMgr.popUpLayer);
var s = o.addComponent("MiningIngUI");
s.setData(i);
s.setLabelTitle(a.getText(263));
});
Promise.resolve().then(function() {
return t("../../../../scripts3/model3/PopGiftModel");
}).then(function(t) {
t.PopGiftModel.setHomeDataUI(o);
});
};
o.prototype.setLabelTitle = function(t) {
if (t && this.labelTitle) {
this.labelTitle.active = !0;
this.labelTitle.getComponent(cc.Label).string = t;
}
};
o.prototype.onBack = function() {
c.MessageCenter.dispatch(y.EvName.ON_HOOK_BG_UI_CALL_BACK, 1);
};
o.prototype.onClose = function() {
c.MessageCenter.dispatch(y.EvName.CHANGE_BGM);
l.PopUpMgr.removePopUp(this.node);
};
o.prototype.setHideBackBtn = function(t) {
this.backBtn.active = t;
};
o.prototype.setBackButtonState = function(t, e) {
this.backBtn.getComponent(cc.Button).interactable = e.interactable;
this.backBtn.active = e.active;
};
o.prototype.showSwornUI = function() {};
o.prototype.onChangeSitSp = function(t) {
this.setSpriteFrame(this.sitSp, t);
};
o.prototype.onDestroy = function() {
e.prototype.onDestroy.call(this);
};
return n([ M ], o);
}(C.UIComponent);
o.MiningBeginUI = B;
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
"../../../../scripts/utils/EvName": void 0,
"../../../../scripts3/model3/PopGiftModel": void 0
} ],