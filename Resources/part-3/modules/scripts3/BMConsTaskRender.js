BMConsTaskRender: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "3c33cdZX3pJD7e2zjKwSSUe", "BMConsTaskRender");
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
var r = t("../../../../scripts/gameconfigs/LangMgr"), a = t("../../../../scripts/gameconfigs/CFMgr"), c = t("../../../../scripts/gui/uicomponents/UIComponent"), p = t("../../../../scripts/mgrs/BundleMgr"), l = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), h = t("../../../../scripts/models/ActiveModel"), u = cc._decorator.ccclass, d = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.nameLabel = null;
e.btnTitle = null;
e.btn = null;
e.prgLabel = null;
e.countLabel = null;
e.rewardContent = null;
e.taskId = 0;
e.parent = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.btn = this.getPathByNode("btn");
this.rewardContent = this.getPathByNode("lay");
this.nameLabel = this.getPathByNode("des").getComponent(cc.Label);
this.btnTitle = this.getPathByNode("btn/title").getComponent(cc.Label);
this.prgLabel = this.getPathByNode("pro").getComponent(cc.Label);
this.countLabel = this.getPathByNode("count").getComponent(cc.Label);
this.addButtonListen(this.btn, this, this.onClickReceiveReward);
};
e.prototype.initShow = function(t, e) {
this.taskId = t;
this.parent = e;
this.showBase();
this.updateShow();
};
e.prototype.showBase = function() {
var t = a.getItem(this.taskId, "bookmark_task");
this.nameLabel.string = r.getText(t.name).replace(/\[1\]/, t.condition[2]);
for (var e = t.reward.split("|"), o = 0; o < e.length; o++) {
var i = e[o].split(","), s = this.parent.getRewardItem();
this.rewardContent.addChild(s);
this.addButtonListen(s, this, this.onCheckItem, i[0]);
this.setItemSprite(s.getChildByName("icon"), i[0]);
s.getChildByName("num").getComponent(cc.Label).string = "" + i[1];
}
};
e.prototype.updateShow = function(t, e, o) {
void 0 === t && (t = 0);
void 0 === e && (e = 0);
void 0 === o && (o = 0);
var i = a.getItem(this.taskId, "bookmark_task"), s = i.condition[2], n = 1 == i.condition[0] ? e : t;
i.condition[1] > 1 && (n -= s * o);
var c, p = i.condition[1] - o;
if (p <= 0) c = 6034; else {
this.btn.active = !0;
c = n >= s ? i.condition[1] > 1 && n - s >= s ? 6016395 : 593 : 6001065;
}
this.btn.getComponent(cc.Button).interactable = p > 0 && n >= s;
this.btnTitle.string = r.getText(c);
this.prgLabel.string = n + "/" + s;
this.countLabel.string = i.condition[1] > 1 ? r.getText(6016396).replace(/\[1\]/, o).replace(/\[2\]/, i.condition[1]) : "";
};
e.prototype.onCheckItem = function(t) {
var e = t.node.tag1, o = a.getItem(e, "item");
p.default.prefabs.load("comUI/tanchuang/CheckItem", cc.Prefab, function(e, i) {
var s = cc.instantiate(i);
s.getComponent("CheckItem").showDetail(o, t.node.getChildByName("icon").getComponent(cc.Sprite).spriteFrame);
l.PopUpMgr.addPopUp(s, void 0, 1, !0);
});
};
e.prototype.onClickReceiveReward = function() {
h.ActiveModel.reqReceiveTaskAwards(this.taskId);
};
return n([ u ], e);
}(c.UIComponent);
o.default = d;
cc._RF.pop();
}, {
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/BundleMgr": void 0,
"../../../../scripts/models/ActiveModel": void 0
} ],