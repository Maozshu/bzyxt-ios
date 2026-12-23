TorchAltarTaskCell: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "778b6moUPxGSbgeD9EwJXZg", "TorchAltarTaskCell");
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
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/gameconfigs/CFMgr"), c = t("../../../../scripts/gameconfigs/LangMgr"), p = t("../../../../scripts/models/vos/RoleBaseInfo"), l = t("../../../../scripts/mgrs/BundleMgr"), h = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), u = t("../../../../scripts/mgrs/LayerMgr"), d = cc._decorator.ccclass, g = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.rewardIcon = null;
e.btn = null;
e.finTip = null;
e.nameLabel = null;
e.rewardNum = null;
e.btnTitle = null;
e.taskId = 0;
e.parent = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.rewardIcon = this.getPathByNode("Icon");
this.btn = this.getPathByNode("btn");
this.finTip = this.getPathByNode("tip");
this.nameLabel = this.getPathByNode("name").getComponent(cc.Label);
this.rewardNum = this.getPathByNode("Amount").getComponent(cc.Label);
this.btnTitle = this.getPathByNode("btnTitle").getComponent(cc.Label);
this.addButtonListen(this.btn, this, this.onClickReceiveReward);
this.addButtonListen(this.rewardIcon, this, this.onCheckReward);
};
e.prototype.init = function(t, e) {
this.parent = e;
this.taskId = t;
var o = a.getItem(t, "torch_task");
this.setItemSprite(this.rewardIcon, o.reward[0]);
this.nameLabel.string = c.getText(o.text);
this.rewardNum.string = o.reward[1];
};
e.prototype.updateShow = function(t) {
var e = "", o = !1;
if (t) e = c.getText(6034); else {
var i = a.getItem(this.taskId, "torch_task");
switch (i.type) {
case 1:
o = !0;
e = c.getText(593);
break;

case 2:
for (var s = i.require.split("|"), n = s[0], r = s[1].split(","), l = 0; l < r.length; l++) if ((n -= p.RoleBaseInfo.getItemNum(r[l])) <= 0) {
o = !0;
break;
}
e = c.getText(6001063);
}
}
this.finTip.active = o;
this.btn.getComponent(cc.Button).interactable = !t;
this.btnTitle.node.color = t ? cc.color(155, 155, 155) : cc.color(0, 0, 0);
this.btnTitle.string = e;
};
e.prototype.onClickReceiveReward = function() {
this.parent && this.parent.getTaskReward(this.taskId);
};
e.prototype.onCheckReward = function(t) {
if (this.taskId > 0) {
var e = t.node.getComponent(cc.Sprite).spriteFrame;
if (!e) return;
var o = a.getItem(this.taskId, "torch_task").reward[0], i = a.getItem(o, "item");
l.default.prefabs.load("comUI/tanchuang/CheckItem", cc.Prefab, function(t, o) {
var s = cc.instantiate(o);
s.getComponent("CheckItem").showDetail(i, e);
h.PopUpMgr.addPopUp(s, u.LayerMgr.topLayer, 1, !0);
});
}
};
return n([ d ], e);
}(r.UIComponent);
o.default = g;
cc._RF.pop();
}, {
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/BundleMgr": void 0,
"../../../../scripts/mgrs/LayerMgr": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0
} ],