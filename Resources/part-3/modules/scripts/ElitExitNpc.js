ElitExitNpc: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "04f635nEKRGBKmjQU8N9YnP", "ElitExitNpc");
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
o.ElitExitNpc = void 0;
var a = t("../../gameconfigs/LangMgr"), s = t("./Npc"), l = t("../../gui/uicomponents/Alert"), c = t("../../net/HttpConst"), p = t("../../net/Net"), h = cc._decorator.ccclass, u = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e._data = {};
return e;
}
e.prototype.setNpcID = function() {};
e.prototype.setNpcData = function(t) {
this._data = t;
};
e.prototype.getImagePng = function() {
return "npcs/" + this._data.properties.picture;
};
e.prototype.reaction = function() {
var t = this._data.properties.tips, e = a.getText(t);
l.default.show(e, [ {
flag: 0,
name: a.getText("579")
}, {
flag: 1,
name: a.getText("580")
} ], function(t) {
0 == t && p.Net.sendMsg(c.HttpConst.CTS_QUIT_COPY_REQ, {});
});
};
return r([ h ], e);
}(s.Npc);
o.ElitExitNpc = u;
cc._RF.pop();
}, {
"../../gameconfigs/LangMgr": "LangMgr",
"../../gui/uicomponents/Alert": "Alert",
"../../net/HttpConst": "HttpConst",
"../../net/Net": "Net",
"./Npc": "Npc"
} ],