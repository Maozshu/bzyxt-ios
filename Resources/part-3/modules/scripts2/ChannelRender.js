ChannelRender: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "61bdaOl/cxA84xnxr5pcLEZ", "ChannelRender");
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
o.ChannelRender = void 0;
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/models/wSocket/WebSocketFactory"), c = t("../../../scripts/core/events/MessageCenter"), l = t("../../../scripts/utils/EvName"), p = t("../../../scripts/models/CopyFightModel"), h = t("../../../scripts/gameconfigs/LangMgr"), d = t("../../../scripts/gameconfigs/CFMgr"), u = cc._decorator.ccclass, g = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e._data = {};
e.titleName = null;
e.stateName = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.titleName = this.getPathByNode("label1");
this.stateName = this.getPathByNode("label2");
this.addButtonListen(this.node, this, this.selectChanelCallBack);
};
e.prototype.dataChanged = function(t) {
this._data = t;
var e = this._data.status, o = this._data.index, i = a.WebSocketFactory.socketMgr.getName();
if ("team" == i) {
var s = p.CopyFightModel.copyType, n = d.getCopyConstData(s), r = "3350";
n && (r = n.name);
this.titleName.getComponent(cc.Label).string = h.getText(r).replace(/\[1\]/, o) + "(" + this._data.RoleCount + "/" + this._data.Limit + ")";
} else this.titleName.getComponent(cc.Label).string = "active" == i ? h.getText("6127").replace(/\[1\]/, o).toString() : h.getText("1476").replace(/\[1\]/, o).toString();
this.stateName.getComponent(cc.Label).string = h.getText([ 0, 1468, 1469, 1470, 1471 ][e]).toString();
};
e.prototype.selectChanelCallBack = function() {
c.MessageCenter.dispatch(l.EvName.SELECT_CHANNEL_EVENT, this._data);
};
return n([ u ], e);
}(r.UIComponent);
o.ChannelRender = g;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/CopyFightModel": void 0,
"../../../scripts/models/wSocket/WebSocketFactory": void 0,
"../../../scripts/utils/EvName": void 0
} ],