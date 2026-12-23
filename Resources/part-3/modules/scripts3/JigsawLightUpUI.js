JigsawLightUpUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "47545v1E/JJ4qbF+9oGnlMV", "JigsawLightUpUI");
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
o.JigsawLightUpUI = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), c = t("../../../../scripts/utils/EvName"), p = t("../../../../scripts/core/events/MessageCenter"), l = t("../../../../scripts/gameconfigs/CFMgr"), h = t("../../../../scripts/gameconfigs/LangMgr"), u = t("../../../model3/JigsawModel"), d = t("../../../../scripts/models/vos/RoleBaseInfo"), g = t("../../../../scripts/mgrs/StoryDialogMgr"), m = cc._decorator, f = m.ccclass, y = m.property, v = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "activeUI/jigsaw/JigsawLightUpUI";
e.picLayout = null;
e.picItem = null;
e.selectNode = null;
e.icon2 = null;
e.num2 = null;
e.btnConfirmSelect1 = null;
e.selectPop = null;
e.btnConfirmSelect2 = null;
e.btnCancel = null;
e.btnBack = null;
e.endPop = null;
e.title = null;
e.btnConfirmEnd = null;
e.type = 1;
e.pics = [];
e.randomNum = 0;
e.randomMaxCount = 0;
e.randomCount = 1;
e.selectArr = [];
e.costId2 = 0;
e.previousLightPics = {};
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.picItem.removeFromParent(!1);
this.title = this.getPathByNode("UINode/endPop/title").getComponent(cc.Label);
this.num2 = this.getPathByNode("UINode/selectNode/num2").getComponent(cc.Label);
this.costId2 = l.getConstByID(556);
this.addButtonListen(this.btnConfirmEnd, this, this.onClickConfirmEnd);
this.addButtonListen(this.btnConfirmSelect1, this, this.onClickConfirmSelect1);
this.addButtonListen(this.btnConfirmSelect2, this, this.onClickConfirmSelect2);
this.addButtonListen(this.btnCancel, this, this.onClickCancel);
this.addButtonListen(this.btnBack, this, this.onClickBack);
1 == this.data && this.setPreviousLightPics();
2 == this.data && (this.picItem.getComponent(cc.Toggle).interactable = !0);
this.loadPics();
this.pics = this.picLayout.children;
this.randomNum = Math.min(u.JigsawModel.lightPicsOnce.length, 5);
this.setItemSprite(this.icon2, this.costId2);
this.num2.string = d.RoleBaseInfo.getItemNum(this.costId2).toString();
if (1 == this.data) {
this.randomMaxCount = Math.ceil(6);
this.schedule(this.setRandom, .5);
} else this.selectNode.active = !0;
};
e.prototype.setPreviousLightPics = function() {
var t = {};
Object.assign(t, u.JigsawModel.lightPics);
for (var e = u.JigsawModel.lightPicsOnce, o = 0; o < e.length; o++) {
t[e[o].toString()]--;
0 == t[e[o].toString()] && delete t[e[o].toString()];
}
Object.assign(this.previousLightPics, t);
};
e.prototype.addEventListeners = function() {
p.MessageCenter.on(c.EvName.JIGSAW_SPECIFY_LIGHT, this.onSpecifyLight, this);
};
e.prototype.removeEventListeners = function() {
p.MessageCenter.off(c.EvName.JIGSAW_SPECIFY_LIGHT, this.onSpecifyLight, this);
};
e.prototype.onSpecifyLight = function() {
this.showEnd();
};
e.prototype.loadPics = function() {
var t = l.getTable("anniversary_jigsaw_cell");
for (var e in t) if (t[e].group == u.JigsawModel.group) {
var o = cc.instantiate(this.picItem);
o.getComponent("JigsawPicItem").setData(parseInt(e));
this.picLayout.addChild(o);
(1 == this.data ? this.previousLightPics : u.JigsawModel.lightPics)[e] ? u.JigsawModel.setPic(o, "jigsaw_" + e, 0) : u.JigsawModel.setPic(o, "jigsaw_u" + u.JigsawModel.getPicIndexInGroup(parseInt(e)).toString(), 1);
o.getComponent(cc.Toggle).checkEvents[0].customEventData = e;
}
};
e.prototype.onToggle = function(t, e) {
var o = e;
if (t.isChecked) {
if (this.selectArr.length >= d.RoleBaseInfo.getItemNum(l.getConstByID(556))) {
t.isChecked = !1;
return;
}
this.selectArr.push(parseInt(o));
t.node.getChildByName("mask").active = !0;
if (u.JigsawModel.lightPics[o]) {
t.node.getChildByName("num").getComponent(cc.Label).string = 1..toString();
t.node.getChildByName("num").active = !0;
} else {
u.JigsawModel.setPic(t.node, "jigsaw_" + o, 0);
t.node.getChildByName("num").active = !1;
}
this.btnConfirmSelect1.active = !0;
} else {
this.selectArr.includes(parseInt(o)) && this.selectArr.splice(this.selectArr.indexOf(parseInt(o)), 1);
t.node.getChildByName("mask").active = !1;
t.node.getChildByName("num").active = !1;
u.JigsawModel.lightPics[o] || u.JigsawModel.setPic(t.node, "jigsaw_u" + u.JigsawModel.getPicIndexInGroup(parseInt(o)), 1);
0 == this.selectArr.length && (this.btnConfirmSelect1.active = !1);
}
this.num2.string = (d.RoleBaseInfo.getItemNum(this.costId2) - this.selectArr.length).toString();
};
e.prototype.getRandomIndexs = function() {
for (var t = {}, e = 0; e < this.randomNum; e++) {
var o = Math.floor(Math.random() * this.pics.length);
t[o.toString()] ? t[o.toString()]++ : t[o.toString()] = 1;
}
return t;
};
e.prototype.getLightIndexs = function() {
for (var t = {}, e = u.JigsawModel.lightPicsOnce, o = 0; o < e.length; o++) {
var i = u.JigsawModel.getPicIndexInGroup(e[o]) - 1;
t[i.toString()] ? t[i.toString()]++ : t[i.toString()] = 1;
}
return t;
};
e.prototype.setRandom = function() {
for (var t = this.randomCount == this.randomMaxCount ? this.getLightIndexs() : this.getRandomIndexs(), e = 0; e < this.pics.length; e++) if (!t[e.toString()]) {
var o = this.pics[e].getComponent("JigsawPicItem").data;
this.previousLightPics[o.toString()] > 0 ? u.JigsawModel.setPic(this.pics[e], "jigsaw_" + o.toString(), 0) : u.JigsawModel.setPic(this.pics[e], "jigsaw_u" + u.JigsawModel.getPicIndexInGroup(o).toString(), 1);
this.pics[e].getChildByName("num").active = !1;
this.pics[e].getChildByName("mask").active = !1;
}
for (var i in t) {
e = parseInt(i), o = this.pics[e].getComponent("JigsawPicItem").data;
u.JigsawModel.setPic(this.pics[e], "jigsaw_" + o.toString(), 0);
if (t[i] > 1) {
this.pics[e].getChildByName("num").getComponent(cc.Label).string = t[i].toString();
this.pics[e].getChildByName("num").active = !0;
} else this.pics[e].getChildByName("num").active = !1;
this.pics[e].getChildByName("mask").active = !0;
}
this.randomCount++;
if (this.randomCount > this.randomMaxCount) {
this.unschedule(this.setRandom);
this.showEnd();
}
};
e.prototype.showEnd = function() {
var t = h.getText(6007983).replace(/\[1\]/g, u.JigsawModel.lightPicsOnce.length.toString());
t = t.replace(/\[2\]/g, u.JigsawModel.lightPicsOnce.length.toString());
this.title.string = t;
this.endPop.active = !0;
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.picItem.destroy();
};
e.prototype.onClickBack = function() {
a.PopUpMgr.removePopUp(this.node);
};
e.prototype.onClickCancel = function() {
for (var t = 0; t < this.picLayout.children.length; t++) {
var e = this.picLayout.children[t];
e.getComponent(cc.Toggle).isChecked = !1;
e.getChildByName("mask").active = !1;
e.getChildByName("num").active = !1;
var o = e.getComponent(cc.Toggle).checkEvents[0].customEventData;
u.JigsawModel.lightPics[o] || u.JigsawModel.setPic(e, "jigsaw_u" + u.JigsawModel.getPicIndexInGroup(parseInt(o)), 1);
}
this.selectArr = [];
this.selectPop.active = !1;
this.num2.string = d.RoleBaseInfo.getItemNum(this.costId2).toString();
};
e.prototype.onClickConfirmSelect2 = function() {
this.selectPop.active = !1;
u.JigsawModel.specifyLightCell(this.selectArr);
};
e.prototype.onClickConfirmSelect1 = function() {
this.btnConfirmSelect1.active = !1;
this.selectPop.active = !0;
};
e.prototype.onClickConfirmEnd = function() {
u.JigsawModel.rewardArray && Object.keys(u.JigsawModel.rewardArray).length > 0 && g.default.addShowRewardUI1(u.JigsawModel.rewardArray);
a.PopUpMgr.removePopUp(this.node);
};
n([ y(cc.Node) ], e.prototype, "picLayout", void 0);
n([ y(cc.Node) ], e.prototype, "picItem", void 0);
n([ y(cc.Node) ], e.prototype, "selectNode", void 0);
n([ y(cc.Node) ], e.prototype, "icon2", void 0);
n([ y(cc.Node) ], e.prototype, "btnConfirmSelect1", void 0);
n([ y(cc.Node) ], e.prototype, "selectPop", void 0);
n([ y(cc.Node) ], e.prototype, "btnConfirmSelect2", void 0);
n([ y(cc.Node) ], e.prototype, "btnCancel", void 0);
n([ y(cc.Node) ], e.prototype, "btnBack", void 0);
n([ y(cc.Node) ], e.prototype, "endPop", void 0);
n([ y(cc.Node) ], e.prototype, "btnConfirmEnd", void 0);
return n([ f ], e);
}(r.UIComponent);
o.JigsawLightUpUI = v;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/StoryDialogMgr": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../model3/JigsawModel": "JigsawModel"
} ],