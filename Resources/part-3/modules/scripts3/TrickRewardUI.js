TrickRewardUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "5f6f1Cb8kFFq64yNVylt31b", "TrickRewardUI");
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
o.TrickRewardUI = void 0;
var r = t("../../../../scripts/gameconfigs/LangMgr"), a = t("../../../../scripts/gameconfigs/CFMgr"), c = t("../../../../scripts/gameconfigs/AppData"), p = t("../../../../scripts/gui/uicomponents/UIComponent"), l = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), h = t("../../../../scripts/mgrs/SoundMgr"), u = t("../../../../scripts/mgrs/LayerMgr"), d = t("../../../../scripts/mgrs/StoryDialogMgr"), g = cc._decorator, m = g.ccclass, f = (g.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabMap = {
bd: "skillGrasp",
prefab: "prefabs/TrickLottery/TrickRewardUI"
};
e.spineNode1 = null;
e.spineNode2 = null;
e.spineNode3 = null;
e.spineNode4 = null;
e.spineNode5 = null;
e.closeBtn = null;
e.skipBtn = null;
e.knackBagArr = [];
e.sk5First = !0;
e.totalName = "dan";
e.isClose = !1;
e.lvType = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.spineNode1 = this.getPathByNode("spineNode1");
this.spineNode2 = this.getPathByNode("spineNode2");
this.spineNode3 = this.getPathByNode("spineNode3");
this.spineNode4 = this.getPathByNode("spineNode4");
this.spineNode5 = this.getPathByNode("spineNode5");
this.closeBtn = this.getPathByNode("closeBtn");
this.closeBtn.active = !1;
this.addButtonListen(this.closeBtn, this, this.onClickCloseBtn);
this.skipBtn = this.getPathByNode("skip");
this.skipBtn.getComponent(cc.Button).interactable = !0;
this.addButtonListen(this.skipBtn, this, this.onClick);
};
e.prototype.setData = function(t) {
this.data = t;
this.knackBagArr = this.data.showKnack;
};
e.prototype.start = function() {
var t = this;
this.checkVoiceState();
var e;
e = 1 == this.data.showKnack.length ? "dan" : "shi_lian";
this.totalName = e;
var o = cc.assetManager.getBundle("skillGrasp"), i = this.spineNode1.getComponent(sp.Skeleton), s = this.spineNode2.getComponent(sp.Skeleton), n = this.spineNode3.getComponent(sp.Skeleton), r = this.spineNode4.getComponent(sp.Skeleton), a = this.spineNode5.getComponent(sp.Skeleton), c = "resources/skillKnackLottery/uiSpine/", p = [ c + "ud1/xiangzi_underBG", c + "ud/xiangzi_under", c + "ol/xiangzi_ol", c + "mid1/xiangzi_mid", c + "mid/xiangzi_mid" ];
o.load(p, sp.SkeletonData, function(c, p) {
o.load("resources/skillKnackLottery/qingxi_tenchou", cc.SpriteFrame, function(o, c) {
i.skeletonData = p[0];
i.setAnimation(0, "xiangzi_underBG_" + e + "_chou_first", !1);
s.skeletonData = p[1];
s.setAnimation(0, "xiangzi_under_" + e + "_chou_first", !1);
n.skeletonData = p[2];
n.setAnimation(0, "xiangzi_ol_" + e + "_chou_first", !1);
r.skeletonData = p[3];
r.setAnimation(0, "xiangzi_mid_" + e + "_chou_first", !1);
a.skeletonData = p[4];
a.setAnimation(0, "xiangzi_mid_" + e + "_chou_first", !1);
a.setCompleteListener(function() {
t.sk5First && t.lastAnim(i, s, n, r, a);
t.sk5First = !1;
});
s.setEventListener(function(t, e) {
"sfx_stone" == e.data.name && h.SoundMgr.playEffect("voice_stone");
});
t.changeSlotNode(i, "bg_qingxi", c);
});
});
};
e.prototype.changeSlotNode = function(t, e, o) {
var i = t.attachUtil;
i.generateAttachedNodes(e);
i.generateAllAttachedNodes();
var s = i.getAttachedNodes(e);
s[0].destroyAllChildren();
var n = new cc.Node();
n.addComponent(cc.Sprite).spriteFrame = o;
s[0].addChild(n);
};
e.prototype.changeSlotTeXiao = function(t, e, o) {
var i = t.attachUtil;
i.generateAttachedNodes(e);
i.generateAllAttachedNodes();
var s = i.getAttachedNodes(e);
s[0].destroyAllChildren();
var n = new cc.Node(), r = n.addComponent(sp.Skeleton);
r.skeletonData = o;
r.premultipliedAlpha = !1;
r.loop = !0;
n.scaleX = 1.3;
n.scaleY = 1.3;
s[0].addChild(n);
r.setAnimation(0, "idel", !0);
};
e.prototype.changeSlotLabel = function(t, e, o, i) {
if ("en" == c.lang) this.addMask(t, e, o, i); else {
var s = t.attachUtil;
s.generateAttachedNodes(e);
s.generateAllAttachedNodes();
var n = s.getAttachedNodes(e), r = new cc.Node(), a = new cc.Node();
r.x = n[0]._bone.x;
r.y = n[0]._bone.y + 16;
var p = r.addComponent(cc.Label), l = a.addComponent(cc.Label);
p.horizontalAlign = cc.Label.HorizontalAlign.CENTER;
p.fontSize = 24;
p.lineHeight = 28;
p.string = o;
r.anchorX = .5;
r.anchorY = .5;
a.x = n[0]._bone.x;
a.y = n[0]._bone.y - 10;
l.horizontalAlign = cc.Label.HorizontalAlign.CENTER;
a.color = new cc.Color().fromHEX("#F2F2F2");
l.fontSize = 20;
l.lineHeight = 20;
l.string = "(" + i + ")";
a.anchorX = .5;
a.anchorY = .5;
this.node.addChild(r);
this.node.addChild(a);
}
};
e.prototype.addMask = function(t, e, o, i) {
var s = t.attachUtil;
s.generateAttachedNodes(e);
s.generateAllAttachedNodes();
var n = s.getAttachedNodes(e), r = new cc.Node("LbNode"), a = new cc.Node("LbNode");
r._isLbNode = !0;
a._isLbNode = !0;
r.addComponent(cc.Mask);
a.addComponent(cc.Mask);
r.x = n[0]._bone.x;
r.y = n[0]._bone.y + 16;
r.setContentSize(145, 44);
a.x = n[0]._bone.x;
a.y = n[0]._bone.y - 10;
a.setContentSize(145, 36);
this.node.addChild(r);
this.node.addChild(a);
var c = new cc.Node();
r.addChild(c);
var p = c.addComponent(cc.Label);
p.enableRoll = !0;
p.horizontalAlign = cc.Label.HorizontalAlign.CENTER;
p.fontSize = 24;
p.lineHeight = 28;
p.string = o;
c.anchorX = .5;
c.anchorY = .5;
var l = new cc.Node();
a.addChild(l);
var h = l.addComponent(cc.Label);
h.enableRoll = !0;
h.horizontalAlign = cc.Label.HorizontalAlign.CENTER;
h.fontSize = 20;
h.lineHeight = 20;
h.string = "(" + i + ")";
l.anchorX = .5;
l.anchorY = .5;
};
e.prototype.addSlotButton = function(t, e, o) {
var i = t.attachUtil;
i.generateAttachedNodes(e);
i.generateAllAttachedNodes();
var s = i.getAttachedNodes(e), n = new cc.Node();
n.addComponent(cc.Button);
n.x = s[0]._bone.x;
n.y = s[0]._bone.y + 100;
n.setContentSize(180, 240);
n.anchorX = .5;
n.anchorY = .5;
this.node.addChild(n);
this.addButtonListen(n, this, this.onClickAlert, o);
};
e.prototype.changeAttachment = function(t, e, o) {
t.setAttachment(e, o);
};
e.prototype.onClick = function() {
if (this.sk5First) {
var t = this.spineNode1.getComponent(sp.Skeleton), e = this.spineNode2.getComponent(sp.Skeleton), o = this.spineNode3.getComponent(sp.Skeleton), i = this.spineNode4.getComponent(sp.Skeleton), s = this.spineNode5.getComponent(sp.Skeleton);
t.paused = !0;
this.lastAnim(t, e, o, i, s);
h.SoundMgr.stopEffects();
}
this.sk5First = !1;
};
e.prototype.onClickAlert = function(t) {
var e = t.node.tag1, o = a.getItem(this.knackBagArr[e].knackId, "skill_Trick"), i = a.getItem(o.Trick_use_skill, "skill");
cc.assetManager.getBundle("skillGrasp").load("prefabs/TrickLottery/TrickRewardAlertUI", cc.Prefab, function(t, e) {
var s = cc.instantiate(e), n = s.getComponent("TrickRewardAlertUI");
n || (n = s.addComponent("TrickRewardAlertUI"));
n.setData(o, i);
l.PopUpMgr.addPopUp(s, u.LayerMgr.popUpLayer, l.Modal.Translucent, !0);
});
};
e.prototype.onClickCloseBtn = function() {
var t = this.data.rewardArray, e = null;
t && (e = Object.keys(t));
e && e.length > 0 && d.default.addShowRewardUI1(t);
l.PopUpMgr.removePopUp(this.node);
};
e.prototype.checkVoiceState = function() {
for (var t = 0; t < this.data.showKnack.length; t++) {
var e, o;
(o = 4 == (e = a.getItem(this.knackBagArr[t].knackId, "skill_Trick").Trick_quality) ? 1 : 5 == e ? 2 : 0) > this.lvType && (this.lvType = o);
}
};
e.prototype.lastAnim = function(t, e, o, i, s) {
var n = this, c = cc.assetManager.getBundle("skillGrasp");
this.skipBtn.getComponent(cc.Button).interactable = !1;
e.setAnimation(0, "xiangzi_under_" + this.totalName + "_chou_last", !1);
o.setAnimation(0, "xiangzi_ol_" + this.totalName + "_chou_last", !1);
i.setAnimation(0, "xiangzi_mid_" + this.totalName + "_chou_last", !1);
s.setAnimation(0, "xiangzi_mid_" + this.totalName + "_chou_last", !1);
for (var p = function(t) {
var e = a.getItem(l.knackBagArr[t].knackId, "skill_Trick"), r = a.getItem(e.Trick_des_group, "trick_group"), p = a.getItem(e.Trick_use_skill, "skill"), h = l.showIcon(p.Type), u = l.showSprite(r.icon + "_0" + e.Trick_quality);
if (1 == l.data.showKnack.length) {
l.changeAttachment(o, "image/icon_anqi5", "image/icon_" + h);
l.changeAttachment(s, "image/koujue_5", "image/" + u);
c.load("resources/skillKnackLottery/uiSpine/quality_" + e.Trick_quality + "/quality_" + e.Trick_quality, sp.SkeletonData, function(t, e) {
n.changeSlotTeXiao(i, "image/guangxiao_5", e);
});
} else {
l.changeAttachment(o, 0 == t ? "image/icon_anqi" : "image/icon_anqi" + (t + 1), "image/icon_" + h);
l.changeAttachment(s, "image/koujue_" + (t + 1), "image/" + u);
c.load("resources/skillKnackLottery/uiSpine/quality_" + e.Trick_quality + "/quality_" + e.Trick_quality, sp.SkeletonData, function(e, o) {
n.changeSlotTeXiao(i, "image/guangxiao_" + (t + 1), o);
});
}
}, l = this, u = 0; u < this.data.showKnack.length; u++) p(u);
e.setEventListener(function(t, o) {
var i = o.data.name;
if ("miji_mingzi_shilianchou" === i || "miji_mingzi_shidanchou" === i) if (1 == n.data.showKnack.length) {
var s = a.getItem(n.knackBagArr[0].knackId, "skill_Trick"), c = a.getItem(s.Trick_use_skill, "skill");
n.changeSlotLabel(e, "image/name_frame3", r.getText(s.nameID), r.getText(c.Name));
} else for (var p = 0; p < n.data.showKnack.length; p++) {
s = a.getItem(n.knackBagArr[p].knackId, "skill_Trick"), c = a.getItem(s.Trick_use_skill, "skill");
n.changeSlotLabel(e, "image/name_frame" + (p + 1), r.getText(s.nameID), r.getText(c.Name));
} else "sfx_jiangli" == i ? 0 == n.lvType ? h.SoundMgr.playEffect("voice_effcet1") : 1 == n.lvType ? h.SoundMgr.playEffect("voice_effcet2") : h.SoundMgr.playEffect("voice_effcet3") : "sfx_stone" == i ? h.SoundMgr.playEffect("voice_stone") : "sfx_flash" == i && h.SoundMgr.playEffect("voice_flash");
});
e.setCompleteListener(function() {
n.closeBtn.active = !0;
n.isClose = !0;
if (1 == n.data.showKnack.length) n.addSlotButton(e, "image/name_frame3", 0); else for (var t = 0; t < n.data.showKnack.length; t++) n.addSlotButton(e, "image/name_frame" + (t + 1), t);
});
};
e.prototype.showIcon = function(t) {
var e;
switch (t) {
case 1:
e = "anqi";
break;

case 2:
e = "qinggong";
break;

case 3:
e = "neigong";
break;

case 4:
e = "quan";
break;

case 5:
e = "dao";
break;

case 6:
e = "gun";
break;

case 7:
e = "jian";
break;

case 8:
e = "bian";
break;

default:
e = "anqi";
}
return e;
};
e.prototype.showSprite = function(t) {
var e;
switch (t) {
case "Trick_Bamboo_01":
e = "koujue_B1";
break;

case "Trick_Bamboo_02":
e = "koujue_B2";
break;

case "Trick_Bamboo_03":
e = "koujue_B3";
break;

case "Trick_Bamboo_04":
e = "koujue_B4";
break;

case "Trick_Bamboo_05":
e = "koujue_B5";
break;

case "Trick_Reel_01":
e = "koujue_A1";
break;

case "Trick_Reel_02":
e = "koujue_A2";
break;

case "Trick_Reel_03":
e = "koujue_A3";
break;

case "Trick_Reel_04":
e = "koujue_A4";
break;

case "Trick_Reel_05":
e = "koujue_A5";
break;

case "Trick_Slate_01":
e = "koujue_C1";
break;

case "Trick_Slate_02":
e = "koujue_C2";
break;

case "Trick_Slate_03":
e = "koujue_C3";
break;

case "Trick_Slate_04":
e = "koujue_C4";
break;

case "Trick_Slate_05":
e = "koujue_C5";
}
return e;
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
};
return n([ m ], e);
}(p.UIComponent));
o.TrickRewardUI = f;
cc._RF.pop();
}, {
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/AppData": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/LayerMgr": void 0,
"../../../../scripts/mgrs/SoundMgr": void 0,
"../../../../scripts/mgrs/StoryDialogMgr": void 0
} ],