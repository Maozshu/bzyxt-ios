SkinViewUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "7acca6wpiVMcaDuddHBiJuq", "SkinViewUI");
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
o.SkinViewUI = void 0;
var r = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../../scripts/gameconfigs/LangMgr"), p = t("../../../../scripts/gameconfigs/CFMgr"), l = t("../../../../scripts/battlesystem/SkillTypes"), h = t("../../../../scripts/mgrs/TimeMgr"), u = cc._decorator, d = u.ccclass, g = u.property, m = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "skillsUI/skinView/SkinViewUI";
e.btnBack = null;
e.skillContent = null;
e.skillToggle = null;
e.skinContent = null;
e.skinItem = null;
e.btnSelectType = null;
e.typeNode = null;
e.btnTypes = [];
e.btnAll = null;
e.typeLabel = null;
e.type = 0;
e.skill = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.skillToggle.removeFromParent(!1);
this.skinItem.removeFromParent(!1);
this.typeLabel = this.getPathByNode("safeArea/btnSelectType/type").getComponent(cc.Label);
this.addButtonListen(this.btnBack, this, this.onClickBack);
this.addButtonListen(this.btnSelectType, this, this.onClickSelectType);
this.addButtonListen(this.typeNode, this, this.onClickTypeNode);
this.addButtonListen(this.btnAll, this, this.onClickType, 0);
for (var e = [ l.FIST, l.BLADE, l.STICK, l.SWORD, l.WHIP, l.HIDDEN_WEAPON, l.QINGONG, l.NEIGONG ], o = 0; o < this.btnTypes.length; o++) this.addButtonListen(this.btnTypes[o], this, this.onClickType, e[o]);
this.loadSkills(this.data);
this.loadSkins();
this.setTypeLabel();
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.skillToggle.removeFromParent(!1);
this.skinItem.removeFromParent(!1);
};
e.prototype.checkEvent = function(t) {
this.skill = parseInt(t.checkEvents[0].customEventData);
this.loadSkins();
};
e.prototype.getTypeName = function() {
var t = 0;
switch (this.type) {
case 0:
t = 6002394;
break;

case l.FIST:
t = 6002395;
break;

case l.BLADE:
t = 6002396;
break;

case l.STICK:
t = 6002398;
break;

case l.SWORD:
t = 6002397;
break;

case l.WHIP:
t = 6002400;
break;

case l.HIDDEN_WEAPON:
t = 6002399;
break;

case l.QINGONG:
t = 6002401;
break;

case l.NEIGONG:
t = 6002402;
}
return c.getText(t);
};
e.prototype.setTypeLabel = function() {
this.typeLabel.string = this.getTypeName();
};
e.prototype.onClickType = function(t) {
this.type = t.node.tag1;
this.loadSkills();
this.loadSkins();
this.typeNode.active = !1;
this.setTypeLabel();
};
e.prototype.onClickTypeNode = function() {
this.typeNode.active = !1;
};
e.prototype.onClickSelectType = function() {
this.typeNode.active = !this.typeNode.active;
};
e.prototype.loadSkins = function() {
this.skinContent.removeAllChildren();
var t = p.getTable("skillskin");
for (var e in t) {
var o = t[e], i = !0;
o.hasOwnProperty("show") && (i = o.show > 0);
if (i && o.skill == this.skill) {
var s = cc.instantiate(this.skinItem);
s.getComponent("SkinItem").setData(parseInt(e));
this.skinContent.addChild(s);
}
}
};
e.prototype.getSkills = function() {
var t = [], e = p.getTable("skillskin");
for (var o in e) {
var i = e[o], s = !0;
i.hasOwnProperty("show") && (s = i.show > 0);
if (s) {
var n = i.skill, r = p.getItem(n, "skill");
this.type > 0 && this.type != r.Type || (0 == i.open_time || h.TimeMgr.getSTimestamp() > i.open_time) && (t.includes(n) || t.push(n));
}
}
return t;
};
e.prototype.loadSkills = function(t) {
void 0 === t && (t = 0);
this.skillContent.removeAllChildren();
var e = this.getSkills();
t > 0 ? this.skill = t : e.length > 0 && (this.skill = e[0]);
for (var o = 0; o < e.length; o++) {
var i = e[o], s = p.getItem(i, "skill"), n = cc.instantiate(this.skillToggle);
n.getComponentInChildren(cc.Label).string = c.getText(s.Name);
n.getComponent(cc.Toggle).checkEvents[0].customEventData = i.toString();
n.getComponent(cc.Toggle).isChecked = i == this.skill;
this.skillContent.addChild(n);
}
};
e.prototype.onClickBack = function() {
r.PopUpMgr.removePopUp(this.node);
};
n([ g(cc.Node) ], e.prototype, "btnBack", void 0);
n([ g(cc.Node) ], e.prototype, "skillContent", void 0);
n([ g(cc.Node) ], e.prototype, "skillToggle", void 0);
n([ g(cc.Node) ], e.prototype, "skinContent", void 0);
n([ g(cc.Node) ], e.prototype, "skinItem", void 0);
n([ g(cc.Node) ], e.prototype, "btnSelectType", void 0);
n([ g(cc.Node) ], e.prototype, "typeNode", void 0);
n([ g([ cc.Node ]) ], e.prototype, "btnTypes", void 0);
n([ g(cc.Node) ], e.prototype, "btnAll", void 0);
return n([ d ], e);
}(a.UIComponent);
o.SkinViewUI = m;
cc._RF.pop();
}, {
"../../../../scripts/battlesystem/SkillTypes": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/TimeMgr": void 0
} ],