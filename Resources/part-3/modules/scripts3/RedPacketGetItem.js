RedPacketGetItem: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "5aad1rB7ZNJt4AhGWvoXWSi", "RedPacketGetItem");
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
o.RedPacketGetItem = void 0;
var r = t("../../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../../scripts/gameconfigs/LangMgr"), c = t("../../../../model3/RedPacketModel"), p = t("../../../../../scripts/core/events/MessageCenter"), l = t("../../../../../scripts/utils/EvName"), h = cc._decorator, u = h.ccclass, d = h.property, g = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.num = null;
e.giver = null;
e.getNum = null;
e.btnCheck = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.num = this.getPathByNode("num").getComponent(cc.Label);
this.giver = this.getPathByNode("giver").getComponent(cc.Label);
this.getNum = this.getPathByNode("getNum").getComponent(cc.Label);
this.addButtonListen(this.btnCheck, this, this.onClickCheck);
};
e.prototype.addEventListeners = function() {
p.MessageCenter.on(l.EvName.GET_RED_PACKET_DETAIL, this.onGetDetail, this);
};
e.prototype.removeEventListeners = function() {
p.MessageCenter.off(l.EvName.GET_RED_PACKET_DETAIL, this.onGetDetail, this);
};
e.prototype.onGetDetail = function(t, e) {
if (this.data && this.data[0] == e.packetId) {
this.data[1] = e.useNum;
this.refreshGetNum();
}
};
e.prototype.refreshGetNum = function() {
var t = a.getText(6000649);
t = (t = t.replace(/\[1\]/g, this.data[1])).replace(/\[2\]/g, this.data[2]);
this.getNum.string = t;
};
e.prototype.setData = function(t) {
this.data = t;
this.num.string = t[3];
this.giver.string = a.getText(6000651).replace(/\[1\]/g, t[4]);
this.refreshGetNum();
};
e.prototype.onClickCheck = function() {
c.RedPacketModel.getRedPacketDetail(this.data[0]);
};
n([ d(cc.Node) ], e.prototype, "btnCheck", void 0);
return n([ u ], e);
}(r.UIComponent);
o.RedPacketGetItem = g;
cc._RF.pop();
}, {
"../../../../../scripts/core/events/MessageCenter": void 0,
"../../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../../scripts/utils/EvName": void 0,
"../../../../model3/RedPacketModel": "RedPacketModel"
} ],