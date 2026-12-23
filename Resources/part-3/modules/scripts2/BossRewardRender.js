BossRewardRender: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "23d59MZdOtHY71wkcD5wbQi", "BossRewardRender");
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
o.BossRewardRender = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/gameconfigs/LangMgr"), c = t("../../../../scripts/gameconfigs/CFMgr"), l = t("../../../../scripts/models/RoleOtherInfo"), p = cc._decorator.ccclass, h = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.curIndex = 0;
e.rewardData = [];
e.itemTxt1 = null;
e.itemTxt2 = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
};
e.prototype.setData = function(t, e) {
this.curIndex = t;
this.rewardData = e;
this.itemTxt1 = this.getPathByNode("Label1").getComponent(cc.Label);
this.itemTxt2 = this.getPathByNode("Label2").getComponent(cc.Label);
var o = 2 * this.curIndex + 1;
if (o < this.rewardData.length) {
var i = c.getItem(this.rewardData[2 * this.curIndex].ItemID, "item"), s = c.getItem(this.rewardData[o].ItemID, "item"), n = a.getText(i.Name) + " *" + this.rewardData[2 * this.curIndex].ItemCount, r = a.getText(s.Name) + " *" + this.rewardData[o].ItemCount;
this.itemTxt1.string = n;
this.itemTxt1.node.color = l.RoleOtherInfo.getItemQuatityColor(this.rewardData[2 * this.curIndex].ItemID);
this.itemTxt2.string = r;
this.itemTxt2.node.color = l.RoleOtherInfo.getItemQuatityColor(this.rewardData[o].ItemID);
} else {
var p = c.getItem(this.rewardData[2 * this.curIndex].ItemID, "item"), h = a.getText(p.Name) + " *" + this.rewardData[2 * this.curIndex].ItemCount;
this.itemTxt1.node.color = l.RoleOtherInfo.getItemQuatityColor(this.rewardData[2 * this.curIndex].ItemID);
this.itemTxt1.string = h;
this.itemTxt2.string = "";
}
};
return n([ p ], e);
}(r.UIComponent);
o.BossRewardRender = h;
cc._RF.pop();
}, {
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/models/RoleOtherInfo": void 0
} ],