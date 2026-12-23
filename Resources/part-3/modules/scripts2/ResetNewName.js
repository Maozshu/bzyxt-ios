ResetNewName: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "15ff4+NVd5KO5ftJyOxfZHu", "ResetNewName");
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
o.ResetNewName = void 0;
var r = t("../../../scripts/gameconfigs/LangMgr"), a = t("../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../scripts/core/events/MessageCenter"), l = t("../../../scripts/utils/EvName"), p = t("../../../scripts/core/ui/mgrs/PopUpMgr"), h = t("../../../scripts/gui/uicomponents/Alert"), d = t("../../../scripts/models/InventoryModel"), u = t("../../../scripts/models/RoleOtherInfo"), g = cc._decorator.ccclass, f = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "itemsUI/rename";
e.editBox = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
var e = this.getPathByNode("PageBg/Button");
this.addButtonListen(e, this, this.onClick);
this.editBox = this.getPathByNode("PageBg/EditBox");
this.node.on(cc.Node.EventType.TOUCH_START, function() {
return !1;
}, this, !1);
};
e.prototype.addEventListeners = function() {
c.MessageCenter.on(l.EvName.SET_NEW_NAME_EVENT, this.onSetNameSuccess, this);
};
e.prototype.removeEventListeners = function() {
c.MessageCenter.off(l.EvName.SET_NEW_NAME_EVENT, this.onSetNameSuccess, this);
};
e.prototype.onClick = function() {
var t = this.editBox.getComponent(cc.EditBox).string;
t.length > 6 ? h.default.show(r.getText(752)) : /^[\u4E00-\u9FA50-9a-zA-Z]+$/.test(t) ? u.RoleOtherInfo.hasAllBadWords(t) ? h.default.show(r.getText("480")) : 0 == t.length ? h.default.show(r.getText("426")) : d.InventoryModel.reqResetNameItem(t) : h.default.show(r.getText("752"));
};
e.prototype.onSetNameSuccess = function() {
p.PopUpMgr.removePopUp(this.node);
};
return n([ g ], e);
}(a.UIComponent);
o.ResetNewName = f;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/InventoryModel": void 0,
"../../../scripts/models/RoleOtherInfo": void 0,
"../../../scripts/utils/EvName": void 0
} ],