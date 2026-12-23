StealPanel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "1a83dCcP+FHRbssuXG3lJSk", "StealPanel");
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
o.StealPanel = void 0;
var r = t("../../../scripts/core/events/MessageCenter"), a = t("../../../scripts/core/ui/mgrs/PopUpMgr"), c = t("../../../scripts/gameconfigs/CFMgr"), l = t("../../../scripts/gameconfigs/LangMgr"), p = t("../../../scripts/utils/EvName"), h = t("../../../scripts/gui/uicomponents/UIComponent"), d = t("../../../scripts/models/StealModel"), u = t("../../../scripts/gui/uicomponents/Alert"), g = t("../../../scripts/models/IntimacyModel"), f = t("../../../scripts/mgrs/BundleMgr"), m = t("../../../scripts/models/ChiefDiscipleModel"), v = t("../../../scripts/mgrs/StoryDialogMgr"), y = t("../../../scripts/mgrs/GSceneMgr"), I = t("../../../scripts/mgrs/BattleMgr"), b = cc._decorator, C = b.ccclass, _ = (b.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "stealUI/StealPanelUI";
e.npcNameLabel = null;
e.npc = null;
e.bag = null;
e.levelLabel = null;
e.steal1 = null;
e.steal2 = null;
e.operNode = null;
e.closeBtn = null;
e.tanhaoBtn = null;
e.gear = null;
e.spriteFrame = null;
e.anim = null;
e.idle = !0;
e.radius = 30;
e.ready2Close = !1;
e.requestingStr = !1;
e.npcID = 0;
e.npcLv = 0;
e.rage = 0;
e.stealLv = 0;
e.bagSpeed = 200;
e.speed = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.operNode = this.getPathByNode("steal");
this.npcNameLabel = this.getPathByNode("steal/npcName").getComponent(cc.Label);
this.npc = this.getPathByNode("steal/npc").getComponent(cc.Sprite);
this.bag = this.getPathByNode("steal/bag");
this.closeBtn = this.getPathByNode("steal/close");
this.tanhaoBtn = this.getPathByNode("steal/tanhao");
this.levelLabel = this.getPathByNode("steal/StealGear/level").getComponent(cc.Label);
this.gear = this.getPathByNode("steal/StealGear").getComponent("StealGear");
this.steal1 = this.getPathByNode("steal/steal1");
this.steal2 = this.getPathByNode("steal/steal2");
this.steal1.active = !1;
this.steal2.active = !1;
this.node.on(cc.Node.EventType.TOUCH_START, this.onTouchStart, this);
this.node.on(cc.Node.EventType.TOUCH_END, this.onTouchEnd, this);
};
e.prototype.start = function() {
var t = this;
this.bag.setPosition(Math.ceil(-271.56), this.bag.getPosition().y);
this.addButtonListen(this.closeBtn, this, function() {
1 != t.gear.state && a.PopUpMgr.removePopUp(t.node);
});
this.addButtonListen(this.tanhaoBtn, this, function() {
u.default.show(l.getText(3518));
});
};
e.prototype.addEventListeners = function() {
r.MessageCenter.on(p.EvName.ON_REQ_STRETCH, this.onReqStretch, this);
r.MessageCenter.on(p.EvName.ON_RAGE_CHANGE, this.onRageChange, this);
};
e.prototype.removeEventListeners = function() {
r.MessageCenter.off(p.EvName.ON_REQ_STRETCH, this.onReqStretch, this);
r.MessageCenter.off(p.EvName.ON_RAGE_CHANGE, this.onRageChange, this);
};
e.prototype.onTouchStart = function() {
return !0;
};
e.prototype.onTouchEnd = function() {
if (this.ready2Close) a.PopUpMgr.removePopUp(this.node); else if (0 == this.gear.state || 4 == this.gear.state) {
this.requestingStr = !0;
this.gear.handWait();
d.StealModel.reqStretch(this.npcID);
}
};
e.prototype.onReqStretch = function(t, e) {
var o = e;
this.gear.stretch();
this.idle = !1;
this.rage = o;
this.requestingStr = !1;
};
e.prototype.onRageChange = function(t, e) {
var o = this, i = e, s = i.angry;
this.rage = s;
var n = c.getStealNpcInfo(this.npcLv).anger;
if (!i.hasOwnProperty("rewardArray")) {
var r = this.rage / n > .5 ? this.steal1 : this.steal2;
r.active = !0;
if (this.anim) {
this.anim.stop();
this.anim = null;
r.opacity = 255;
r.active = !0;
}
this.anim = cc.tween(r).sequence(cc.tween().to(2, {
opacity: 0
}, {
easing: "fade"
}), cc.tween().call(function() {
r.active = !1;
r.opacity = 255;
})).start();
}
if (this.rage >= n && !i.win) {
g.default.setNcpIntimacy(this.npcID, i.feel);
d.StealModel.inPrison = !0;
a.PopUpMgr.removePopUp(this.node);
if (m.ChiefDiscipleModel.judgeChiefDiscipleState(this.npcID)) m.ChiefDiscipleModel.chiefDiscipleBattle(function(t) {
o.afterBattle(t);
}); else {
var l = {
npcData: d.StealModel.npcData,
npcID: d.StealModel.npcData.NpcID,
npcSceneID: d.StealModel.npcSceneID
};
I.BattleMgr.startNpcFight(l).then(function(t) {
o.afterBattle(t);
});
}
}
if (i.hasOwnProperty("rewardArray")) {
v.default.addDialogEvent("1500209", this.npcID, function() {
a.PopUpMgr.removePopUp(o.node);
v.default.addShowRewardUI1(i.rewardArray, 0, {});
});
this.ready2Close = !0;
}
};
e.prototype.afterBattle = function(t) {
t.win || t.esc ? d.StealModel.reqFree() : c.getItem(this.npcID, "npc").catch && v.default.addDialogEvent("1500206", 0, function() {
y.GSceneMgr.mode = 0;
y.GSceneMgr.go2Scene(2092);
});
};
e.prototype.setData = function(t) {
var e = this, o = t.npcID, i = t.npclv, s = t.rage, n = t.stealLv;
this.npcID = o;
this.npcLv = i;
this.rage = s;
this.stealLv = n;
var r = c.getStealNpcInfo(i), a = c.getItem(this.stealLv, "steallevel");
this.bagSpeed = r.speed - a.reduce;
var p = c.getItem(this.npcID, "npc");
this.npcNameLabel.string = l.getText(p.NpcName);
f.default.colorBd.load("npcs/" + p.ModelID, cc.SpriteFrame, function(t, o) {
o.addRef();
e.spriteFrame && e.spriteFrame.decRef();
e.spriteFrame = o;
e.npc.spriteFrame = o;
});
this.levelLabel.string = "lv." + this.stealLv;
this.gear.stretchSpeed = a.speed;
this.speed = this.bagSpeed;
};
e.prototype.update = function(t) {
if (!this.requestingStr) {
var e = this.operNode.getContentSize(), o = e.width, i = e.height, s = this.bag.getPosition();
if (this.bag.active) {
var n = this.bag.position.x;
if ((n += this.speed * t) < Math.ceil(60 - o / 2)) {
n = Math.ceil(60 - o / 2);
this.speed = this.bagSpeed;
} else if (n > Math.ceil(o / 2 - 60)) {
n = Math.ceil(o / 2 - 60);
this.speed = -this.bagSpeed;
}
this.bag.setPosition(n, s.y);
}
if (!this.idle && 1 == this.gear.state) {
var r = this.gear.getHandPos(), a = this.bag.getPosition();
if (Math.pow(r.x - a.x, 2) + Math.pow(r.y - a.y, 2) < Math.pow(this.radius + 10, 2)) {
this.bag.active = !1;
this.gear.catchBag();
d.StealModel.reqSteal(this.npcID, 1);
} else if (r.x + o / 2 <= this.radius || r.y + i / 2 <= this.radius || r.x + o / 2 >= o - this.radius) {
this.gear.unstretch();
d.StealModel.reqSteal(this.npcID, 0);
}
}
}
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
if (this.spriteFrame) {
this.spriteFrame.decRef();
this.spriteFrame = null;
}
};
return n([ C ], e);
}(h.UIComponent));
o.StealPanel = _;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BattleMgr": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/GSceneMgr": void 0,
"../../../scripts/mgrs/StoryDialogMgr": void 0,
"../../../scripts/models/ChiefDiscipleModel": void 0,
"../../../scripts/models/IntimacyModel": void 0,
"../../../scripts/models/StealModel": void 0,
"../../../scripts/utils/EvName": void 0
} ],