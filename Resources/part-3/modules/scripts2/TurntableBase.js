TurntableBase: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "0a609QWI+9My7Bak2lL5rwZ", "TurntableBase");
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
o.TurntableBase = void 0;
var c = t("../../../scripts/core/events/MessageCenter"), l = t("../../../scripts/core/ui/mgrs/PopUpMgr"), p = t("../../../scripts/gameconfigs/CFMgr"), h = t("../../../scripts/gameconfigs/LangMgr"), d = t("../../../scripts/gui/uicomponents/Alert"), u = t("../../../scripts/gui/uicomponents/UIComponent"), g = t("../../../scripts/gui/uiComSCript/PromptUI"), f = t("../../../scripts/mgrs/BundleMgr"), m = t("../../../scripts/mgrs/LayerMgr"), v = t("../../../scripts/mgrs/SoundMgr"), y = t("../../../scripts/models/UserModel"), I = t("../../../scripts/models/vos/RoleBaseInfo"), b = t("../../../scripts/net/HttpConst"), C = t("../../../scripts/net/NetMgr"), _ = cc._decorator.ccclass, M = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.bones = [];
e.icons = [];
e.hands = [];
e.countsL = [];
e.turntable = null;
e.itemVec = [];
e.type = 0;
e.checkVec = {};
e.isExtracting = !1;
e.extractNum = 0;
e.prefabName = "uispineAct/DDchoujiang";
e.randomMask = null;
e.rewardData = {};
e.curIdx = 0;
e._audioID = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.initializAll();
this.addCompleteListeners();
};
e.prototype.testFunc = function(t, e) {
parseInt(e);
};
e.prototype.addEventListeners = function() {
c.MessageCenter.on(b.HttpConst.CHECK_LARGE_EXTRA, this.onCheckLargetExtra, this);
};
e.prototype.removeEventListeners = function() {
c.MessageCenter.off(b.HttpConst.CHECK_LARGE_EXTRA, this.onCheckLargetExtra, this);
};
e.prototype.onFrameEvent = function(t, e) {
return r(this, void 0, void 0, function() {
var t, o, i;
return a(this, function(s) {
switch (s.label) {
case 0:
t = e.data.name;
o = this;
if ("turn" != t) return [ 3, 2 ];
v.SoundMgr.stopEffect("zhuanpan01");
i = o;
return [ 4, v.SoundMgr.playEffect("zhuanpan01") ];

case 1:
i._audioID = s.sent();
s.label = 2;

case 2:
return [ 2 ];
}
});
});
};
e.prototype.initializAll = function() {
var t = this;
this.circleArmature = this.getPathByNode("BG/turnTable").getComponent(sp.Skeleton);
this.circleArmature.setEventListener(this.onFrameEvent.bind(this));
this.startNode = this.getPathByNode("BG/start").getComponent(sp.Skeleton);
this.plusNode = this.getPathByNode("BG/startPlus").getComponent(sp.Skeleton);
this.protoSprite = this.getPathByNode("Sprite");
this.protoLabel = this.getPathByNode("Label");
this.player = this.getPathByNode("BG/Ship");
this.xingyun = this.getPathByNode("SafeArea/lotus/Label").getComponent(cc.Label);
this.xingyunSprite = this.getPathByNode("SafeArea/lotus/award");
this.quanLabel = this.getPathByNode("BG/cost").getComponent(cc.Label);
this.drawTimes = this.getPathByNode("BG/drawTimes").getComponent(cc.Label);
this.startBtn = this.startNode.node.getChildByName("Button");
this.addButtonListen(this.startBtn, this, this.onStartBtn, 0);
this.plusBtn = this.plusNode.node.getChildByName("Button");
this.addButtonListen(this.plusBtn, this, this.onStartBtn, 1);
this.backBtn = this.getPathByNode("SafeArea/Button");
this.addButtonListen(this.backBtn, this, this.onBackBtn);
this.tipBtn = this.getPathByNode("SafeArea/info");
this.addButtonListen(this.tipBtn, this, this.onTipBtn);
this.mask = this.getPathByNode("BG/mask");
this.addButtonListen(this.mask, this, this.onResetBtn);
this.randomMask = this.getPathByNode("randommask");
this.addButtonListen(this.randomMask, this, this.jumpClickCallBack);
this.zhongx = this.circleArmature.findBone("zhongx");
for (var e = 0; e < 10; e++) {
this.hands.push(this.getPathByNode("BG/turnTable/hand_" + e));
this.countsL.push(this.getPathByNode("BG/turnTable/node_" + e + "/Label").getComponent(cc.Label));
this.icons.push(this.getPathByNode("BG/turnTable/node_" + e).getComponent(cc.Sprite));
this.bones.push(this.circleArmature.findBone("guadian" + (e + 1)));
}
for (e = 0; e < this.icons.length; e++) this.addButtonListen(this.icons[e].node, this, this.onClickItem, e);
f.default.common.load("ui/uiSpine/DDchoujiang/DDchoujiang4", cc.SpriteAtlas, function(e, o) {
t.imgAsset = o;
o.addRef();
for (var i in t.turntable) for (var s = t.turntable[i].place, n = 0; n < t.turntable[i].place.length; n++) {
var r = t.turntable[i].icon;
t.icons[s[n] - 1].spriteFrame = t.imgAsset.getSpriteFrame(r);
}
});
var o = y.UserModel.getPlayerRole();
o.getComponent("Player").showFashionAnim = !1;
this.player.addChild(o);
this.extractNum = 1;
this.mask.active = !1;
this.xingyunSprite.active = !1;
this.xingyun.node.active = !1;
this.quanLabel.node.active = !1;
this.drawTimes.node.active = !1;
this.resetAnim();
};
e.prototype.update = function() {
for (var t = 0; t < this.icons.length; t++) {
var e = this.icons[t].node, o = this.bones[t], i = cc.v2();
i.x = o.worldX;
i.y = o.worldY;
e.setPosition(i);
e.angle = o.rotation + this.zhongx.rotation + 107.5 - 17.05;
}
};
e.prototype.resetAnim = function() {
this.isExtracting = !1;
this.mask.active = !1;
this.circleArmature.setAnimation(0, "atk03", !0);
this.startNode.setAnimation(0, "atk02", !0);
this.plusNode.setAnimation(0, "atk02", !0);
for (var t = 0; t < this.hands.length; t++) {
cc.Tween.stopAllByTarget(this.hands[t]);
this.hands[t].angle = 90;
this.hands[t].active = !1;
this.countsL[t].node.active = !1;
}
this.hands[0].active = !0;
this.randomMask.active = !1;
};
e.prototype.onStartBtn = function(t) {
var e = t.node.tag1;
this.mask.active = !0;
this.isExtracting = !0;
if (0 == e) {
this.startNode.setAnimation(0, "atk01", !1);
this.extractNum = 1;
C.NetMgr.http.sendRequest(b.HttpConst.CHECK_LARGE_EXTRA, {
roleID: I.RoleBaseInfo.roleID,
type: 1,
turnType: this.type
});
} else {
this.plusNode.setAnimation(0, "atk01", !1);
this.extractNum = 2;
C.NetMgr.http.sendRequest(b.HttpConst.CHECK_LARGE_EXTRA, {
roleID: I.RoleBaseInfo.roleID,
type: 2,
turnType: this.type
});
}
};
e.prototype.onResetBtn = function() {
this.isExtracting || this.resetAnim();
};
e.prototype.onBackBtn = function() {
if (this.isExtracting) {
var t = this;
f.default.prefabs.load("comUI/PromptUI", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
l.PopUpMgr.addPopUp(i, m.LayerMgr.popUpLayer);
i.addComponent(g.PromptUI).setData(h.getText(4535), !0, null, function() {
l.PopUpMgr.removePopUp(t.node);
});
});
} else l.PopUpMgr.removePopUp(this.node);
};
e.prototype.onTipBtn = function() {
d.default.show(h.getText(5889));
};
e.prototype.onCheckLargetExtra = function(t, e) {
var o = this;
this.isExtracting = !1;
if (0 == e.eRet) ; else if (1 == e.eRet) {
var i = this;
this.isExtracting = !0;
cc.tween(this.randomMask).delay(1).call(function() {
i.isExtracting && (i.randomMask.active = !0);
}).start();
1 == this.extractNum ? this.circleArmature.setAnimation(0, "atk01", !1) : cc.tween(this.node).delay(2).call(function() {
o.randomMask.active && o.isExtracting && o.circleArmature.setAnimation(0, "atk02", !1);
}).start();
this.onSuccessCallback(e);
if (e.hasOwnProperty("AwardIDArr")) {
this.itemVec = [];
if (1 == this.extractNum) for (var s = 0; s < e.AwardIDArr.length; s++) this.rotateHand(s, e.AwardIDArr[s]); else {
this.checkVec = {
1: 0,
2: 0,
3: 0,
4: 0,
5: 0,
6: 0,
7: 0,
8: 0,
9: 0,
10: 0
};
for (s = 0; s < e.AwardIDArr.length; s++) this.rotateHand2(s, e.AwardIDArr[s]);
}
}
if (e.hasOwnProperty("showAwardArr")) {
this.rewardData = e;
var n = 1 == this.extractNum ? 10 : 11;
cc.tween(this.node).delay(n).call(function() {
if (i.randomMask.active && i.isExtracting) {
i.randomMask.active = !1;
i.rewardData.hasOwnProperty("showAwardArr") && o.newanim(i.rewardData.AwardIDArr, i.rewardData.showAwardArr);
}
}).start();
}
} else 2 == e.eRet ? d.default.show(h.getText(1 == this.type ? 4515 : 1455)) : 3 == e.eRet ? d.default.show(h.getText(4430)) : 4 == e.eRet ? d.default.show(h.getText(1093)) : cc.log("error");
};
e.prototype.onClickItem = function(t) {
var e = t.target.tag1 + 1;
for (var o in this.turntable) for (var i = this.turntable[o].place, s = 0; s < i.length; s++) e == i[s] && d.default.show(h.getText(this.turntable[o].text));
};
e.prototype.onSuccessCallback = function() {};
e.prototype.rotateHand = function(t, e) {
var o = this, i = e.toString(), s = this.hands[t];
s.active = !0;
var n = 360 * t / 10;
s.angle = 90 - n;
var r = this.turntable[i].place.length, a = Math.floor(Math.random() * r), c = this.turntable[i].place[a], l = [ c, e ];
this.itemVec.push(l);
var p = 360 - n + 360 * (c - 1) / 10;
p = p >= 360 ? p - 360 : p;
var h = .2 * (c - 1);
cc.tween(this.hands[0]).to(1.2, {
angle: 115
}).to(7, {
angle: -1735
}, {
easing: "sineIn"
}).call(function() {
var t = o.hands[0].eulerAngles.z % 360;
o.hands[0].angle = t + 360;
}).to(h, {
angle: 90 - p - 18
}, {
easing: "sineOut"
}).call(function() {}).start();
};
e.prototype.rotateHand2 = function(t, e) {
var o = this, i = e.toString(), s = this.hands[t];
s.active = !0;
var n = this.turntable[i].place.length, r = Math.floor(Math.random() * n), a = this.turntable[i].place[r], c = [ a, e ];
this.itemVec.push(c);
var l = 360 * (a - 1) / 10, p = 6 + .2 * t, h = t % 2 == 1 ? 3 : -3;
cc.tween(s).by(1, {
angle: -36 * t + 90
}).by(1.2, {
angle: 115
}).to(p, {
angle: 360 * -h - l + 90 - 18
}, {
easing: "sineIn"
}).call(function() {
o.checkNum(a);
}).start();
};
e.prototype.checkNum = function(t) {
this.checkVec[t] = this.checkVec[t] + 1;
if (this.checkVec[t] > 1) {
this.countsL[t - 1].string = "X" + this.checkVec[t];
this.countsL[t - 1].node.setScale(5, 5);
this.countsL[t - 1].node.active = !0;
cc.tween(this.countsL[t - 1].node).to(.5, {
scale: 1
}).start();
}
};
e.prototype.newanim = function(t, e) {
for (var o = this, i = 0; i < this.itemVec.length; i++) {
var s = 360 * (this.itemVec[i][0] - 1) / 10 + 18, n = this.itemVec[i][0] > 6 ? 270 : 90, r = 2 * Math.abs(s - n) * Math.PI / 360, a = this.itemVec[i][0] > 6 ? -150 * Math.cos(r) : 150 * Math.cos(r), c = this.itemVec[i][0] <= 3 || this.itemVec[i][0] >= 9 ? 150 * Math.sin(r) : -150 * Math.sin(r), l = this.turntable[this.itemVec[i][1]].icon, p = cc.instantiate(this.protoSprite);
p.active = !0;
var h = this.imgAsset.getSpriteFrame(l);
p.getComponent(cc.Sprite).spriteFrame = h;
p.setPosition(a, -30 + c);
p.angle = -s;
this.node.addChild(p);
cc.tween(p).to(.5, {
position: cc.v3(0, -30)
}).removeSelf().start();
}
cc.tween(this.node).delay(.5).call(function() {
o.popLabels(e);
}).start();
};
e.prototype.popLabels = function(t) {
for (var e = this, o = 0, i = this, s = 0; s < t.length; s++) {
var n = cc.instantiate(this.protoLabel), r = n.getComponent(cc.Label), a = p.getItem(Object.keys(t[s]), "item"), c = h.getText(a.Name);
for (var l in t[s]) r.string = h.getText(c) + "  *" + t[s][l];
n.setPosition(0, -40);
n.active = !0;
this.node.addChild(n);
cc.tween(n).hide().delay(.5 * i.curIdx).show().by(1.5, {
position: cc.v3(0, 100)
}).removeSelf().call(function() {
i.curIdx > 0 && (i.curIdx -= 1);
}).start();
o++;
i.curIdx += 1;
}
var d = .5 * o + 1;
cc.tween(this.node).delay(d).call(function() {
e.isExtracting = !1;
}).start();
};
e.prototype.addCompleteListeners = function() {};
e.prototype.jumpClickCallBack = function() {
if (this.randomMask.active) {
this.randomMask.active = !1;
this.mask.active = !1;
this.isExtracting = !1;
if (this.rewardData.hasOwnProperty("showAwardArr")) {
var t = this.rewardData.showAwardArr;
delete this.rewardData.showAwardArr;
this.popLabels1(t);
}
if (this._audioID) {
cc.audioEngine.stopEffect(this._audioID);
this._audioID = 0;
}
this.itemVec = [];
cc.Tween.stopAllByTarget(this.node);
this.resetAnim();
}
};
e.prototype.popLabels1 = function(t) {
for (var e = this, o = 0; o < t.length; o++) {
var i = cc.instantiate(this.protoLabel), s = i.getComponent(cc.Label), n = p.getItem(Object.keys(t[o]), "item"), r = h.getText(n.Name);
for (var a in t[o]) s.string = h.getText(r) + "  *" + t[o][a];
i.setPosition(0, -40);
i.active = !0;
this.node.addChild(i);
cc.tween(i).hide().delay(.5 * e.curIdx).show().by(1.5, {
position: cc.v3(0, 100)
}).removeSelf().call(function() {
e.curIdx > 0 && (e.curIdx -= 1);
}).start();
e.curIdx += 1;
}
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.imgAsset && this.imgAsset.decRef();
};
return n([ _ ], e);
}(u.UIComponent);
o.TurntableBase = M;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uiComSCript/PromptUI": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/mgrs/SoundMgr": void 0,
"../../../scripts/models/UserModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/net/HttpConst": void 0,
"../../../scripts/net/NetMgr": void 0
} ],