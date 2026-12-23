RedPacketUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "f0ad4dViNdNG5RQnPIqiuAF", "RedPacketUI");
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
o.RedPacketUI = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/gameconfigs/LangMgr"), c = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), p = t("../../../model3/RedPacketModel"), l = cc._decorator, h = l.ccclass, u = l.property, d = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.notDoneNode = null;
e.giver = null;
e.btnOpen = null;
e.remainTime = null;
e.doneNode = null;
e.btnDetail = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.giver = this.getPathByNode("bg/notDoneNode/giver").getComponent(cc.Label);
this.remainTime = this.getPathByNode("bg/notDoneNode/remainTime").getComponent(cc.Label);
this.addButtonListen(this.btnOpen, this, this.onClickOpen);
this.addButtonListen(this.btnDetail, this, this.onClickDetail);
this.notDoneNode.active = !this.data.isDone;
this.doneNode.active = this.data.isDone;
if (this.notDoneNode.active) {
this.giver.string = a.getText(6000644).replace(/\[1\]/g, this.data.name);
this.remainTime.string = a.getText(6000646).replace(/\[1\]/g, this.data.packeyNum.toString());
}
};
e.prototype.onClickDetail = function() {
p.RedPacketModel.getRedPacketDetail(this.data.packetId);
c.PopUpMgr.removePopUp(this.node);
};
e.prototype.onClickOpen = function() {
p.RedPacketModel.openRedPacket(this.data.packetId);
c.PopUpMgr.removePopUp(this.node);
};
n([ u(cc.Node) ], e.prototype, "notDoneNode", void 0);
n([ u(cc.Node) ], e.prototype, "btnOpen", void 0);
n([ u(cc.Node) ], e.prototype, "doneNode", void 0);
n([ u(cc.Node) ], e.prototype, "btnDetail", void 0);
return n([ h ], e);
}(r.UIComponent);
o.RedPacketUI = d;
cc._RF.pop();
}, {
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../model3/RedPacketModel": "RedPacketModel"
} ],