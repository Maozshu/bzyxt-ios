WarmUpTaskRewardUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "a8bdcCCgwpPuZWf+k3Q3PuI", "WarmUpTaskRewardUI");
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
o.WarmUpTaskRewardUI = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/gameconfigs/LangMgr"), c = t("../../../../scripts/gameconfigs/CFMgr"), p = t("../../../model3/WarmUpModel"), l = cc._decorator, h = l.ccclass, u = l.property, d = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "activeUI/warmUp/WarmUpTaskRewardUI";
e.content = null;
e.item = null;
e.scoreNode = null;
e.score = null;
e.increase = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.item.removeFromParent(!1);
this.score = this.getPathByNode("scoreNode/score").getComponent(cc.Label);
this.increase = this.getPathByNode("scoreNode/increase").getComponent(cc.Label);
this.loadItems();
this.scoreNode.active = p.WarmUpModel.canGetScore();
if (this.scoreNode.active) {
this.score.string = "+" + this.data.getScore.toString();
if (p.WarmUpModel.increase > 0) {
this.increase.node.active = !0;
this.increase.string = a.getText(6001153).replace(/\[1\]/g, p.WarmUpModel.increase.toString() + "%");
}
}
};
e.prototype.loadItems = function() {
var t = this.data.rewardArray;
for (var e in t) {
var o = cc.instantiate(this.item), i = c.getItem(e, "item");
o.getChildByName("name").getComponent(cc.Label).string = a.getText(i.Name);
o.getChildByName("num").getComponent(cc.Label).string = t[e];
this.content.addChild(o);
}
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.item.destroy();
};
n([ u(cc.Node) ], e.prototype, "content", void 0);
n([ u(cc.Node) ], e.prototype, "item", void 0);
n([ u(cc.Node) ], e.prototype, "scoreNode", void 0);
return n([ h ], e);
}(r.UIComponent);
o.WarmUpTaskRewardUI = d;
cc._RF.pop();
}, {
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../model3/WarmUpModel": "WarmUpModel"
} ],