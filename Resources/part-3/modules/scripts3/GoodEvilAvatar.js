GoodEvilAvatar: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "a04a93gpdhLE5X8X5fI9C9t", "GoodEvilAvatar");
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
o.GoodEvilAvatar = void 0;
var r = t("../../../../scripts/gamescenes/objects/roles/PlayerAvatar"), a = t("../../../../scripts/utils/EvName"), c = t("../../../model3/GoodEvilModel"), p = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), l = t("../../../../scripts/mgrs/LayerMgr"), h = t("../../../../scripts/core/events/CustomEvent"), u = t("../../../../scripts/gamescenes/maputils/MapUtils"), d = t("../../../../scripts/mgrs/GSceneMgr"), g = t("../../../../scripts/gamescenes/helpers/TouchHelper"), m = t("../../../../scripts/core/pathfinding/PathUtils"), f = t("../../maputils3/GoodEvilUtil"), y = t("../../../../scripts/gamescenes/objects/components/Runner"), v = t("../../../../scripts/gamescenes/objects/components/PStater"), _ = t("../../../../scripts/gameconfigs/CFMgr"), M = t("../../../../scripts/utils/SpineUtils"), C = t("../../../../scripts/models/ActiveModel"), I = t("../../../../scripts/gui/uicomponents/Alert"), b = t("../../../../scripts/gameconfigs/LangMgr"), N = cc._decorator.ccclass, T = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.bubble = null;
e.runner = null;
e.ngSpine = null;
e.needChangeWalkState = !0;
e.stopTaunt = !1;
e.needPauseWalk = !1;
return e;
}
e.prototype.start = function() {
t.prototype.start.call(this);
this.bubble = this.getComponent("PlayerBubble");
this.runner = this.getComponent("Runner");
this.ngSpine = this.node.getChildByName("ngSpine").getComponent(sp.Skeleton);
this.setNGAnim();
this.schedule(this.showTaunt, 7);
this.scheduleOnce(this.walk, 1);
this.scheduleOnce(this.changeWalkState, this.getStopTime());
};
e.prototype.playAnim = function() {
t.prototype.playAnim.call(this);
this.setNGAnim();
};
e.prototype.setNGAnim = function() {
var t = this, e = c.GoodEvilModel.playerInfo.dregreeLevel, o = this.getComponent(v.PStater).state;
if (this.getComponent(y.Runner).isJump || o != v.State.STATE_IDLE || 4 != e && 5 != e) this.ngSpine.node.active = !1; else {
this.ngSpine.node.setScale(cc.v3(1.5 * this.scale, 1.5 * this.scale, 1));
var i = _.getItem(e, "degree").performance1;
if (this.ngSpine.skeletonData && this.ngSpine.skeletonData.name == i) {
this.ngSpine.node.active = !0;
return;
}
var s = "ui/degree/" + i + "/" + i;
M.SpineUtils.setSkeletonData(this.ngSpine.node, s, function() {
t.ngSpine.node.active = !0;
t.ngSpine.setAnimation(0, "1", !0);
});
}
};
e.prototype.update = function(e) {
t.prototype.update.call(this, e);
if (!this.needPauseWalk && this.needChangeWalkState) {
this.scheduleOnce(this.changeWalkState, this.getStopTime());
this.needChangeWalkState = !1;
}
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.unschedule(this.showTaunt);
};
e.prototype.getStopTime = function() {
return Math.random() + 2;
};
e.prototype.changeWalkState = function() {
this.needChangeWalkState = !0;
this.needPauseWalk || (this.runner.isMoving ? this.runner.pause() : this.runner.resume());
};
e.prototype.walk = function() {
var t = this, e = d.GSceneMgr.scene.grid, o = f.GoodEvilUtil.getRandomWalkPos(), i = e.getNode(o.x, o.y);
e.setEndNode(o.x, o.y);
var s = u.MapUtils.gameCoor2Grid(this.node.x, this.node.y, this.out);
e.setStartNode(s.x, s.y);
var n = d.GSceneMgr.scene.getComponent(g.TouchHelper), r = n._astar;
if (r.findPath(e)) {
var a = m.PathUtils.beautifyPath(r.path, e, !1), c = u.MapUtils.grid2GCenterCoor(i.x, i.y, this.out), p = n.getPathPoints(a, c.x, c.y);
this.runner.headTo(c.x, c.y, p).then(function() {
t.walk();
});
}
};
e.prototype.showBubble = function(t, e) {
this.bubble.onBubbleUI(null, {
str: t,
type: 1,
time: 2,
fightData: {
npcID: this.roleData.roleID
},
cb: e
});
};
e.prototype.showTaunt = function() {
this.stopTaunt || this.showBubble(f.GoodEvilUtil.getTalkStr());
};
e.prototype.showFightTalk = function(t) {
this.stopTaunt = !0;
this.bubble.removBubbleUI();
this.bubble.onBubbleUI(null, {
str: f.GoodEvilUtil.getFightTalkStr(),
type: 99,
time: 2,
fightData: {
npcID: this.roleData.roleID
},
cb: t
});
};
e.prototype.touchEnd = function() {
var t = new h.CustomEvent(a.EvName.SCENEOBJ_TAPPED, !0);
t.data = this.sceneID;
this.node.dispatchEvent(t);
return !0;
};
e.prototype.reaction = function() {
var t = this;
if (1008 == d.GSceneMgr.curSceneID && C.ActiveModel.getSaveVillageState()) I.default.show(b.getText("1013")); else {
this.needPauseWalk = !0;
this.runner.pause();
cc.assetManager.getBundle("prefabs").load("goodEvil/goodEvilTask/GoodEvilAlertUI", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
i.getComponent("GoodEvilAlertUI").setData(1);
p.PopUpMgr.addPopUp(i, l.LayerMgr.popUpLayer, p.Modal.Transparent, !0, !1, function() {
if (t && t.node) {
t.needPauseWalk = !1;
t.runner.resume();
}
});
});
}
};
return n([ N ], e);
}(r.PlayerAvatar);
o.GoodEvilAvatar = T;
cc._RF.pop();
}, {
"../../../../scripts/core/events/CustomEvent": void 0,
"../../../../scripts/core/pathfinding/PathUtils": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gamescenes/helpers/TouchHelper": void 0,
"../../../../scripts/gamescenes/maputils/MapUtils": void 0,
"../../../../scripts/gamescenes/objects/components/PStater": void 0,
"../../../../scripts/gamescenes/objects/components/Runner": void 0,
"../../../../scripts/gamescenes/objects/roles/PlayerAvatar": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/mgrs/GSceneMgr": void 0,
"../../../../scripts/mgrs/LayerMgr": void 0,
"../../../../scripts/models/ActiveModel": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../../scripts/utils/SpineUtils": void 0,
"../../../model3/GoodEvilModel": "GoodEvilModel",
"../../maputils3/GoodEvilUtil": "GoodEvilUtil"
} ],