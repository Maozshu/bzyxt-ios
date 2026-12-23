SectIntroductionUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "6da89o90HlMhJr0+xkkjv/z", "SectIntroductionUI");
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
o.SectIntroductionUI = void 0;
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/gameconfigs/CFMgr"), c = t("../../../scripts/gameconfigs/LangMgr"), p = t("../../../scripts/core/ui/mgrs/PopUpMgr"), l = t("../../../scripts/mgrs/BundleMgr"), h = t("../../../scripts/mgrs/LayerMgr"), u = t("../../../scripts/models/SchoolModel"), d = t("../../../scripts/core/events/MessageCenter"), g = t("../../../scripts/utils/EvName"), m = t("../../../scripts/mgrs/GSceneMgr"), f = cc._decorator, y = f.ccclass, v = f.property, _ = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "sectHandbook/SectIntroductionUI";
e.btnClose = null;
e.nameLabel = null;
e.icon = null;
e.btnEvaluate = null;
e.des = null;
e.chief = null;
e.layout = null;
e.item = null;
e.skillInfo = null;
e.btnSkillTree = null;
e.btnBack = null;
e.btnNext = null;
e.btnGo = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.item.removeFromParent(!1);
this.nameLabel = this.getPathByNode("bg/nameBg/name").getComponent(cc.Label);
this.des = this.getPathByNode("bg/des").getComponent(cc.Label);
this.chief = this.getPathByNode("bg/chief").getComponent(cc.Label);
this.skillInfo = this.getPathByNode("bg/skillInfo").getComponent(cc.Label);
this.addButtonListen(this.btnClose, this, this.onClickClose);
this.addButtonListen(this.btnEvaluate, this, this.onClickEvaluate);
this.addButtonListen(this.btnSkillTree, this, this.onClickSkillTree);
this.addButtonListen(this.btnBack, this, this.onClickBack);
this.addButtonListen(this.btnNext, this, this.onClickNext);
this.addButtonListen(this.btnGo, this, this.onClickGo);
var e = a.getItem(this.data, "sectmanual");
this.nameLabel.string = c.getText([ 6004640, 6004641, 6004642, 6004643, 6004644, 6004645, 6004646, 6004647 ][this.data - 1]);
this.setSpriteFrame(this.icon, "ui/secctInfo/" + e.picture);
this.des.string = c.getText(e.introduction);
this.chief.string = this.getChief();
this.skillInfo.string = this.getSkillInfo();
u.SchoolModel.reqSchoolRank(this.data);
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.item.destroy();
};
e.prototype.addEventListeners = function() {
d.MessageCenter.on(g.EvName.GOT_RANK_LIST, this.onGetRankList, this);
};
e.prototype.removeEventListeners = function() {
d.MessageCenter.off(g.EvName.GOT_RANK_LIST, this.onGetRankList, this);
};
e.prototype.loadItems = function() {
this.layout.destroyAllChildren();
for (var t = 0; t < 4; t++) {
var e = cc.instantiate(this.item);
e.getComponent("SectIntroductionItem").setData(this.data, t, this.rankList);
this.layout.addChild(e);
}
};
e.prototype.onGetRankList = function(t, e) {
this.rankList = e.rankList;
this.loadItems();
};
e.prototype.onClickGo = function() {
var t = a.getItem(this.data, "sectmanual");
l.default.prefabs.load("taskUI/TaskMapAnim", cc.Prefab, function(e, o) {
if (e) {
cc.log(e);
m.GSceneMgr.go2Scene(t.map);
} else {
var i = cc.instantiate(o);
i.addComponent("TaskMapAnim").setData(t.roadAni, function() {
m.GSceneMgr.go2Scene(t.map);
p.PopUpMgr.cleanup();
});
p.PopUpMgr.addPopUp(i);
}
});
};
e.prototype.onClickNext = function() {
var t = this;
l.default.prefabs.load("sectHandbook/SectTeacherUI", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
i.getComponent("SectTeacherUI").setData(t.data);
p.PopUpMgr.addPopUp(i);
});
};
e.prototype.onClickBack = function() {
p.PopUpMgr.removePopUp(this.node);
};
e.prototype.onClickSkillTree = function() {
var t = this;
l.default.prefabs.load("menpai/SkillTreeUI", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
i.getComponent("SkillTreeUI").setData(t.data);
p.PopUpMgr.addPopUp(i);
});
};
e.prototype.getSkillInfo = function() {
var t = "", e = a.getTable("skill_tree"), o = "", i = "", s = "", n = "";
for (var r in e) {
var p = e[r];
if (p.sect == this.data) if (1 == p.skilltype && 0 == p.preskill.length) {
var l = a.getItem(p.skillid, "skill");
o.length > 0 && (o += "，");
o += c.getText(l.Name);
} else if (3 == p.skilltype) {
l = a.getItem(p.skillid, "skill");
i += c.getText(l.Name);
} else if (4 == p.skilltype) {
l = a.getItem(p.skillid, "skill");
s += c.getText(l.Name);
} else if (2 == p.skilltype) {
l = a.getItem(p.skillid, "skill");
n += c.getText(l.Name);
}
}
t += c.getText(6004663) + o + "\n";
t += c.getText(6004664) + i + "\n";
return (t += c.getText(6004665) + s + "\n") + (c.getText(6004666) + n);
};
e.prototype.getChief = function() {
var t = a.getTable("master"), e = 0;
for (var o in t) if (t[o].Menpai == this.data && t[o].graduatetask1 > 0) {
e = t[o].NPCID;
break;
}
var i = a.getItem(e, "npc");
return c.getText(i.NpcName);
};
e.prototype.onClickEvaluate = function() {
var t = this;
l.default.prefabs.load("menpai/Forum", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
i.addComponent("Forum").setSchool(t.data);
i.getComponent("Forum").isFromSectIntroduction = !0;
p.PopUpMgr.addPopUp(i, h.LayerMgr.popUpLayer);
});
};
e.prototype.onClickClose = function() {
p.PopUpMgr.removePopUp(this.node);
};
n([ v(cc.Node) ], e.prototype, "btnClose", void 0);
n([ v(cc.Node) ], e.prototype, "icon", void 0);
n([ v(cc.Node) ], e.prototype, "btnEvaluate", void 0);
n([ v(cc.Node) ], e.prototype, "layout", void 0);
n([ v(cc.Node) ], e.prototype, "item", void 0);
n([ v(cc.Node) ], e.prototype, "btnSkillTree", void 0);
n([ v(cc.Node) ], e.prototype, "btnBack", void 0);
n([ v(cc.Node) ], e.prototype, "btnNext", void 0);
n([ v(cc.Node) ], e.prototype, "btnGo", void 0);
return n([ y ], e);
}(r.UIComponent);
o.SectIntroductionUI = _;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/GSceneMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/models/SchoolModel": void 0,
"../../../scripts/utils/EvName": void 0
} ],