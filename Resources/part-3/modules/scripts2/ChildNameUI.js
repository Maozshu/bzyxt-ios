ChildNameUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "6eacb/gddlKeKX2GgMNp+9x", "ChildNameUI");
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
o.ChildNameUI = void 0;
var r = t("../../../scripts/gameconfigs/LangMgr"), a = t("../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../scripts/models/MarryModel"), l = t("../../../scripts/core/events/MessageCenter"), p = t("../../../scripts/utils/EvName"), h = t("../../../scripts/core/ui/mgrs/PopUpMgr"), d = t("../../../scripts/models/ChildrenModel"), u = t("../../../scripts/gui/uicomponents/Alert"), g = t("../../../scripts/models/RoleOtherInfo"), f = cc._decorator, m = f.ccclass, v = (f.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "marrySystem/NameAlert";
e.inputText = null;
e.button_b_1 = null;
e.titleLabel = null;
e.maxNameLength = 6;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.inputText = this.getPathByNode("Sprite/editbox").getComponent(cc.EditBox);
this.button_b_1 = this.getPathByNode("button_b_1");
this.addButtonListen(this.button_b_1, this, this.onTapCallBack);
this.titleLabel = this.getPathByNode("msg").getComponent(cc.Label);
};
e.prototype.start = function() {
var t = c.MarryModel.childData, e = parseInt(t.sex) > 0 ? 2136 : 2135;
this.titleLabel.string = r.getText(2089).replace(/\[1\]/, r.getText(e));
};
e.prototype.addEventListeners = function() {
l.MessageCenter.on(p.EvName.SET_CHILD_NAME_EVENT, this.onSetNameSuccess, this);
};
e.prototype.removeEventListeners = function() {
l.MessageCenter.off(p.EvName.SET_CHILD_NAME_EVENT, this.onSetNameSuccess, this);
};
e.prototype.onSetNameSuccess = function() {
h.PopUpMgr.removePopUp(this.node);
};
e.prototype.onTapCallBack = function() {
var t = this.inputText.string;
!/^[\u4E00-\u9FA50-9a-zA-Z]+$/.test(t) || t.length > this.maxNameLength ? u.default.show(r.getText("752")) : g.RoleOtherInfo.hasAllBadWords(t) ? u.default.show(r.getText("480")) : 0 == t.length ? u.default.show(r.getText("426")) : d.ChildrenModel.reqSetName(t);
};
return n([ m ], e);
}(a.UIComponent));
o.ChildNameUI = v;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/ChildrenModel": void 0,
"../../../scripts/models/MarryModel": void 0,
"../../../scripts/models/RoleOtherInfo": void 0,
"../../../scripts/utils/EvName": void 0
} ],