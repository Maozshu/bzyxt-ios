RedPacketDetailUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "2d5255IFG1MFbDHH7x9O0i5", "RedPacketDetailUI");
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
o.RedPacketDetailUI = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/gameconfigs/LangMgr"), c = t("../../../../scripts/gameconfigs/CFMgr"), p = cc._decorator, l = p.ccclass, h = p.property, u = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.giver = null;
e.myReward = null;
e.getNum = null;
e.content = null;
e.item = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.item.removeFromParent(!1);
this.giver = this.getPathByNode("bg/giver").getComponent(cc.Label);
this.myReward = this.getPathByNode("bg/myReward").getComponent(cc.Label);
this.getNum = this.getPathByNode("bg/getNum").getComponent(cc.Label);
this.giver.string = a.getText(6000648).replace(/\[1\]/g, this.data.name);
var e = this.data.gold > 0;
this.myReward.node.active = e;
if (this.myReward.node.active) {
var o = c.getItem(1, "item");
this.myReward.string = this.data.gold.toString() + a.getText(o.Name);
}
var i = a.getText(6000649);
i = (i = i.replace(/\[1\]/g, this.data.useNum)).replace(/\[2\]/g, this.data.num);
this.getNum.string = i;
this.loadItems();
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.item.destroy();
};
e.prototype.loadItems = function() {
for (var t = 0; t < this.data.member.length; t++) {
var e = cc.instantiate(this.item);
e.getComponent("RedPacketDetailItem").setData(this.data.member[t]);
this.content.addChild(e);
}
};
n([ h(cc.Node) ], e.prototype, "content", void 0);
n([ h(cc.Node) ], e.prototype, "item", void 0);
return n([ l ], e);
}(r.UIComponent);
o.RedPacketDetailUI = u;
cc._RF.pop();
}, {
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0
} ],