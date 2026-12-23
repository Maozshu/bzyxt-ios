RewardShowUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "c233a0jy8NF2YR/Nh4xrCnD", "RewardShowUI");
var i, n = this && this.__extends || (i = function(t, e) {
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
}), r = this && this.__decorate || function(t, e, o, i) {
var n, r = arguments.length, a = r < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, o) : i;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(t, e, o, i); else for (var s = t.length - 1; s >= 0; s--) (n = t[s]) && (a = (r < 3 ? n(a) : r > 3 ? n(e, o, a) : n(e, o)) || a);
return r > 3 && a && Object.defineProperty(e, o, a), a;
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.RewardShowUI = void 0;
var a = t("../../../uicomponents/UIComponent"), s = t("../../../../models/PackageModel"), l = t("../../../../models/NetworkModel"), c = t("../../../../core/ui/mgrs/PopUpMgr"), p = t("../../../../gameconfigs/LangMgr"), h = t("../../../../gameconfigs/CFMgr"), u = cc._decorator, f = u.ccclass, d = u.property, g = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.titleText = null;
e.rewardList = null;
e.desLabel = null;
e.enterBtn = null;
e.btnBg = null;
e.btnLabel = null;
e.state = null;
e.rewardObj = null;
e.prefabName = "network/settingUI/RewardShowUI";
return e;
}
e.prototype.start = function() {
if (this.state) {
this.btnBg.node.color = cc.color(224, 223, 219, 255);
this.btnLabel.node.color = cc.color(150, 150, 150, 255);
this.enterBtn.interactable = !1;
}
};
e.prototype.setData = function(t, e) {
this.rewardObj = t;
this.state = e;
this.titleText.string = p.getText(this.rewardObj.rewardMap.msg);
this.rewardObj.rewardMap.textArr && this.rewardObj.rewardMap.textArr[0] ? this.desLabel.string = p.getText(this.rewardObj.rewardMap.email).replace(/\[1\]/g, this.rewardObj.rewardMap.textArr[0].toString()) : this.desLabel.string = p.getText(this.rewardObj.rewardMap.email);
this.rewardList.string = "";
var o = this.rewardObj.rewardMap.Item;
for (var i in o) {
var n = [ i, o[i] ];
this.addRoleItem(n);
}
};
e.prototype.addRoleItem = function(t) {
if (t.length > 1) {
var e = h.getItem(t[0], "item");
this.rewardList.string += p.getText(e.Name) + "  * " + t[1] + "\n";
}
};
e.prototype.onClickEvent = function() {
if (0 == this.rewardObj.rewardMap.state) {
if (this.checkRewardItem() && s.PackageModel.judgePackageLimit()) return;
l.NetworkModel.reqGMGetReward(this.rewardObj.rewardId);
}
c.PopUpMgr.removePopUp(this.node);
};
e.prototype.checkRewardItem = function() {
var t = !1, e = this.rewardObj.rewardMap.Item;
for (var o in e) if (1 == h.getItem(o, "item").Type) {
t = !0;
break;
}
return t;
};
r([ d(cc.Label) ], e.prototype, "titleText", void 0);
r([ d(cc.Label) ], e.prototype, "rewardList", void 0);
r([ d(cc.Label) ], e.prototype, "desLabel", void 0);
r([ d(cc.Button) ], e.prototype, "enterBtn", void 0);
r([ d(cc.Sprite) ], e.prototype, "btnBg", void 0);
r([ d(cc.Label) ], e.prototype, "btnLabel", void 0);
return r([ f ], e);
}(a.UIComponent);
o.RewardShowUI = g;
cc._RF.pop();
}, {
"../../../../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../../../../gameconfigs/CFMgr": "CFMgr",
"../../../../gameconfigs/LangMgr": "LangMgr",
"../../../../models/NetworkModel": "NetworkModel",
"../../../../models/PackageModel": "PackageModel",
"../../../uicomponents/UIComponent": "UIComponent"
} ],