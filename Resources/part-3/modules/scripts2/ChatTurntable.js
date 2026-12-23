ChatTurntable: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "7cb9ectcnBB1KKDwRk3acdi", "ChatTurntable");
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
o.ChatTurntable = void 0;
var r = t("../../../../scripts/gameconfigs/LangMgr"), a = t("../../../../scripts/gameconfigs/CFMgr"), c = t("../../specialUIBases/TurntableBase"), l = t("../../../../scripts/net/NetMgr"), p = t("../../../../scripts/net/HttpConst"), h = t("../../../../scripts/models/vos/RoleBaseInfo"), d = t("../../../../scripts/models/RoleOtherInfo"), u = t("../../../../scripts/core/events/MessageCenter"), g = t("../../../../scripts/gui/uicomponents/Alert"), f = cc._decorator, m = f.ccclass, v = (f.property, 
function(t) {
s(e, t);
function e() {
return null !== t && t.apply(this, arguments) || this;
}
e.prototype.onLoad = function() {
this.type = 2;
this.turntable = a.getTable("kf_turntable");
t.prototype.onLoad.call(this);
};
e.prototype.start = function() {
this.xingyun.node.active = !0;
this.quanLabel.node.active = !0;
this.xingyunSprite.active = !0;
this.xingyun.string = r.getText(5890).replace(/\[1\]/, 100 - d.RoleOtherInfo.failnum);
var t = a.getItem(7534, "item"), e = r.getText(t.Name);
this.quanLabel.string = e + " 1/" + h.RoleBaseInfo.getItemNum(7534);
l.NetMgr.http.sendRequest(p.HttpConst.GET_LARGE_EXTRA, {
roleID: h.RoleBaseInfo.roleID,
turnType: this.type
});
};
e.prototype.addEventListeners = function() {
t.prototype.addEventListeners.call(this);
u.MessageCenter.on(p.HttpConst.GET_LARGE_EXTRA, this.onGetLargeExtra, this);
};
e.prototype.removeEventListeners = function() {
t.prototype.removeEventListeners.call(this);
u.MessageCenter.off(p.HttpConst.GET_LARGE_EXTRA, this.onGetLargeExtra, this);
};
e.prototype.onGetLargeExtra = function(t, e) {
if (1 == e.eRet) {
if (e.hasOwnProperty("Extratotalnum")) {
var o = a.getItem(7534, "item"), i = r.getText(o.Name);
this.quanLabel.string = i + " 1/" + h.RoleBaseInfo.getItemNum(7534);
}
if (e.hasOwnProperty("failnum")) {
d.RoleOtherInfo.failnum = e.failnum;
this.xingyun.string = r.getText(1 == this.type ? 4524 : 5890).replace(/\[1\]/, 100 - d.RoleOtherInfo.failnum);
}
} else 2 == e.eRet && g.default.show(r.getText(1093));
};
e.prototype.onSuccessCallback = function(t) {
if (t.hasOwnProperty("Extratotalnum")) {
var e = a.getItem(7534, "item"), o = r.getText(e.Name);
this.quanLabel.string = o + " 1/" + h.RoleBaseInfo.getItemNum(7534);
}
if (t.hasOwnProperty("failnum")) {
d.RoleOtherInfo.failnum = t.failnum;
this.xingyun.string = r.getText(5890).replace(/\[1\]/, 100 - d.RoleOtherInfo.failnum);
}
};
return n([ m ], e);
}(c.TurntableBase));
o.ChatTurntable = v;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/models/RoleOtherInfo": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../../scripts/net/HttpConst": void 0,
"../../../../scripts/net/NetMgr": void 0,
"../../specialUIBases/TurntableBase": "TurntableBase"
} ],