BaozouTurntable: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "01861p1s6BAkpO24+eKZON+", "BaozouTurntable");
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
o.BaozouTurntable = void 0;
var r = t("../specialUIBases/TurntableBase"), a = t("../../../scripts/gameconfigs/CFMgr"), c = t("../../../scripts/gameconfigs/LangMgr"), l = t("../../../scripts/models/RoleOtherInfo"), p = t("../../../scripts/models/vos/RoleBaseInfo"), h = t("../../../scripts/gui/uicomponents/Alert"), d = t("../../../scripts/net/NetMgr"), u = t("../../../scripts/net/HttpConst"), g = t("../../../scripts/core/events/MessageCenter"), f = cc._decorator, m = f.ccclass, v = (f.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.item = 0;
return e;
}
e.prototype.onLoad = function() {
this.type = 1;
this.turntable = a.getTable("turntable");
t.prototype.onLoad.call(this);
};
e.prototype.start = function() {
this.drawTimes.node.active = !0;
this.quanLabel.node.active = !0;
this.xingyun.node.active = !0;
this.xingyunSprite.active = !0;
this.item = a.getConstByID(196);
var t = a.getItem(this.item, "item"), e = c.getText(t.Name);
this.drawTimes.string = c.getText(4470).replace(/\[1\]/, l.RoleOtherInfo.Extratotalnum);
this.quanLabel.string = e + " 1/" + p.RoleBaseInfo.getItemNum(this.item);
this.xingyun.string = c.getText(4524).replace(/\[1\]/, 100 - l.RoleOtherInfo.failnum);
d.NetMgr.http.sendRequest(u.HttpConst.GET_LARGE_EXTRA, {
roleID: p.RoleBaseInfo.roleID,
turnType: this.type
});
};
e.prototype.addEventListeners = function() {
t.prototype.addEventListeners.call(this);
g.MessageCenter.on(u.HttpConst.GET_LARGE_EXTRA, this.onGetLarge, this);
};
e.prototype.removeEventListeners = function() {
t.prototype.removeEventListeners.call(this);
g.MessageCenter.off(u.HttpConst.GET_LARGE_EXTRA, this.onGetLarge, this);
};
e.prototype.onGetLarge = function(t, e) {
1 == e.eRet ? this.onSuccessCallback(e) : 2 == e.eRet && h.default.show(c.getText(1093));
};
e.prototype.onSuccessCallback = function(t) {
if (t.hasOwnProperty("Extratotalnum")) {
l.RoleOtherInfo.Extratotalnum = t.Extratotalnum;
var e = a.getItem(this.item, "item"), o = c.getText(e.Name);
this.drawTimes.string = c.getText(4470).replace(/\[1\]/, l.RoleOtherInfo.Extratotalnum);
this.quanLabel.string = o + " 1/" + p.RoleBaseInfo.getItemNum(this.item);
}
if (t.hasOwnProperty("failnum")) {
l.RoleOtherInfo.failnum = t.failnum;
this.xingyun.string = c.getText(4524).replace(/\[1\]/, 100 - l.RoleOtherInfo.failnum);
}
};
e.prototype.onTipBtn = function() {
h.default.show(c.getText(4431));
};
return n([ m ], e);
}(r.TurntableBase));
o.BaozouTurntable = v;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/models/RoleOtherInfo": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/net/HttpConst": void 0,
"../../../scripts/net/NetMgr": void 0,
"../specialUIBases/TurntableBase": "TurntableBase"
} ],