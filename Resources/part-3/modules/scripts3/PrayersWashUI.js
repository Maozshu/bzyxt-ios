PrayersWashUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "0847d9JeH1AnaQpR3trAa0G", "PrayersWashUI");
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
o.PrayersWashUI = void 0;
var r = t("../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../scripts/gui/uicomponents/Alert"), c = t("../../../scripts/gui/uicomponents/UIComponent"), p = t("../../../scripts/gameconfigs/LangMgr"), l = t("../../../scripts/gameconfigs/CFMgr"), h = t("../../../scripts/models/SkillTable"), u = t("../../../scripts/models/EquipWashModel"), d = cc._decorator, g = d.ccclass, m = (d.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.content = null;
e.itemTemplate = null;
e.EnterBtn = null;
e.CancelBtn = null;
e.prefabName = "comUI/tanchuang/PrayersWashUI";
e.curIndex = -1;
e.otherAttList = null;
e.skillHelper = null;
e.washType = 0;
e.array = [];
e.curObj = null;
e.selectWashType = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.content = this.getPathByNode("PageBg/scrollview/view/content");
this.itemTemplate = this.getPathByNode("PageBg/scrollview/view/content/Toggle");
this.EnterBtn = this.getPathByNode("PageBg/EnterBtn");
this.addButtonListen(this.EnterBtn, this, this.onTapCallBack);
this.CancelBtn = this.getPathByNode("PageBg/BtnCancel");
this.addButtonListen(this.CancelBtn, this, this.onBackBtn);
this.itemTemplate.removeFromParent(!1);
};
e.prototype.start = function() {
var t = l.getItem(this.curObj.eqData.itemId, "item");
if (t) {
var e = l.getItem(0, "skill_radom"), o = l.getItem(t.WeaponType, "skill_radom");
if (o) {
var i = [];
Array.prototype.push.apply(i, Array.from(new Set(o.Name)));
Array.prototype.push.apply(i, Array.from(new Set(e.Name)));
for (var s = 0; s < i.length; s++) {
var n = i[s];
i[s] = Number(n);
(u = l.getItem(n, "skill")) && u.Replace && (i[s] = Number(u.Replace));
}
this.otherAttList = Array.from(new Set(i));
this.otherAttList.sort(function(t, e) {
return t - e;
});
for (var r = 0; r < this.otherAttList.length; r++) {
var a = this.otherAttList[r], c = cc.instantiate(this.itemTemplate);
c.active = !0;
var u = l.getItem(a, "skill"), d = !1;
h.SkillTable.dic[a] && (d = !0);
var g = p.getText(u.Name);
d && (g += p.getText(6015384));
c.getChildByName("Label").getComponent(cc.Label).string = g;
this.addButtonListen(c, this, this.onSelected, a);
this.content.addChild(c);
}
}
}
};
e.prototype.setData = function(t, e, o, i) {
this.curObj = t;
this.washType = e;
this.selectWashType = o;
this.array = i;
};
e.prototype.onSelected = function(t) {
var e = t.node.tag1;
this.curIndex = parseInt(e);
};
e.prototype.onTapCallBack = function() {
if (this.curIndex > -1) {
u.EquipWashModel.reqEquipWash(this.curObj.ID, this.washType, this.array, this.selectWashType + 1, this.curIndex);
r.PopUpMgr.removePopUp(this.node);
} else a.default.show(p.getText("6015383"));
};
e.prototype.onBackBtn = function() {
r.PopUpMgr.removePopUp(this.node);
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.itemTemplate.destroy();
};
return n([ g ], e);
}(c.UIComponent));
o.PrayersWashUI = m;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/EquipWashModel": void 0,
"../../../scripts/models/SkillTable": void 0
} ],