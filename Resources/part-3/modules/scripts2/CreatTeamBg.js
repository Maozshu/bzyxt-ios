CreatTeamBg: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "cacf0sGbKxJ2L3gyFx+tdiz", "CreatTeamBg");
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
o.CreatTeamBg = void 0;
var r = t("../../../scripts/gui/uiComSCript/ComBgUI"), a = t("../../../scripts/core/events/MessageCenter"), c = t("../../../scripts/utils/EvName"), l = t("../../../scripts/mgrs/BundleMgr"), p = t("../../../scripts/models/CopyTeamModel"), h = t("../../../scripts/core/ui/mgrs/PopUpMgr"), d = t("../../../scripts/models/MultiPlayerModel"), u = cc._decorator.ccclass, g = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.selectIdx = -1;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.setHideTop();
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
d.MultiPlayerModel.isOpenTeam = !1;
};
e.prototype.onBack = function() {
h.PopUpMgr.removePopUp(this.node);
};
e.prototype.setData = function() {
var t = this;
l.default.prefabs.load("fuben/teamchoose", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
t.downNode.addChild(i);
i.addComponent("TeamChangeMenu");
});
this.showCurLayerUI(0);
};
e.prototype.showCurLayerUI = function(t) {
if (this.selectIdx != t) if (0 == t || 1 == t) this.showMiddleUI(t, []); else if (2 == t) {
this.midleNode.destroyAllChildren();
this.selectIdx = t;
p.CopyTeamModel.reqNearTeams();
}
};
e.prototype.showMiddleUI = function(t, e) {
this.midleNode.destroyAllChildren();
this.selectIdx = t;
2 == t ? this.addToMiddle("team", "NearTeamShowUI").then(function(t) {
t.setData(e);
}) : 1 == t ? this.addToMiddle("nearPlayer", "ShowNearPlayerUI").then(function(t) {
t.setData();
}) : 0 == t && this.addToMiddle("myteam", "TeamShowUI").then(function(t) {
t.setData();
});
};
e.prototype.addToMiddle = function(t, e) {
var o = this, i = "fuben/" + t;
return new Promise(function(t) {
l.default.prefabs.load(i, cc.Prefab, function(s, n) {
if (o.node && cc.isValid(o.node, !0) && !s) {
var r = cc.instantiate(n);
o.midleNode.addChild(r);
t(r.addComponent(e));
} else n && l.default.prefabs.release(i, cc.Prefab);
});
});
};
e.prototype.onCheckNearTearTeam = function(t, e) {
this.showMiddleUI(2, e);
};
e.prototype.onNearTeamChange = function(t, e) {
this.showCurLayerUI(e);
};
e.prototype.addEventListeners = function() {
a.MessageCenter.on(c.EvName.TEAM_PLAYER_LIST_EVENT, this.onCheckNearTearTeam, this);
a.MessageCenter.on(c.EvName.NEAR_TEAM_CHANGE_EVENT, this.onNearTeamChange, this);
};
e.prototype.removeEventListeners = function() {
a.MessageCenter.off(c.EvName.TEAM_PLAYER_LIST_EVENT, this.onCheckNearTearTeam, this);
a.MessageCenter.off(c.EvName.NEAR_TEAM_CHANGE_EVENT, this.onNearTeamChange, this);
};
return n([ u ], e);
}(r.ComBgUI);
o.CreatTeamBg = g;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gui/uiComSCript/ComBgUI": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/models/CopyTeamModel": void 0,
"../../../scripts/models/MultiPlayerModel": void 0,
"../../../scripts/utils/EvName": void 0
} ],