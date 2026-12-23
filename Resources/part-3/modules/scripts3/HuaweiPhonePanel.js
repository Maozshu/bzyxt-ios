HuaweiPhonePanel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "524d3Kq7e9HuLLqy7Aw1k1i", "HuaweiPhonePanel");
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
o.HuaweiPhonePanel = void 0;
var r = t("../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../scripts/gui/uicomponents/Alert"), c = t("../../../scripts/gui/uicomponents/UIComponent"), p = t("../../../scripts/gameconfigs/LangMgr"), l = t("../../../scripts/models/vos/RoleBaseInfo"), h = t("../../../scripts/mgrs/LoginMgr"), u = t("../../../scripts/models/LoginModel"), d = cc._decorator, g = d.ccclass, m = (d.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.comfireBtn = null;
e.backBtn = null;
e.inputNode = null;
e.reInputNode = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.comfireBtn = this.getPathByNode("bg/ConfirmBtn");
this.addButtonListen(this.comfireBtn, this, this.onComfireBtn);
this.backBtn = this.getPathByNode("bg/backBtn");
this.addButtonListen(this.backBtn, this, this.onBackBtn);
this.inputNode = this.getPathByNode("bg/inputNode/inputEditBox");
this.reInputNode = this.getPathByNode("bg/reInputNode/reInputEditBox");
};
e.prototype.start = function() {};
e.prototype.onComfireBtn = function() {
r.PopUpMgr.removePopUp(this.node);
var t = this.inputNode.getComponent(cc.EditBox).string, e = this.reInputNode.getComponent(cc.EditBox).string;
if (1 != parseInt(cc.sys.localStorage.getItem("huaweiPhone" + l.RoleBaseInfo.roleID))) {
if (t == e) {
var o = t;
1 == h.LoginMgr.isCell(o) ? u.loginModel.reqHuaweiPhone(o) : a.default.show(p.getText("8954"));
} else a.default.show(p.getText("8955"));
cc.assetManager.getBundle("accountTransferBundle").release("HuaweiPhonePanel", cc.Prefab);
} else a.default.show(p.getText("8953"));
};
e.prototype.onBackBtn = function() {
r.PopUpMgr.removePopUp(this.node);
cc.assetManager.getBundle("accountTransferBundle").release("HuaweiPhonePanel", cc.Prefab);
};
return n([ g ], e);
}(c.UIComponent));
o.HuaweiPhonePanel = m;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/LoginMgr": void 0,
"../../../scripts/models/LoginModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0
} ],