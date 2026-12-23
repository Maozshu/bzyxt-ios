AlertPlayerAvatar: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "aedd7fs+EVNDLx5HF6ms/YB", "AlertPlayerAvatar");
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
o.AlertPlayerAvatar = void 0;
var r = t("../../../scripts/gamescenes/objects/roles/PlayerAvatar"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/gameconfigs/CFMgr"), p = t("../../../scripts/gamescenes/objects/components/PlayerBubble"), l = t("../../mgrs3/GoodEvilMgr"), h = t("../../../scripts/gamescenes/objects/components/Runner"), u = t("../../../scripts/mgrs/GSceneMgr"), d = t("../../../scripts/models/vos/RoleBaseInfo"), g = cc._decorator, m = g.ccclass, f = (g.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.spotId = -1;
e.talkStr = "";
e.strsArr = [];
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
};
e.prototype.start = function() {
this.getComponent(h.Runner).speed = 0;
};
e.prototype.refreshLook = function(e, o, i, s) {
void 0 === o && (o = !0);
void 0 === i && (i = "stand_F");
t.prototype.refreshLook.call(this, e, o, i, s);
this.armatureNode.active = !0;
this.setPlayer();
var n = this.getComponent("PlayerTitle");
if (n) {
n.RoleId = this.roleData.roleID;
n.showRoleBaseUI(this.roleData);
}
var r = this.getComponent("PlayerBubble");
r && (r.RoleId = this.roleData.roleID);
this.alert();
};
e.prototype.registerSpotId = function(t) {
this.spotId = t;
l.GoodEvilMgr.addAlertPlayer(this, t);
};
e.prototype.setTalkData = function(t) {
this.strsArr = [];
for (var e = 0; e < t.length; e++) {
var o = t[e], i = c.getItem(o, "mapNpcTalk");
this.strsArr = this.strsArr.concat(i.text);
}
};
e.prototype.alert = function() {
var t = this.strsArr[Math.floor(Math.random() * this.strsArr.length)], e = a.getText(t).replace(/\[mapnpc\]/, d.RoleBaseInfo.userName);
this.getComponent(p.PlayerBubble).showChatContentUI({
SendContext: e
});
};
e.prototype.removeSelf = function() {
var t;
null === (t = u.GSceneMgr.scene) || void 0 === t || t.removeFromScene(this.node);
};
e.prototype.onDestroy = function() {
l.GoodEvilMgr.removeAlertPlayer(this.spotId);
};
return n([ m ], e);
}(r.PlayerAvatar));
o.AlertPlayerAvatar = f;
cc._RF.pop();
}, {
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gamescenes/objects/components/PlayerBubble": void 0,
"../../../scripts/gamescenes/objects/components/Runner": void 0,
"../../../scripts/gamescenes/objects/roles/PlayerAvatar": void 0,
"../../../scripts/mgrs/GSceneMgr": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../mgrs3/GoodEvilMgr": "GoodEvilMgr"
} ],