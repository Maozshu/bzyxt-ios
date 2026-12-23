MultiPlayerTipInfo: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "ef764eAXapO0pONsWYTQbFd", "MultiPlayerTipInfo");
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
o.MultiPlayerTipInfo = void 0;
var r = t("../../../scripts/gui/uiComSCript/RoleInfoUI"), a = t("../../../scripts/models/MultiPlayerModel"), c = t("../../../scripts/core/ui/mgrs/PopUpMgr"), l = t("../../../scripts/net/Net"), p = cc._decorator.ccclass, h = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.curType = 0;
e.showPower = !0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.curType = 4;
this.backBtn.active = !1;
};
e.prototype.setBtns = function(t, e) {
this.setData(t);
this.curType = e;
this.setBtnsTitle([ 1467, 3373 ]);
};
e.prototype.onBtn0 = function() {
c.PopUpMgr.removePopUp(this.node);
var t = l.Net.getMessageEnumValue("Answer");
a.MultiPlayerModel.reqIsAcceptPk(t.Agree, this.roleInfo.ohterInfo.id, this.curType);
};
e.prototype.onBtn1 = function() {
c.PopUpMgr.removePopUp(this.node);
var t = l.Net.getMessageEnumValue("Answer");
a.MultiPlayerModel.reqIsAcceptPk(t.Refuse, this.roleInfo.ohterInfo.id, this.curType);
};
return n([ p ], e);
}(r.RoleInfoUI);
o.MultiPlayerTipInfo = h;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gui/uiComSCript/RoleInfoUI": void 0,
"../../../scripts/models/MultiPlayerModel": void 0,
"../../../scripts/net/Net": void 0
} ],