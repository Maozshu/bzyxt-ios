MysteriousPrayTaskUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "4b99dbrNNZNWJHsIr7HHZZy", "MysteriousPrayTaskUI");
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
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/gui/uicomponents/UISuperLayout"), c = t("../../../../scripts/gameconfigs/CFMgr"), p = t("../../../../scripts/gameconfigs/LangMgr"), l = t("../../../../scripts/gui/uicomponents/Alert"), h = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), u = cc._decorator.ccclass, d = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.moreTip = null;
e.progressBar = null;
e.livenessLabel = null;
e.boxTemplate = null;
e.sLayout = null;
e.taskArr = [];
e.parent = null;
e.boxes = {};
e.prefabName = "activeUI/mysteriousPray/MysteriousPrayTaskUI";
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.progressBar = this.getPathByNode("progress").getComponent(cc.ProgressBar);
this.livenessLabel = this.getPathByNode("liveness").getComponent(cc.Label);
this.boxTemplate = this.getPathByNode("box/boxItem");
this.sLayout = this.getPathByNode("sv/view/content").getComponent(a.default);
this.moreTip = this.getPathByNode("moreTip");
var e = this.getPathByNode("escBtn");
this.addButtonListen(e, this, this.onClickEsc);
var o = new cc.Component.EventHandler();
o.target = this.node;
o.component = "MysteriousPrayTaskUI";
o.handler = "onRefreshEvt";
o.customEventData = "";
this.sLayout.refreshItemEvents.push(o);
};
e.prototype.update = function() {
if (this.moreTip && this.sLayout) {
var t = this.sLayout.node, e = this.sLayout.prefab.height * this.taskArr.length + (this.taskArr.length - 1) * this.sLayout.spacing.y, o = this.sLayout.node.parent.height;
if (e > o) {
var i = e - o * (1 + t.anchorY) - t.y;
this.moreTip.active = i - 50 > 0;
} else this.moreTip.active = !1;
}
};
e.prototype.setParent = function(t) {
this.parent = t;
this.taskArr = this.parent.getTaskArr();
this.sLayout.total(this.taskArr.length);
this.initProgressBoxes();
};
e.prototype.updateShow = function() {
if (this.parent) {
this.sLayout.changetotal(this.taskArr.length);
var t = 0;
for (var e in this.boxes) {
var o = c.getItem(e, "mysterywish_task");
t = Math.max(t, o.require);
var i = this.boxes[e], s = this.parent.getTaskData(e);
this.changeSpriteMaterial(i, s[1] <= 0);
i.getChildByName("tip").active = 1 == s[1];
i.getChildByName("got").active = 2 == s[1];
}
var n = this.parent.liveness, r = Math.min(n / t, 1);
this.progressBar.progress = r;
this.livenessLabel.string = "" + n;
}
};
e.prototype.onRefreshEvt = function(t, e) {
var o = "MysteriousPrayTaskCell", i = t.getComponent(o);
i || (i = t.addComponent(o));
i.updateShow(this.taskArr[e], this.parent.getTaskData(this.taskArr[e]), this);
};
e.prototype.initProgressBoxes = function() {
var t = this.parent.getPrgTaskArr(), e = 0;
t.forEach(function(t) {
var o = c.getItem(t, "mysterywish_task");
e = Math.max(e, o.require);
});
for (var o = this.progressBar.node, i = 0; i < t.length; i++) {
var s = cc.instantiate(this.boxTemplate);
this.addButtonListen(s, this, this.onClickBox, t[i]);
o.addChild(s);
this.boxes[t[i]] = s;
var n = c.getItem(t[i], "mysterywish_task"), r = n.require / e;
s.x = r * o.width;
var a = this.parent.getTaskData(t[i]);
this.changeSpriteMaterial(s, a[1] <= 0);
s.getChildByName("tip").active = 1 == a[1];
s.getChildByName("num").getComponent(cc.Label).string = "" + n.require;
s.getChildByName("got").active = 2 == a[1];
}
var p = this.parent.liveness, l = Math.min(p / e, 1);
this.progressBar.progress = l;
this.livenessLabel.string = "" + p;
};
e.prototype.onClickReceive = function(t) {
this.parent && this.parent.reqGetTaskAwards(t);
};
e.prototype.onClickBox = function(t) {
var e = this;
if (this.parent) {
var o = t.node.tag1, i = this.parent.getTaskData(o);
if (i) {
var s = c.getItem(o, "mysterywish_task"), n = s.reward, r = {};
r[n[0]] = n[1];
l.default.showRewardWithIcon({
items: r,
title: p.getText(6017203),
des: p.getText(6017194).replace(/\[1\]/, "" + s.require),
btnArr: [ {
name: p.getText(593),
enabled: 1 == i[1]
} ],
onClick: function() {
e.onClickReceive(o);
}
});
}
}
};
e.prototype.onClickEsc = function() {
h.PopUpMgr.removePopUp(this.node);
};
return n([ u ], e);
}(r.UIComponent);
o.default = d;
cc._RF.pop();
}, {
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/gui/uicomponents/UISuperLayout": void 0
} ],