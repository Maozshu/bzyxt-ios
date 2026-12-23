DialogActionUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "b04e5Egp2dHtbIwqACE10pg", "DialogActionUI");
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
o.DialogActionUI = void 0;
var r = t("../../../scripts/gameconfigs/LangMgr"), a = t("../../../scripts/gameconfigs/CFMgr"), c = t("../../../scripts/utils/MadUtils"), l = t("../../../scripts/mgrs/BundleMgr"), p = t("../../../scripts/core/ui/mgrs/PopUpMgr"), h = t("./StoryDialogueBase"), d = t("../../../scripts/models/ChiefDiscipleModel"), u = cc._decorator.ccclass, g = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.npcDialogAy = [];
e.storyId = 0;
e.replaceNpcAy = [];
e.callBack = null;
e.callBack1 = null;
e.callBack2 = null;
e.callBack3 = null;
e.itemRole = null;
e.curPox = cc.v3();
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
};
e.prototype.showSelectTap = function(t) {
p.PopUpMgr.removePopUp(this.node);
0 == t ? this.callBack1 && this.callBack1() : 1 == t ? this.callBack2 && this.callBack2() : 2 == t && this.callBack3 && this.callBack3();
};
e.prototype.closeTaskShowUI = function() {
p.PopUpMgr.removePopUp(this.node);
this.callBack && this.callBack();
};
e.prototype.baseInitData = function() {
this.npcDialogAy = [];
this.chooseAy = [];
this.dialogArray = [];
this.timeIdAy = [];
this.currentShowStr = "";
this.dialogBg = null;
this.isComplete = !1;
this.curIndex = 0;
this.playerHeadSpr = null;
this.npcHeadSpr = null;
this.wordIndex = 0;
this.currentDialogType = 0;
this.rightDialogBg = null;
this.npcId = 0;
this.callBack = null;
this.callBack1 = null;
this.callBack2 = null;
this.callBack3 = null;
this.replaceNameStr = "";
};
e.prototype.start = function() {
var t = this;
this.setShowBubbleUI();
l.default.prefabs.load("home/RoleDressUI", cc.Prefab, function(e, o) {
t.itemRole = o;
t.setShowDialogUI();
});
};
e.prototype.setData = function(t, e, o) {
void 0 === o && (o = null);
this.npcId = e;
this.callBack = o;
this.npcId = e;
this.dialogArray = t.split("|");
};
e.prototype.setShowBubbleUI = function() {
var t = this.dialogArray[0].split(",");
this.currentShowStr = r.getText(t[2]);
};
e.prototype.setShowDialogUI = function() {
var t = "1000", e = this.dialogArray[0].split(",");
this.currentDialogType = e[0];
if (0 == this.npcId) {
this.curPox = this.spr1.position;
this.spr1.destroyAllChildren();
var o = d.ChiefDiscipleModel.chiefDiscpleRole;
o.bValue = c.calBody(o.ohterInfo.numStuffed);
o.fValue = c.calAppearance(o.ohterInfo.baseGengu, o.ohterInfo.numDeaths, o.ohterInfo.appearBase);
var i = cc.instantiate(this.itemRole), s = i.addComponent("RoleDressUI");
o.colorvalue = 1;
s.setDressData(o, 1, 0);
this.spr1.setScale(1, 1, 1);
i.setPosition(cc.v3(-80, -280));
this.spr1.addChild(i);
} else {
t = a.getItem(e[1], "npc").ModelID;
this.spr1.setPosition(this.curPox);
this.setSpriteFrame(this.spr1, t);
}
var n = 1;
0 == e[0] && (n = e[1]);
var r = cc.instantiate(this.itemRole), l = r.addComponent("RoleDressUI");
l.setDressData({
colorvalue: 1
}, 0, n);
this.playerHeadSpr = l;
this.spr2.addChild(r);
this.calculationBgAndWord();
this.typerEffect(this.currentShowStr, 50, this.backFun.bind(this));
};
e.prototype.changeNpcHeadSprite = function() {};
e.prototype.changeRoleHeadSprite = function() {};
e.prototype.getCurrentDialogString = function(t) {
return r.getText(t);
};
return n([ u ], e);
}(h.StoryDialogueBase);
o.DialogActionUI = g;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/models/ChiefDiscipleModel": void 0,
"../../../scripts/utils/MadUtils": void 0,
"./StoryDialogueBase": "StoryDialogueBase"
} ],