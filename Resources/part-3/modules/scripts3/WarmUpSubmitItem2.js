WarmUpSubmitItem2: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "835e11lDXVDPbObwC4s+IWD", "WarmUpSubmitItem2");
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
o.WarmUpSubmitItem2 = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/gameconfigs/LangMgr"), c = t("../../../../scripts/gameconfigs/CFMgr"), p = t("../../../model3/WarmUpModel"), l = t("../../../../scripts/core/events/MessageCenter"), h = t("../../../../scripts/utils/EvName"), u = t("../../../../scripts/models/vos/RoleBaseInfo"), d = cc._decorator, g = d.ccclass, m = d.property, f = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.selectedNode = null;
e.btnMinus1 = null;
e.btnPlus1 = null;
e.btnMax = null;
e.nameLabel = null;
e.numLabel = null;
e.num = 0;
e.index = 0;
e.itemId = 0;
e.remainNum = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.nameLabel = this.getPathByNode("name").getComponent(cc.Label);
this.numLabel = this.getPathByNode("num").getComponent(cc.Label);
this.addButtonListen(this.node, this, this.onClick);
this.addButtonListen(this.btnMinus1, this, this.onClickChange, 0);
this.addButtonListen(this.btnPlus1, this, this.onClickChange, 1);
this.addButtonListen(this.btnMax, this, this.onClickChange, 2);
var e = c.getItem(this.itemId, "item");
this.nameLabel.string = a.getText(e.Name);
this.setNumLabel();
};
e.prototype.setNumLabel = function() {
this.numLabel.string = this.num.toString() + "/" + u.RoleBaseInfo.getItemNum(this.itemId);
};
e.prototype.onSelected = function(t, e) {
e != this.index && (this.selectedNode.active = !1);
};
e.prototype.addEventListeners = function() {
l.MessageCenter.on(h.EvName.WARM_UP_SELECT_ITEM2, this.onSelected, this);
};
e.prototype.removeEventListeners = function() {
l.MessageCenter.off(h.EvName.WARM_UP_SELECT_ITEM2, this.onSelected, this);
};
e.prototype.onClickChange = function(t) {
var e = t.node.tag1, o = p.WarmUpModel.getCanSubmitNum(this.index), i = u.RoleBaseInfo.getItemNum(this.itemId);
switch (e) {
case 0:
this.num = Math.max(this.num - 1, 0);
break;

case 1:
this.num = Math.min(this.num + 1, o, i);
break;

case 2:
this.num = Math.min(o, i);
}
p.WarmUpModel.submitNums[this.index] = this.num;
this.setNumLabel();
l.MessageCenter.dispatch(h.EvName.WARM_UP_CHANGE_NUM);
};
e.prototype.onClick = function() {
this.selectedNode.active = !0;
l.MessageCenter.dispatch(h.EvName.WARM_UP_SELECT_ITEM2, this.index);
};
e.prototype.setMyData = function(t, e, o) {
this.index = t;
this.itemId = e;
this.remainNum = o;
};
n([ m(cc.Node) ], e.prototype, "selectedNode", void 0);
n([ m(cc.Node) ], e.prototype, "btnMinus1", void 0);
n([ m(cc.Node) ], e.prototype, "btnPlus1", void 0);
n([ m(cc.Node) ], e.prototype, "btnMax", void 0);
return n([ g ], e);
}(r.UIComponent);
o.WarmUpSubmitItem2 = f;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../model3/WarmUpModel": "WarmUpModel"
} ],