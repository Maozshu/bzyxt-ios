PlayerBubble: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "a5ef2tOYNJMtppYOdIj0r4U", "PlayerBubble");
var i, n = this && this.__extends || (i = function(t, e) {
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
}), r = this && this.__decorate || function(t, e, o, i) {
var n, r = arguments.length, a = r < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, o) : i;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(t, e, o, i); else for (var s = t.length - 1; s >= 0; s--) (n = t[s]) && (a = (r < 3 ? n(a) : r > 3 ? n(e, o, a) : n(e, o)) || a);
return r > 3 && a && Object.defineProperty(e, o, a), a;
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.PlayerBubble = void 0;
var a = t("../../../gameconfigs/LangMgr"), s = t("../../../core/events/MessageCenter"), l = t("../../../utils/EvName"), c = t("../../../models/UserModel"), p = t("../../../mgrs/GSceneMgr"), h = t("../../../mgrs/BundleMgr"), u = t("../../../utils/MadUtilsTS"), f = t("../../../utils/LayerMask"), d = cc._decorator.ccclass, g = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.roleData = {};
e.RoleId = null;
e.curPop = null;
e.loading = !1;
e.isMount = !1;
e.curDialogueUI = null;
return e;
}
e.prototype.onLoad = function() {
this.addEventListeners();
};
e.prototype.addEventListeners = function() {
s.MessageCenter.on(l.EvName.OPEN_BUBBLE_UI_EVENT, this.onBubbleUI, this);
};
e.prototype.removeEventListeners = function() {
s.MessageCenter.off(l.EvName.OPEN_BUBBLE_UI_EVENT, this.onBubbleUI, this);
};
e.prototype.start = function() {};
e.prototype.showRoleBaseUI = function(t) {
if (this.RoleId == t.roleID) {
this.roleData = t;
if (1121 != p.GSceneMgr.curSceneID && 1138 != p.GSceneMgr.curSceneID && 40038 != p.GSceneMgr.curSceneID && t.isShowName && t.hasOwnProperty("tag") && (2 == parseInt(t.tag) || 3 == parseInt(t.tag))) {
var e = c.UserModel.entity, o = a.getText(83).replace(/\[4\]/g, e.name) + a.getText(84).replace(/\[4\]/g, e.name);
3 == parseInt(t.tag) && (o = a.getText(85).replace(/\[4\]/g, e.name) + a.getText(86).replace(/\[4\]/g, e.name));
this.showTalkRoleContent(o);
}
}
};
e.prototype.showTalkRoleContent = function(t) {
this.onBubbleUI(null, {
str: t,
type: 1,
time: 5,
fightData: {
npcID: this.roleData.roleID
}
});
};
e.prototype.onBubbleUI = function(t, e) {
var o = this, i = 150;
this.isMount && (i = 200);
if (cc.isValid(this.node, !0) && this.node && this.node.parent && e.fightData && e.fightData.npcID == this.RoleId) {
this.curDialogueUI = null;
h.default.prefabs.load("FightDialogueUI", cc.Prefab, function(t, n) {
if (!t && cc.isValid(o.node, !0) && o.node && o.node.parent) {
var r = cc.instantiate(n);
u.MadUtilsTS.changeLayerFor(r, f.LayerMask.map);
r.setPosition(cc.v3(0, i));
o.curDialogueUI = r;
o.node.addChild(r);
r.setSiblingIndex(10);
r.addComponent("FightDialogueUI").setData(e);
}
});
}
};
e.prototype.showChatContentUI = function(t, e) {
var o = this;
void 0 === e && (e = 0);
var i = 160, n = this.getComponent("PlayerTitle");
n && (i = n.nameLabel.y + 10);
if (!this.loading && this.curPop && cc.isValid(this.curPop, !0)) this.curPop.getComponent("ShowMultiTalk").updaetStr(t.SendContext); else {
this.loading = !0;
h.default.prefabs.load("ShowMultiTalk", cc.Prefab, function(n, r) {
o.loading = !1;
if (!n && cc.isValid(o.node, !0)) {
var a = cc.instantiate(r);
o.curPop = a;
u.MadUtilsTS.changeLayerFor(a, f.LayerMask.map);
o.node.addChild(a);
a.setPosition(0, i + e);
a.setSiblingIndex(10);
a.addComponent("ShowMultiTalk").setDataStr(t.SendContext);
}
});
}
};
e.prototype.removBubbleUI = function() {
if (this.curDialogueUI) {
this.curDialogueUI.removeFromParent();
this.curDialogueUI = null;
}
};
e.prototype.onDestroy = function() {
this.removeEventListeners();
};
return r([ d ], e);
}(cc.Component);
o.PlayerBubble = g;
cc._RF.pop();
}, {
"../../../core/events/MessageCenter": "MessageCenter",
"../../../gameconfigs/LangMgr": "LangMgr",
"../../../mgrs/BundleMgr": "BundleMgr",
"../../../mgrs/GSceneMgr": "GSceneMgr",
"../../../models/UserModel": "UserModel",
"../../../utils/EvName": "EvName",
"../../../utils/LayerMask": "LayerMask",
"../../../utils/MadUtilsTS": "MadUtilsTS"
} ],