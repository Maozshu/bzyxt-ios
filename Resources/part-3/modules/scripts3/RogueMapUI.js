RogueMapUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "ffa8dwAht9A+ICU6GJ1NlJ8", "RogueMapUI");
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
var r = t("../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../scripts/mgrs/BundleMgr"), p = t("../../../scripts/gameconfigs/CFMgr"), l = t("../../../scripts/gameconfigs/LangMgr"), h = t("../../model3/RogueModel"), u = t("../../../scripts/gui/uicomponents/Alert"), d = t("../../utils3/RogueUtil"), g = t("../../model3/vos/RogueRoleInfo"), m = t("./Route"), f = cc._decorator, y = f.ccclass, v = (f.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "rogue/stage/RogueMapUI";
e.container = null;
e.mapNodes = {};
e.cover = null;
e.tip = null;
e.tipBox = null;
e.box = null;
e.nextBtn = null;
e.nextBtnTitle = null;
e.sName = null;
e.sIcon = null;
e.pIcon = null;
e.hLayout = null;
e.dLayout = null;
e.hItem = null;
e.dItem = null;
e.out = cc.v3();
e.route = null;
e.floor = 0;
e.curId = 0;
e.pId = 0;
e.stageMap = {};
e.showing = !1;
e.tipBtn = null;
e.lightItem = null;
e.layout = null;
e.eliteLayout = null;
e.elite = null;
e.spTip = null;
e.cIcon = null;
e.spTipTxt = null;
e.spImage = null;
e.bottomBox = null;
e.nextIds = null;
e.duration = .2;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
var e = this.getPathByNode("Bg/MapCross");
this.nextBtn = this.getPathByNode("Bg/bottomBox/box/btn");
this.nextBtnTitle = this.getPathByNode("Bg/bottomBox/box/btn/btnTitle").getComponent(cc.Label);
this.container = this.getPathByNode("Bg/scrollview/view/content");
this.bottomBox = this.getPathByNode("Bg/bottomBox");
this.box = this.getPathByNode("Bg/bottomBox/box");
this.sIcon = this.getPathByNode("Bg/bottomBox/box/point/icon");
this.pIcon = this.getPathByNode("Bg/bottomBox/box/point");
this.sName = this.getPathByNode("Bg/bottomBox/box/layout/name").getComponent(cc.Label);
this.hLayout = this.getPathByNode("Bg/bottomBox/box/des_0/hLayout");
this.dLayout = this.getPathByNode("Bg/bottomBox/box/des_1/dLayout");
this.hItem = this.getPathByNode("itemBox/star");
this.dItem = this.getPathByNode("itemBox/drop");
this.cover = this.getPathByNode("Bg/cover");
this.tipBox = this.getPathByNode("Bg/cover/frame");
this.tip = this.getPathByNode("Bg/cover/frame/label").getComponent(cc.Label);
this.tipBtn = this.getPathByNode("Bg/bottomBox/box/tip");
this.lightItem = this.getPathByNode("itemBox/node");
this.layout = this.getPathByNode("Bg/bottomBox/box/layout");
this.eliteLayout = this.getPathByNode("Bg/bottomBox/box/layout/eliteLayout");
this.elite = this.getPathByNode("itemBox/elite");
this.spTip = this.getPathByNode("Bg/bottomBox/spWalkTip");
this.spTipTxt = this.getPathByNode("Bg/bottomBox/spWalkTip/txt").getComponent(cc.Label);
this.cIcon = this.getPathByNode("Bg/bottomBox/spWalkTip/icon");
this.spTip.active = !1;
this.addButtonListen(e, this, this.onClose);
this.addButtonListen(this.container, this, this.onClickBlank);
this.addButtonListen(this.nextBtn, this, this.onClickNext);
this.addButtonListen(this.cover, this, this.onClickCover);
this.addButtonListen(this.tipBtn, this, this.onClickTip);
var o = p.getItem(h.RogueModel.difficulty, "rogue_level"), i = "ui/rogue/RogueMap" + o.pic, s = "ui/uiSpine/rogue/RogueMap" + o.pic, n = this.getPathByNode("MapTable"), r = this.getPathByNode("anim");
this.setSpriteFrame(n, i);
c.default.common.getInfoWithPath(s) ? this.setSkeletonData(r, s, "atk01", r.scale) : r.active = !1;
};
e.prototype.start = function() {
this.initMap();
this.bottomBox.getPosition(this.out);
this.out.y = -this.bottomBox.parent.height / 2 - this.bottomBox.height;
this.bottomBox.setPosition(this.out);
this.box.active = !1;
};
e.prototype.addEventListeners = function() {};
e.prototype.removeEventListeners = function() {};
e.prototype.onSelectEnd = function() {
var t = this.route.getNode(this.pId), e = this.route.getNode(this.curId);
if (e && e.level == t.level) this.traverse(); else {
h.RogueModel.enterNext();
this.onClose();
}
};
e.prototype.initMap = function() {
this.floor = h.RogueModel.floor;
this.curId = h.RogueModel.nowTrunkData.pId;
this.initDatas();
this.loadMap();
};
e.prototype.loadMap = function() {
var t = this, e = p.getItem(h.RogueModel.difficulty, "rogue_level"), o = h.RogueModel.mapData, i = this.getPathByNode("Bg/title"), s = 0;
for (var n in o) parseInt(n) > s && (s = parseInt(n));
i.getComponent(cc.Label).string = l.getText(6003146).replace(/\[1\]/, String(this.floor)).replace(/\[2\]/, String(s));
this.setSpriteFrame(this.pIcon, "ui/rogue/RoguePoint" + e.pic);
c.default.prefabs.load("rogue/stage/floor" + this.floor + "_" + this.route.group, cc.Prefab, function(i, s) {
var n = cc.instantiate(s);
t.container.addChild(n);
s.addRef();
t.paths[t.container.uuid] = s;
for (var r = o[t.floor], a = h.RogueModel.passPoints, c = 0; c < r.length; c++) {
var l = "", u = 0;
for (var d in r[c]) {
l = d;
u = r[c][d];
t.stageMap[l] = u;
}
var g = n.getChildByName(l);
if (g) {
var m = !!t.nextIds && t.nextIds.includes(parseInt(l)), f = cc.instantiate(t.lightItem), y = f.getChildByName("stageIcon1"), v = f.getChildByName("icon"), _ = p.getItem(u, "Rogue_trunk");
f.setPosition(0, 0);
g.addChild(f);
var M = f.getChildByName("light");
M.active = m;
m && cc.tween(M).by(.8, {
position: cc.v3(0, 10)
}).by(.8, {
position: cc.v3(0, -10)
}).union().repeatForever().start();
y.setPosition(0, 0);
t.mapNodes[l] = y;
y.getComponent(cc.Button) || y.addComponent(cc.Button);
t.addButtonListen(y, t, t.onClickMapNode, parseInt(l));
t.setSpriteFrame(y, "ui/rogue/RoguePoint" + e.pic);
t.setSpriteFrame(v, "ui/rogue/stageIcon" + _.icon);
m || a.includes(parseInt(l)) || t.changeSpriteMaterial(v, !0);
t.addElites(f, parseInt(l));
}
}
t.showSpWalkTip();
});
};
e.prototype.showSpWalkTip = function() {
var t = h.RogueModel.getSpWalkTimes();
this.spTip.active = t > 0;
var e = this.mapNodes[this.curId];
if (t <= 0 || !e) this.spTip.active = !1; else {
this.spTip.active = !0;
var o = e.parent.parent, i = p.getItem(g.RogueRoleInfo.career, "rogue_career");
this.setSpriteFrame(this.cIcon, "ui/rogue/" + i.pic);
this.spTipTxt.string = l.getText(6015422).replace(/\[1\]/, "" + t);
o.getPosition(this.out);
var s = new cc.Node();
this.container.addChild(s);
s.setAnchorPoint(.5, 0);
s.setPosition(this.out.x - 40, this.out.y + 40);
s.addComponent(cc.Sprite).trim = !1;
this.setSpriteFrame(s, "ui/rogue/" + i.pic, !0, function(t) {
if (t) {
var e = t.getOriginalSize();
s.setContentSize(.3 * e.width, .3 * e.height);
}
});
this.spImage = s;
}
};
e.prototype.traverse = function() {
var t = this;
if (this.spImage) {
this.setPageTouchable(!1);
this.hideStageDetails().then(function() {
var e = t.spImage.getPosition(), o = t.mapNodes[t.pId].parent.parent.getPosition();
o.x -= 40;
o.y += 60;
var i = cc.Vec2.distance(e, o), s = t.spImage.getComponent(cc.Sprite).spriteFrame, n = s ? s.getOriginalSize() : cc.size(50, 50);
cc.tween(t.spImage).to(.1, {
width: .1 * n.width,
height: .1 * n.height
}).delay(.5).to(i / 800, {
x: o.x,
y: o.y
}).to(.1, {
width: .3 * n.width,
height: .3 * n.height
}).delay(.3).call(function() {
h.RogueModel.enterNext();
t.onClose();
}).start();
});
}
};
e.prototype.addElites = function(t, e) {
var o = d.RogueUtil.getElites(e), i = this.stageMap[e], s = p.getItem(i, "Rogue_trunk");
if (o.length > 0 && 4001 != s.type) {
var n = t.getChildByName("eliteSmokeNode");
n.active = !0;
for (var r = n.getChildByName("pic"), a = 0; a < o.length; a++) {
var c = cc.instantiate(r), l = p.getItem(o[a], "rogue_elite");
this.setSpriteFrame(c, "ui/rogue/" + l.icon);
n.addChild(c);
a % 2 == 1 && (c.y = 15);
}
r.active = !1;
}
};
e.prototype.initDatas = function() {
var t = h.RogueModel.mapData, e = h.RogueModel.getSpWalkTimes() > 0;
(this.floor <= 0 || this.curId <= 0) && this.floor++;
var o = t[this.floor];
this.route = new m.Route(o);
if (this.route.isEnd(this.curId)) {
this.floor++;
o = t[this.floor];
this.route = new m.Route(o);
}
this.nextIds = this.route.getNexts(this.curId, e);
};
e.prototype.changeStageDes = function(t, e) {
var o = this;
this.showing = !0;
var i = this.stageMap[this.pId], s = p.getItem(i, "Rogue_trunk"), n = s.mapinfo, r = h.RogueModel.nextState && !!this.nextIds && this.nextIds.includes(t), a = this.route.getNode(this.curId), c = this.route.getNode(t), u = 4001 == s.type ? [] : d.RogueUtil.getElites(this.pId);
(!n || n.length < 2) && (n = [ 1, 1 ]);
this.nextBtn.active = r;
this.sName.string = l.getText(this.getStageName(s.icon));
this.nextBtnTitle.string = l.getText(a && a.level == c.level ? 6015453 : 6001891);
var g = n.length + u.length, m = function() {
if (--g <= 0) {
o.showing = !1;
e();
}
};
this.hLayout.destroyAllChildren();
for (var f = 0; f < n[0]; f++) {
var y = cc.instantiate(this.hItem);
this.hLayout.addChild(y);
}
this.dLayout.destroyAllChildren();
for (f = 1; f < n.length; f++) {
y = cc.instantiate(this.dItem);
this.dLayout.addChild(y);
this.addButtonListen(y, this, this.onClickDrop, n[f]);
this.setSpriteFrame(y, "ui/rogue/mapget" + n[f], !0, m);
}
this.setSpriteFrame(this.sIcon, "ui/rogue/stageIcon" + s.icon, !0, m);
this.eliteLayout.destroyAllChildren();
for (f = 0; f < u.length; f++) {
var v = cc.instantiate(this.elite), _ = p.getItem(u[f], "rogue_elite");
this.setSpriteFrame(v.getChildByName("pic"), "ui/rogue/" + _.icon, !0, m);
v.getChildByName("name").getComponent(cc.Label).string = l.getText(_.name);
this.addButtonListen(v, this, this.onClickElite, l.getText(_.description));
this.eliteLayout.addChild(v);
}
cc.log("point id " + this.pId + " trunk id " + i);
};
e.prototype.showStageDetails = function() {
var t = this;
this.showing = !0;
this.box.active = !0;
return new Promise(function(e) {
var o = t.bottomBox.parent;
t.bottomBox.getPosition(t.out);
t.out.y = -o.height / 2 - t.bottomBox.height;
t.bottomBox.setPosition(t.out);
var i = -o.height / 2;
cc.tween(t.bottomBox).to(t.duration, {
y: i
}).start();
t.scheduleOnce(function() {
t.showing = !1;
e();
}, t.duration);
});
};
e.prototype.hideStageDetails = function() {
var t = this;
this.showing = !0;
return new Promise(function(e) {
var o = t.bottomBox.parent;
t.bottomBox.getPosition(t.out);
t.out.y = -o.height / 2;
t.bottomBox.setPosition(t.out);
var i = -o.height / 2 - t.bottomBox.height;
cc.tween(t.bottomBox).to(t.duration, {
y: i
}).start();
t.scheduleOnce(function() {
t.box.active = !1;
t.showing = !1;
e();
}, t.duration);
});
};
e.prototype.onClickMapNode = function(t) {
var e = this;
if (!this.showing) {
var o = t.node.tag1;
if (this.mapNodes.hasOwnProperty(o)) if (this.pId != o && this.stageMap.hasOwnProperty(o)) {
this.pId = o;
if (this.box.active) {
this.hideStageDetails();
this.pId = 0;
} else this.changeStageDes(o, function() {
e.showStageDetails();
});
} else {
this.box.active && this.hideStageDetails();
this.pId = 0;
}
}
};
e.prototype.onClickBlank = function() {
if (this.box.active && !this.showing) {
this.hideStageDetails();
this.pId = 0;
}
};
e.prototype.onClickNext = function() {
h.RogueModel.nextState && this.pId > 0 && h.RogueModel.chooseMap(this.pId, h.RogueModel.isHide ? 1 : 0);
};
e.prototype.onClickCover = function() {
this.cover.active = !1;
};
e.prototype.onClickDrop = function(t) {
var e = t.node.tag1;
t.node.convertToWorldSpaceAR(cc.v2(0, 70), this.out);
this.cover.convertToNodeSpaceAR(this.out, this.out);
this.showTip(l.getText("20232100" + e), this.out.x, this.out.y);
};
e.prototype.onClickElite = function(t) {
t.node.convertToWorldSpaceAR(cc.v2(0, 70), this.out);
this.cover.convertToNodeSpaceAR(this.out, this.out);
this.showTip(t.node.tag1, this.out.x, this.out.y);
};
e.prototype.showTip = function(t, e, o) {
this.cover.active = !0;
this.tip.overflow = cc.Label.Overflow.NONE;
this.tip.string = t;
this.tip._forceUpdateRenderData();
var i = this.tip.node.width + 30, s = this.tip.node.height + 30;
if (i > 300) {
this.tip.overflow = cc.Label.Overflow.RESIZE_HEIGHT;
this.tip.node.width = 300;
this.tip._forceUpdateRenderData();
i = this.tip.node.width + 30;
s = this.tip.node.height + 30;
}
this.tipBox.setContentSize(i, s);
this.tipBox.setPosition(e, o);
};
e.prototype.onClickTip = function() {
var t = this.stageMap[this.pId], e = p.getItem(t, "Rogue_trunk"), o = this.getStageTip(e.icon);
o && u.default.show(o);
};
e.prototype.onClose = function() {
r.PopUpMgr.removePopUp(this.node);
};
e.prototype.getStageName = function(t) {
return "2024129" + (parseInt(t) > 9 ? "" : "0") + t;
};
e.prototype.getStageTip = function(t) {
var e = "2024129" + (parseInt(t) > 9 ? "" : "0") + t + 0;
return l.getText(e);
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
h.RogueModel.cleanMapUI();
};
return n([ y ], e);
}(a.UIComponent));
o.default = v;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../model3/RogueModel": "RogueModel",
"../../model3/vos/RogueRoleInfo": "RogueRoleInfo",
"../../utils3/RogueUtil": "RogueUtil",
"./Route": "Route"
} ],