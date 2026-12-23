BrothelStoryUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "a75b5dMPFlDB69oF1S34T2c", "BrothelStoryUI");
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
}, r = this && this.__awaiter || function(t, e, o, i) {
return new (o || (o = Promise))(function(s, n) {
function r(t) {
try {
c(i.next(t));
} catch (t) {
n(t);
}
}
function a(t) {
try {
c(i.throw(t));
} catch (t) {
n(t);
}
}
function c(t) {
t.done ? s(t.value) : (e = t.value, e instanceof o ? e : new o(function(t) {
t(e);
})).then(r, a);
var e;
}
c((i = i.apply(t, e || [])).next());
});
}, a = this && this.__generator || function(t, e) {
var o, i, s, n, r = {
label: 0,
sent: function() {
if (1 & s[0]) throw s[1];
return s[1];
},
trys: [],
ops: []
};
return n = {
next: a(0),
throw: a(1),
return: a(2)
}, "function" == typeof Symbol && (n[Symbol.iterator] = function() {
return this;
}), n;
function a(t) {
return function(e) {
return c([ t, e ]);
};
}
function c(n) {
if (o) throw new TypeError("Generator is already executing.");
for (;r; ) try {
if (o = 1, i && (s = 2 & n[0] ? i.return : n[0] ? i.throw || ((s = i.return) && s.call(i), 
0) : i.next) && !(s = s.call(i, n[1])).done) return s;
(i = 0, s) && (n = [ 2 & n[0], s.value ]);
switch (n[0]) {
case 0:
case 1:
s = n;
break;

case 4:
r.label++;
return {
value: n[1],
done: !1
};

case 5:
r.label++;
i = n[1];
n = [ 0 ];
continue;

case 7:
n = r.ops.pop();
r.trys.pop();
continue;

default:
if (!(s = r.trys, s = s.length > 0 && s[s.length - 1]) && (6 === n[0] || 2 === n[0])) {
r = 0;
continue;
}
if (3 === n[0] && (!s || n[1] > s[0] && n[1] < s[3])) {
r.label = n[1];
break;
}
if (6 === n[0] && r.label < s[1]) {
r.label = s[1];
s = n;
break;
}
if (s && r.label < s[2]) {
r.label = s[2];
r.ops.push(n);
break;
}
s[2] && r.ops.pop();
r.trys.pop();
continue;
}
n = e.call(t, r);
} catch (t) {
n = [ 6, t ];
i = 0;
} finally {
o = s = 0;
}
if (5 & n[0]) throw n[1];
return {
value: n[0] ? n[1] : void 0,
done: !0
};
}
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.BrothelStoryUI = void 0;
var c = t("../../../scripts/gameconfigs/LangMgr"), l = t("../../../scripts/gameconfigs/CFMgr"), p = t("../../../scripts/mgrs/BundleMgr"), h = t("../../../scripts/mgrs/LogOutMgr"), d = t("../../../scripts/core/ui/mgrs/PopUpMgr"), u = t("../../../scripts/models/MarryModel"), g = t("../dialogStoryUI/StoryDialogueBase"), f = t("../../../scripts/utils/LayerMask"), m = t("../../../scripts/utils/MadUtilsTS"), v = t("../../../scripts/models/UserModel"), y = cc._decorator.ccclass, I = function(t) {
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
e.npcIsWife = !1;
e.wifeNode = null;
e.hideJump = !1;
return e;
}
e.prototype.showSelectTap = function(t) {
d.PopUpMgr.removePopUp(this.node);
0 == t ? this.callBack1 && this.callBack1() : 1 == t ? this.callBack2 && this.callBack2() : 2 == t && this.callBack3 && this.callBack3();
};
e.prototype.onJumpDialogTap = function() {
this.closeTaskShowUI();
};
e.prototype.closeTaskShowUI = function() {
if (this.chooseAy.length > 0) this.optionTaskUI(); else {
d.PopUpMgr.removePopUp(this.node);
this.callBack && this.callBack();
}
};
e.prototype.baseInitData = function() {
t.prototype.baseInitData.call(this);
this.callBack = null;
this.callBack1 = null;
this.callBack2 = null;
this.callBack3 = null;
};
e.prototype.setData = function(t, e, o, i, s, n, r) {
void 0 === o && (o = null);
void 0 === i && (i = null);
void 0 === s && (s = null);
void 0 === n && (n = null);
void 0 === r && (r = "");
if (cc.isValid(this.node, !0)) {
this.npcId = e;
this.storyId = t;
this.callBack = o;
this.callBack1 = i;
this.callBack2 = s;
this.callBack3 = n;
this.replaceNameStr = r;
}
};
e.prototype.jumpBtnCtrl = function(t) {
this.hideJump = !t;
};
e.prototype.start = function() {
this.setShowBubbleUI();
this.setShowDialogUI();
this.top_jumpTxt.active = !this.hideJump;
};
e.prototype.setShowBubbleUI = function() {
var t = l.getItem(this.storyId, "dialog");
if (t) {
t.hasOwnProperty("Choose") && (this.chooseAy = t.Choose);
this.dialogArray = t.Dialog.split("|");
var e = this.dialogArray[0].split(",");
this.currentShowStr = this.getCurrentDialogString(e[2]);
this.setNpcDialogData();
}
};
e.prototype.setShowDialogUI = function() {
var t = "1000";
if (999999 == this.npcId || 0 == this.npcId) t = "1000"; else {
var e = l.getItem(this.npcId, "npc");
t = e ? e.ModelID : this.npcId.toString();
}
var o = this.dialogArray[0].split(",");
this.currentDialogType = Math.floor(o[0]);
if (0 == this.npcId && this.currentDialogType > 0) if (9999 == parseInt(o[1])) {
t = u.MarryModel.getWifeNewNpcId();
this.npcIsWife = !0;
} else {
var i = l.getItem(o[1], "npc");
i && (t = i.ModelID);
this.npcIsWife = !1;
}
var s = this;
cc.log("change npc " + t);
1 == o[0] && 0 == parseInt(o[1]) && s.showNewNpcImage("npcs/" + t);
var n = 1;
0 == o[0] && (n = o[1]);
p.default.prefabs.load("home/RoleDressUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e), i = o.addComponent("RoleDressUI");
i.setDressData({
colorvalue: 1
}, 0, n);
s.playerHeadSpr = i;
s.spr2.addChild(o);
s.calculationBgAndWord();
s.typerEffect(s.currentShowStr, 50, s.backFun.bind(s));
});
};
e.prototype.showNewNpcImage = function(t) {
var e = this, o = u.MarryModel.wifeUpdateData;
if (this.npcIsWife) {
var i = this;
if (Number(o.eid) > 0) p.default.prefabs.load("home/WifeRoleUI", cc.Prefab, function(t, o) {
o.addRef();
i.setColorSpriteFrame(e.spr1, "npcs/2000");
var s = cc.instantiate(o);
m.MadUtilsTS.changeLayerFor(s, f.LayerMask.default);
s.addComponent("WifeRoleUI");
s.setPosition(cc.v3(0, -190));
if (i.wifeNode) i.wifeNode.active = !0; else {
i.spr1.addChild(s);
i.wifeNode = s;
}
}); else {
var s = u.MarryModel.getMarryNpcId(), n = l.getItem(s, "propose");
this.setColorSpriteFrame(this.spr1, "npcs/" + n.married_model);
}
} else {
this.wifeNode && (this.wifeNode.active = !1);
this.setColorSpriteFrame(this.spr1, t);
}
};
e.prototype.showWifePartenerImage = function(t) {
return r(this, void 0, void 0, function() {
var e;
return a(this, function(o) {
switch (o.label) {
case 0:
return [ 4, v.UserModel.getPartnerBaseNode(t) ];

case 1:
(e = o.sent()).setPosition(cc.v3(100, -190));
this.wifeNode = e;
this.spr1.addChild(e);
return [ 2 ];
}
});
});
};
e.prototype.changeNpcHeadSprite = function(t) {
this.npcIsWife = !1;
if (9999 == t) {
t = u.MarryModel.getWifeNewNpcId();
this.npcIsWife = !0;
}
if (Number(t) > 0 && 0 == this.npcIsWife) {
this.wifeNode && (this.wifeNode.active = !1);
this.setColorSpriteFrame(this.spr1, "npcs/" + t);
} else if (this.npcIsWife) this.showNewNpcImage(""); else if (0 == Number(t) && this.npcId > 0) {
var e, o = l.getItem(this.npcId, "npc");
e = o ? o.ModelID : this.npcId.toString();
this.showNewNpcImage("npcs/" + e);
} else String(t).indexOf("helper") >= 0 && this.setColorSpriteFrame(this.spr1, "npcs/" + t);
};
e.prototype.changeRoleHeadSprite = function(t) {
h.default.log("change111");
this.playerHeadSpr.changeRoleExpress(t);
};
e.prototype.setNpcDialogData = function() {
for (var t = 0; t < this.dialogArray.length; t++) {
var e = this.dialogArray[t].split(",");
parseInt(e[0]) > 0 && this.npcDialogAy.push(e);
}
};
e.prototype.getCurrentDialogString = function(t) {
return this.replaceNameStr.length > 0 ? c.getText(t).replace(/\[1\]/, this.replaceNameStr) : c.getText(t);
};
return n([ y ], e);
}(g.StoryDialogueBase);
o.BrothelStoryUI = I;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/LogOutMgr": void 0,
"../../../scripts/models/MarryModel": void 0,
"../../../scripts/models/UserModel": void 0,
"../../../scripts/utils/LayerMask": void 0,
"../../../scripts/utils/MadUtilsTS": void 0,
"../dialogStoryUI/StoryDialogueBase": "StoryDialogueBase"
} ],