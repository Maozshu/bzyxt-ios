SanGongNGUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "0fcfa5dVZRAp664FP6JYbOE", "SanGongNGUI");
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
o.SanGongNGUI = void 0;
var r = t("../../../../scripts/gameconfigs/LangMgr"), a = t("../../../../scripts/gameconfigs/CFMgr"), c = t("../../../../scripts/battlesystem/SkillTypes"), l = t("../../../../scripts/models/SkillTable"), p = t("../../../../scripts/gui/uicomponents/UIComponent"), h = t("../../../../scripts/models/SkillModel"), d = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), u = cc._decorator.ccclass, g = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "itemsUI/Sangong";
e.item = null;
e.content = null;
e.availableNg = [];
e.callback = null;
e.sv = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.item = this.getPathByNode("Item");
this.content = this.getPathByNode("PageBg/ScrollView/view/content");
this.sv = this.getPathByNode("PageBg/ScrollView");
this.addButtonListen(this.getPathByNode("back"), this, this.onBackBtn);
this.node.on(cc.Node.EventType.TOUCH_START, function() {
return !1;
}, this, !1);
};
e.prototype.start = function() {
this.callback = this.data.cb;
for (var t = l.SkillTable.getSkillsByType(c.NEIGONG), e = 0; e < t.length; ++e) {
var o = t[e];
if (!h.SkillModel.isSkillReplaced(o) && !this.isCycleLifeRetains(o)) {
var i = l.SkillTable.getSkillLevel(o);
8 != o && i > 1 && this.availableNg.push({
id: o,
lv: i
});
}
}
this.addItem();
};
e.prototype.isCycleLifeRetains = function(t) {
for (var e = l.SkillTable.cycleLifeRetains, o = 0; o < e.length; o++) if (t.toString() == e[o].toString()) return !0;
return !1;
};
e.prototype.onBackBtn = function() {
d.PopUpMgr.removePopUp(this.node);
};
e.prototype.addItem = function() {
this.sv.getComponent(cc.ScrollView).scrollToTop();
for (var t = 0; t < this.availableNg.length; t++) {
var e = cc.instantiate(this.item);
e.active = !0;
var o = e.getChildByName("ItemBg");
this.addButtonListen(e, this, this.onSelect, t);
var i = a.getItem(this.availableNg[t].id, "skill");
o.getChildByName("Label1").getComponent(cc.Label).string = r.getText(i.Name);
o.getChildByName("Label2").getComponent(cc.Label).string = r.getText(471) + this.availableNg[t].lv;
this.content.addChild(e);
}
};
e.prototype.onSelect = function(t) {
var e = t.node.tag1, o = this.availableNg[e];
this.callback(o);
d.PopUpMgr.removePopUp(this.node);
};
return n([ u ], e);
}(p.UIComponent);
o.SanGongNGUI = g;
cc._RF.pop();
}, {
"../../../../scripts/battlesystem/SkillTypes": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/models/SkillModel": void 0,
"../../../../scripts/models/SkillTable": void 0
} ],