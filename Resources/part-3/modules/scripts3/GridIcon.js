GridIcon: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "de002SECjRJCqMuT2F3/dwE", "GridIcon");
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
o.GridIcon = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/mgrs/BundleMgr"), c = t("../../../../scripts/mgrs/LayerMgr"), p = t("../../../../scripts/models/RoleOtherInfo"), l = t("../../../model3/MonopoModel"), h = cc._decorator, u = h.ccclass, d = (h.property, 
function(e) {
s(o, e);
function o() {
var t = null !== e && e.apply(this, arguments) || this;
t.rewardTip = null;
t.rewardTip1 = null;
t.rewardTip2 = null;
t.numTxt = null;
t.curGridData = [];
t.curIndex = 0;
t.rewardSpire = null;
t.curMoneyPox = {};
t.npcSpr1 = null;
t.npcSpr2 = null;
return t;
}
o.prototype.onLoad = function() {
e.prototype.onLoad.call(this);
this.rewardTip = this.getPathByNode("rewardTip");
this.rewardTip1 = this.getPathByNode("rewardTip1");
this.rewardTip2 = this.getPathByNode("rewardTip2");
this.numTxt = this.getPathByNode("rewardTip/numTxt").getComponent(cc.Label);
this.npcSpr1 = this.getPathByNode("npc1");
this.npcSpr2 = this.getPathByNode("npc2");
if (l.MonopoModel.getMonolopActiveState()) {
var t = "25/mono" + p.RoleOtherInfo.activeResData[25][0].toString() + "/dafuweng/shendan_shu";
this.setSkeletonData(this.rewardTip2, t, "default", 1, 0, null, !1, !0, a.default.autoActiveBundle);
}
};
o.prototype.start = function() {
var t = this.curGridData[0];
this.rewardTip2.active = !1;
this.rewardTip1.active = !1;
this.rewardTip.active = !1;
if (2 == t) this.showTipUI(this.curGridData[1]); else if (3 == t) this.showTipUI3(this.curGridData[2]); else if (0 == t) {
this.rewardTip2.active = 1 == this.curGridData[3][0];
this.isNullMap(this.curGridData[2]) || this.createDropNpc(this.curGridData[2]);
}
};
o.prototype.showTipUI = function(t) {
this.rewardTip.active = t.length > 0;
var e = cc.tween().by(.8, {
position: cc.v3(0, 10, 0)
}), o = cc.tween().by(.8, {
position: cc.v3(0, -10, 0)
});
cc.tween(this.rewardTip).sequence(e, o).repeatForever().start();
this.numTxt.string = "";
t.length > 0 && (this.numTxt.string = ("x" + t[1]).toString());
};
o.prototype.showTipUI3 = function(t) {
this.rewardTip1.active = this.checkState(t);
var e = cc.tween().by(.8, {
position: cc.v3(0, 5, 0)
}), o = cc.tween().by(.8, {
position: cc.v3(0, -5, 0)
});
cc.tween(this.rewardTip1).sequence(e, o).repeatForever().start();
};
o.prototype.checkState = function(t) {
var e = !1;
if (this.checkDataIsNull(t)) e = !0; else for (var o in t) if (0 == t[o].state) {
e = !0;
break;
}
return e;
};
o.prototype.checkDataIsNull = function(t) {
var e = !0;
for (var o in t) {
e = !1;
break;
}
return e;
};
o.prototype.setData = function(t, e, o) {
void 0 === o && (o = {});
this.curGridData = e;
this.curIndex = t;
this.curMoneyPox = o;
};
o.prototype.finishGetReward = function() {
var t = l.MonopoModel.gridMapArray;
if (2 == t[this.curIndex][0]) if (t[this.curIndex][1].length > 0) {
this.rewardTip.active = !0;
this.numTxt.string = "x" + t[this.curIndex][1][1];
} else this.rewardTip.active = !1; else 3 == t[this.curIndex][0] ? this.rewardTip1.active = this.checkState(t[this.curIndex][2]) : 0 == t[this.curIndex][0] && (this.rewardTip2.active = 1 == t[this.curIndex][3][0]);
};
o.prototype.finishGridGetReward = function() {
var t = l.MonopoModel.currentCellData;
if (2 == t[0]) if (t[2].length > 0) {
this.rewardTip.active = !0;
this.numTxt.string = "x" + t[2][1];
} else {
this.rewardTip.active = !1;
this.showRewardEffect();
} else 3 == t[0] && (this.rewardTip1.active = this.checkState(t[3]));
};
o.prototype.showRewardEffect = function() {
var e = this, o = this.node.convertToWorldSpaceAR(cc.v2(0, 0)), i = new cc.Node();
i.addComponent(cc.Sprite);
var s = cc.view.getVisibleSize();
this.setSpriteFrameName(i, "dafuweng/dice_ui", "dice_lpq", null, a.default.monolopBundle);
i.x = o.x - .5 * s.width;
i.y = o.y - .5 * s.height;
this.rewardSpire = i;
c.LayerMgr.popUpLayer1.addChild(i);
Promise.resolve().then(function() {
return t("../../../../scripts/mgrs/SoundMgr");
}).then(function(t) {
t.SoundMgr.playEffect("dfwmoney", !1);
});
cc.log("x----" + o.x + "-----y" + o.y);
var n = cc.tween().bezierTo(1, cc.v2(i.x + 50, i.y + 100), cc.v2(i.x + 300, i.y + 400), cc.v2(.5 * s.width - 50, .5 * s.height - 200)), r = cc.tween().call(function() {
e.rewardSpire.removeFromParent();
});
cc.tween(i).sequence(n, r).start();
};
o.prototype.onTapEnterShopCall = function() {
var t = l.MonopoModel.currentCellData;
this.checkState(t[3]) && l.MonopoModel.openChooseBoxUI(this.curGridData, this.curIndex);
};
o.prototype.finishReward = function(t) {
var e = l.MonopoModel.gridMapArray[this.curIndex][0];
0 == e ? this.rewardTip2.active = t : 3 == e ? this.rewardTip1.active = t : 2 == e && (this.rewardTip.active = t);
};
o.prototype.createDropNpc = function(t) {
var e = 1 == t.nt ? "rich_earth" : "rich_wealth";
this.rewardTip2.active ? this.setSpriteFrame(this.npcSpr2, "dafuweng/" + e, !0, null, a.default.monolopBundle) : this.setSpriteFrame(this.npcSpr1, "dafuweng/" + e, !0, null, a.default.monolopBundle);
};
o.prototype.deleteDropNpc = function() {
this.npcSpr1.active && (this.npcSpr1.active = !1);
this.npcSpr2.active && (this.npcSpr2.active = !1);
};
o.prototype.isNullMap = function(t) {
var e = !0;
for (var o in t) {
e = !1;
break;
}
return e;
};
return n([ u ], o);
}(r.UIComponent));
o.GridIcon = d;
cc._RF.pop();
}, {
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/BundleMgr": void 0,
"../../../../scripts/mgrs/LayerMgr": void 0,
"../../../../scripts/mgrs/SoundMgr": void 0,
"../../../../scripts/models/RoleOtherInfo": void 0,
"../../../model3/MonopoModel": "MonopoModel"
} ],