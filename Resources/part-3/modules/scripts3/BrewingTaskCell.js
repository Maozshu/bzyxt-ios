BrewingTaskCell: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "197e5wf3utAMoaRrDrtLjXu", "BrewingTaskCell");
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
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/gameconfigs/CFMgr"), c = t("../../../../scripts/gameconfigs/LangMgr"), p = t("../../../../scripts/mgrs/BundleMgr"), l = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), h = t("../../../../scripts/mgrs/LayerMgr"), u = t("../../../../scripts/models/vos/RoleBaseInfo"), d = cc._decorator.ccclass, g = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.rewardIcon = null;
e.btn = null;
e.finTip = null;
e.nameLabel = null;
e.rewardNum = null;
e.btnTitle = null;
e.countsTip = null;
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
this.countsTip = this.getPathByNode("countsTip").getComponent(cc.Label);
this.addButtonListen(this.btn, this, this.onClickReceiveReward);
this.addButtonListen(this.rewardIcon, this, this.onCheckReward);
};
e.prototype.init = function(t, e) {
this.parent = e;
this.taskId = t;
var o = a.getItem(t, "brew_task"), i = o.reward.split(",");
this.setItemSprite(this.rewardIcon, i[0]);
this.nameLabel.string = c.getText(o.name);
this.rewardNum.string = i[1];
};
e.prototype.updateShow = function() {
var t = a.getItem(this.taskId, "brew_task"), e = "", o = "", i = !1, s = !1, n = t.time - this.parent.getTaskFinCounts(this.taskId);
if (n > 0) {
var r = t.condition.split("|");
if (1 == r[0]) {
for (var p = r[2].split(","), l = parseInt(r[1]), h = 0; h < p.length; h++) if ((l -= u.RoleBaseInfo.getItemNum(p[h])) <= 0) {
i = !0;
break;
}
e = c.getText(1416);
} else if (3 == r[0]) {
var d = this.parent.getTaskProgress(this.taskId);
e = (s = !(i = d >= r[1])) ? d + "/" + r[1] : c.getText(593);
}
1 == t.type && (o = c.getText(6016382).replace(/\[1\]/, n));
} else {
s = !0;
e = c.getText(6034);
}
this.finTip.active = i;
this.btn.getComponent(cc.Button).interactable = !s;
this.btnTitle.node.color = s ? cc.color(155, 155, 155) : cc.color(0, 0, 0);
this.btnTitle.string = e;
this.countsTip.string = o;
};
e.prototype.onClickReceiveReward = function() {
this.parent && this.parent.getTaskReward(this.taskId);
};
e.prototype.onCheckReward = function(t) {
if (this.taskId > 0) {
var e = t.node.getComponent(cc.Sprite).spriteFrame;
if (!e) return;
var o = a.getItem(this.taskId, "brew_task").reward.split(",")[0], i = a.getItem(o, "item");
p.default.prefabs.load("comUI/tanchuang/CheckItem", cc.Prefab, function(t, o) {
var s = cc.instantiate(o);
s.getComponent("CheckItem").showDetail(i, e);
l.PopUpMgr.addPopUp(s, h.LayerMgr.topLayer, 1, !0);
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