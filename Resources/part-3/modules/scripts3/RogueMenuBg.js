RogueMenuBg: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "fea9cJgdYVAR6DPaNdDvaLe", "RogueMenuBg");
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
var r = t("../../../../scripts/core/events/MessageCenter"), a = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), c = t("../../../../scripts/gui/uicomponents/UIComponent"), p = t("../../../../scripts/mgrs/BundleMgr"), l = t("../../../../scripts/utils/EvName"), h = t("../../../model3/RogueRoleModel"), u = cc._decorator, d = u.ccclass, g = (u.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabname = "rogue/home/RogueMenuBg";
e.curIdx = 0;
e.container = null;
e.checkMark = null;
e.btns = [];
e.curSc = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
for (var e = 0; e < 4; e++) {
var o = this.getPathByNode("Bg/btnBox/btn_" + e);
this.btns.push(o);
this.addButtonListen(o, this, this.onClickBtn, e);
}
this.checkMark = this.getPathByNode("Bg/btnBox/btnBg");
this.container = this.getPathByNode("Bg/container");
this.btns[1].getChildByName("TipIcon").active = h.RogueRoleModel.checkNewTipBtn("item");
this.btns[2].getChildByName("TipIcon").active = h.RogueRoleModel.checkNewTipBtn("skill");
};
e.prototype.start = function() {
this.changeToPage(this.curIdx);
};
e.prototype.setData = function(t) {
this.data = t;
t.hasOwnProperty("main") && (this.curIdx = t.main);
};
e.prototype.addEventListeners = function() {
r.MessageCenter.on(l.EvName.SHOW_NEW_ITEMS, this.onUpdateNewTags, this);
};
e.prototype.removeEventListeners = function() {
r.MessageCenter.off(l.EvName.SHOW_NEW_ITEMS, this.onUpdateNewTags, this);
};
e.prototype.onUpdateNewTags = function() {
this.btns[1].getChildByName("TipIcon").active = h.RogueRoleModel.checkNewTipBtn("item");
this.btns[2].getChildByName("TipIcon").active = h.RogueRoleModel.checkNewTipBtn("skill");
};
e.prototype.onClickBtn = function(t) {
var e = t.node.tag1;
e != this.curIdx && this.changeToPage(e);
};
e.prototype.changeToPage = function(t) {
var e, o = this;
this.curIdx = t;
if (3 != t) {
var i = this.checkMark.getPosition(), s = this.btns[t];
s.getChildByName("TipIcon").active = !1;
i.x = s.x;
this.checkMark.setPosition(i);
var n = "", r = "";
switch (t) {
case 0:
n = "RoguePropertyUI";
r = "property";
break;

case 1:
n = "RogueItemUI";
r = "item";
h.RogueRoleModel.setBtnChecked("item");
break;

case 2:
n = "RogueSkillUI";
r = "skill";
h.RogueRoleModel.setBtnChecked("skill");
break;

default:
cc.log("Rogue Clicked wrong! --Akasaka");
}
if (n) {
h.RogueRoleModel.setBtnChecked(r);
p.default.prefabs.load("rogue/home/" + n, cc.Prefab, function(t, e) {
var i;
null === (i = o.curSc) || void 0 === i || i.callOnClose();
var s = cc.instantiate(e), r = s.addComponent(n);
o.container.destroyAllChildren();
o.container.addChild(s);
o.data && r.setData(o.data);
o.curSc = r;
});
}
} else {
null === (e = this.curSc) || void 0 === e || e.callOnClose();
a.PopUpMgr.removePopUp(this.node);
}
};
return n([ d ], e);
}(c.UIComponent));
o.default = g;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/BundleMgr": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../model3/RogueRoleModel": "RogueRoleModel"
} ],