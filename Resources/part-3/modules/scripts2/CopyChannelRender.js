CopyChannelRender: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "1dd11+lMJlIyLF3cbyFCscT", "CopyChannelRender");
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
o.CopyChannelRender = void 0;
var r = t("../../../scripts/models/CopyFightModel"), a = t("../../../scripts/core/events/MessageCenter"), c = t("../../../scripts/gui/uicomponents/UIComponent"), l = t("../../../scripts/gameconfigs/LangMgr"), p = t("../../../scripts/gameconfigs/CFMgr"), h = t("../../../scripts/utils/EvName"), d = t("../../../scripts/models/SServerFightModel"), u = cc._decorator.ccclass, g = function(t) {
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
this.titleName = this.getPathByNode("label1").getComponent(cc.Label);
this.stateName = this.getPathByNode("label2").getComponent(cc.Label);
this.addButtonListen(this.node, this, this.onSelectChannel);
};
e.prototype.dataChanged = function(t) {
this._data = t;
var e = this._data.status, o = this._data.index, i = "3350";
if (1 == d.SServerFightModel.curType) {
var s = r.CopyFightModel.copyType, n = p.getCopyConstData(s);
n && (i = n.name);
} else i = "9012";
this.titleName.string = l.getText(i).replace(/\[1\]/, o) + "(" + this._data.RoleCount + "/" + this._data.RoleLimit + ")";
this.stateName.string = l.getText([ 0, 1468, 1469, 1470, 1471 ][e]);
};
e.prototype.onSelectChannel = function() {
a.MessageCenter.dispatch(h.EvName.SELECT_COPY_CHANNEL_EVENT, this._data);
};
return n([ u ], e);
}(c.UIComponent);
o.CopyChannelRender = g;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/CopyFightModel": void 0,
"../../../scripts/models/SServerFightModel": void 0,
"../../../scripts/utils/EvName": void 0
} ],