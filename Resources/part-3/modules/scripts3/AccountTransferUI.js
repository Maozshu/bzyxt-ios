AccountTransferUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "45ce8HEFvpNVpatEQXx3LjN", "AccountTransferUI");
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
o.AccountTransferUI = void 0;
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/models/RoleOtherInfo"), p = t("../../../scripts/net/NetMgr"), l = t("../../../scripts/net/HttpConst"), h = t("../../../scripts/core/events/MessageCenter"), u = t("../../../scripts/gui/uicomponents/Alert"), d = t("../../../scripts/mgrs/LoginMgr"), g = t("../../../scripts/gui/uicomponents/Screenshot"), m = cc._decorator, f = m.ccclass, y = (m.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.fromP = null;
e.toP = null;
e.codeLabel = null;
e.copyBtn = null;
e.editBox = null;
e.code = "";
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.fromP = this.getPathByNode("fromPage");
this.toP = this.getPathByNode("toPage");
var e = this.getPathByNode("fromPage/copyBtn");
this.addButtonListen(e, this, this.onClickCopyBtn);
var o = this.getPathByNode("toPage/bindBtn");
this.addButtonListen(o, this, this.onClickBindBtn);
this.codeLabel = this.getPathByNode("fromPage/inviteCode").getComponent(cc.Label);
this.editBox = this.getPathByNode("toPage/editBox").getComponent(cc.EditBox);
this.code = c.RoleOtherInfo.transferCode;
var i = this.code.length > 0;
this.fromP.active = i;
this.toP.active = !i;
i && (this.codeLabel.string = this.code);
};
e.prototype.addEventListeners = function() {
h.MessageCenter.on(l.HttpConst.BIND_HUAWEI_ACCOUNT, this.onBindCallback, this);
};
e.prototype.removeEventListeners = function() {
h.MessageCenter.off(l.HttpConst.BIND_HUAWEI_ACCOUNT, this.onBindCallback, this);
};
e.prototype.onBindCallback = function(t, e) {
1 == e.eRet ? u.default.show(a.getText(6000804), [ {
name: a.getText(6000805),
flag: 0
} ], function() {
d.LoginMgr.relogin();
}, void 0, !1) : u.default.show(a.getText(6000806));
};
e.prototype.onClickCopyBtn = function() {
u.default.show(a.getText(6000270));
g.Screenshot.copyToClipBoard(this.code);
};
e.prototype.onClickBindBtn = function() {
var t = this;
u.default.show(a.getText(6000807), [ {
name: a.getText("332"),
flag: 0
}, {
name: a.getText("333"),
flag: 1
} ], function(e) {
if (0 == e) {
var o = t.editBox.string;
p.NetMgr.http.sendReqWithMask(l.HttpConst.BIND_HUAWEI_ACCOUNT, {
code: o
});
}
});
};
return n([ f ], e);
}(r.UIComponent));
o.AccountTransferUI = y;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/Screenshot": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/LoginMgr": void 0,
"../../../scripts/models/RoleOtherInfo": void 0,
"../../../scripts/net/HttpConst": void 0,
"../../../scripts/net/NetMgr": void 0
} ],