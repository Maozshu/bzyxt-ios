StoryDialogueShow: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "dbeceOHxtBOWJ3a9LG+Qm3N", "StoryDialogueShow");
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
o.StoryDialogueShow = void 0;
var r = t("../../../scripts/gameconfigs/LangMgr"), a = t("../../../scripts/gameconfigs/CFMgr"), c = t("../../../scripts/mgrs/BundleMgr"), l = t("../../../scripts/core/ui/mgrs/PopUpMgr"), p = t("../../../scripts/models/MarryModel"), h = t("./StoryDialogueBase"), d = t("../../../scripts/core/events/MessageCenter"), u = t("../../../scripts/utils/EvName"), g = cc._decorator.ccclass, f = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.npcDialogAy = [];
e.storyId = 0;
e.callBack = null;
e.callBack1 = null;
e.callBack2 = null;
e.callBack3 = null;
e.isReplaceNpc = !1;
e.dialogType = 0;
return e;
}
e.prototype.showSelectTap = function(t) {
l.PopUpMgr.removePopUp(this.node);
0 == t ? this.callBack1 && this.callBack1() : 1 == t ? this.callBack2 && this.callBack2() : 2 == t && this.callBack3 && this.callBack3();
};
e.prototype.closeTaskShowUI = function() {
if (this.chooseAy.length > 0) this.optionTaskUI(); else {
l.PopUpMgr.removePopUp(this.node);
1002004 == this.storyId && d.MessageCenter.dispatch(u.EvName.DART_CARD_END_FINISH);
this.callBack && this.callBack();
}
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
0 == this.dialogType ? this.setShowBubbleUI() : this.setShowBubbleUI1();
this.setShowDialogUI();
};
e.prototype.setData = function(t, e, o, i, s, n, r) {
void 0 === o && (o = null);
void 0 === i && (i = null);
void 0 === s && (s = null);
void 0 === n && (n = null);
void 0 === r && (r = []);
if (cc.isValid(this.node, !0)) {
this.npcId = e;
this.storyId = t;
this.replaceNpcMap = r;
this.callBack = o;
this.callBack1 = i;
this.callBack2 = s;
this.callBack3 = n;
r.length > 0 && (this.isReplaceNpc = !0);
this.dialogType = 0;
}
};
e.prototype.setData1 = function(t, e, o, i, s, n, r) {
void 0 === o && (o = null);
void 0 === i && (i = null);
void 0 === s && (s = null);
void 0 === n && (n = null);
void 0 === r && (r = []);
if (cc.isValid(this.node, !0)) {
this.npcId = e;
this.storyId = t;
this.replaceNpcMap = r;
this.callBack = o;
this.callBack1 = i;
this.callBack2 = s;
this.callBack3 = n;
r.length > 0 && (this.isReplaceNpc = !0);
this.dialogType = 1;
}
};
e.prototype.setShowBubbleUI = function() {
var t = a.getItem(this.storyId, "dialog");
t.hasOwnProperty("Choose") && (this.chooseAy = t.Choose);
this.dialogArray = t.Dialog.split("|");
var e = this.dialogArray[0].split(",");
this.currentShowStr = r.getText(e[2]);
this.setNpcDialogData();
};
e.prototype.setShowBubbleUI1 = function() {
var t = a.getItem(this.storyId, "dialog");
this.dialogArray = t.Dialog.split("|");
var e = this.dialogArray[0].split(",");
this.currentShowStr = r.getText(e[2]);
this.setNpcDialogData();
};
e.prototype.setShowDialogUI = function() {
var t = this;
if (999999 == this.npcId || 0 == this.npcId) ; else {
var e = a.getItem(this.npcId, "npc");
e ? e.ModelID : this.npcId.toString();
}
var o = this.dialogArray[0].split(",");
this.currentDialogType = o[0];
var i = 1;
0 == o[0] && (i = o[1]);
c.default.prefabs.load("home/RoleDressUI", cc.Prefab, function(e, o) {
var s = cc.instantiate(o), n = s.addComponent("RoleDressUI");
n.setDressData({
colorvalue: 1
}, 0, i);
t.playerHeadSpr = n;
t.spr2.addChild(s);
t.calculationBgAndWord();
t.typerEffect(t.currentShowStr, 50, function() {
t.backFun();
});
});
};
e.prototype.changeNpcHeadSprite = function(t) {
9999 == t && (t = p.MarryModel.getWifeNewNpcId());
if (this.replaceNpcMap.length > 0) {
var e = Math.floor(this.replaceNpcMap[0]);
this.replaceNpcMap.splice(0, 1);
t = e;
} else this.isReplaceNpc && (t = 0);
t > 0 && this.setColorSpriteFrame(this.spr1, "npcs/" + t);
};
e.prototype.changeRoleHeadSprite = function(t) {
this.playerHeadSpr && this.playerHeadSpr.changeRoleExpress(t);
};
e.prototype.setNpcDialogData = function() {
for (var t = 0; t < this.dialogArray.length; t++) {
var e = this.dialogArray[t].split(",");
parseInt(e[0]) > 0 && this.npcDialogAy.push(e);
}
};
e.prototype.getCurrentDialogString = function(t) {
return this.replaceNameStr.length > 0 ? r.getText(t).replace(/\[1\]/, this.replaceNameStr) : r.getText(t);
};
return n([ g ], e);
}(h.StoryDialogueBase);
o.StoryDialogueShow = f;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/models/MarryModel": void 0,
"../../../scripts/utils/EvName": void 0,
"./StoryDialogueBase": "StoryDialogueBase"
} ],