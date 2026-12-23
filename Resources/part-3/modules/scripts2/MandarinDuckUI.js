MandarinDuckUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "bfae9blPaJMcYE/C/WBHQsj", "MandarinDuckUI");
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
o.MandarinDuckUI = void 0;
var r = t("../../../../scripts/gameconfigs/CFMgr"), a = t("../../../../scripts/gameconfigs/LangMgr"), c = t("../../../../scripts/gameconfigs/GlobalData"), l = t("../../../../scripts/gui/uicomponents/UIComponent"), p = t("../../../../scripts/models/vos/RoleBaseInfo"), h = t("../../../../scripts/gui/uicomponents/Alert"), d = cc._decorator.ccclass, u = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "marrySystem/MandarinDuckUI";
e.marryNpcData = null;
e.container = null;
e.tipBtn = null;
e.MandarinDuckOptionUI = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.marryNpcData = [];
this.container = this.getPathByNode("scrollview/view/content");
this.tipBtn = this.getPathByNode("sprite/button");
this.MandarinDuckOptionUI = this.getPathByNode("MandarinDuckOptionUI");
this.addButtonListen(this.tipBtn, this, this.onClickTip);
};
e.prototype.start = function() {
this.getMandarinDuckData();
this.showListItems();
};
e.prototype.getMandarinDuckData = function() {
var t = r.getTable("propose");
for (var e in t) {
var o = r.getItem(e, "npc");
if (o.sex != p.RoleBaseInfo.sexState) {
if (2 == p.RoleBaseInfo.sexState && 1 != o.sex) continue;
if (2 == p.RoleBaseInfo.sexState && 0 == o.sex) continue;
if (1263 == o.NpcID && 2 == p.RoleBaseInfo.sexState) continue;
var i = {
NpcID: o.NpcID,
ModelID: o.ModelID,
NpcName: o.NpcName,
skillLevel: this.getSkillLevelName(o),
Description: o.Description,
NPC_message: t[e].NPC_message,
MarryNpcId: 1
};
this.marryNpcData.push(i);
}
}
};
e.prototype.getSkillLevelName = function(t) {
var e = t.jineng[1];
t.qinggong[1] > e && (e = t.qinggong[1]);
t.neigong[1] > e && (e = t.neigong[1]);
e > c.maxSkillLevel && (e = c.maxSkillLevel);
return r.getSkillLvData(e).SkillEvaluate;
};
e.prototype.showListItems = function() {
for (var t = 0; t < this.marryNpcData.length; t++) {
var e = cc.instantiate(this.MandarinDuckOptionUI);
e.active = !0;
this.container.addChild(e);
e.addComponent("MandarinDuckCell").setData(this.marryNpcData[t]);
}
};
e.prototype.onClickTip = function() {
h.default.show(a.getText("4897"));
};
return n([ d ], e);
}(l.UIComponent);
o.MandarinDuckUI = u;
cc._RF.pop();
}, {
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/GlobalData": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0
} ],