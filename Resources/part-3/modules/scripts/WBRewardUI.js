WBRewardUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "111ebrGf9ZHAawCj7EhtfzE", "WBRewardUI");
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
o.WBRewardUI = void 0;
var a = t("../../gameconfigs/LangMgr"), s = t("../../gameconfigs/CFMgr"), l = t("../uicomponents/UIComponent"), c = cc._decorator.ccclass, p = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "worldBoss/DamageReward";
e.label1 = null;
e.label2 = null;
e.label3 = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.label1 = this.getPathByNode("bg/Info");
this.label2 = this.getPathByNode("bg/damage_rewardlist");
this.label3 = this.getPathByNode("bg/kill_rewardlist");
};
e.prototype.start = function() {
var t = this.data.killReward ? a.getText(871).replace(/\[1\]/g, "[" + this.data.firstPlayer + "]").replace(/\[2\]/g, "[" + this.data.lastKill + "]") : a.getText(1125);
this.label1.getComponent(cc.Label).string = t;
if (this.data.rewardDic) {
var e = "";
for (var o in this.data.rewardDic) {
var i = s.getItem(o, "item");
e += a.getText(i.Name) + "x" + this.data.rewardDic[o] + "\n";
}
this.label2.getComponent(cc.Label).string = e;
} else this.label2.getComponent(cc.Label).string = "";
if (this.data.killReward) {
var n = "";
for (var o in this.data.killReward) {
i = s.getItem(o, "item");
n += a.getText(i.Name) + "x" + this.data.killReward[o] + "\n";
}
this.label3.getComponent(cc.Label).string = n;
} else this.label3.getComponent(cc.Label).string = "";
};
return r([ c ], e);
}(l.UIComponent);
o.WBRewardUI = p;
cc._RF.pop();
}, {
"../../gameconfigs/CFMgr": "CFMgr",
"../../gameconfigs/LangMgr": "LangMgr",
"../uicomponents/UIComponent": "UIComponent"
} ],