FollowerDialogueUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "c1bb9UCqgtARriEA9l5g2Vt", "FollowerDialogueUI");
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
}, r = this && this.__read || function(t, e) {
var o = "function" == typeof Symbol && t[Symbol.iterator];
if (!o) return t;
var i, s, n = o.call(t), r = [];
try {
for (;(void 0 === e || e-- > 0) && !(i = n.next()).done; ) r.push(i.value);
} catch (t) {
s = {
error: t
};
} finally {
try {
i && !i.done && (o = n.return) && o.call(n);
} finally {
if (s) throw s.error;
}
}
return r;
}, a = this && this.__spread || function() {
for (var t = [], e = 0; e < arguments.length; e++) t = t.concat(r(arguments[e]));
return t;
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.FollowerDialogueUI = void 0;
var c = t("../../../scripts/gameconfigs/LangMgr"), p = t("../../../scripts/gameconfigs/CFMgr"), l = t("../../../scripts/gui/uicomponents/UIComponent"), h = t("../../../scripts/mgrs/GSceneMgr"), u = t("./FollowTrigger"), d = t("../../../scripts/models/TaskSystemMgr"), g = t("../../../scripts/gamescenes/objects/components/PStater"), m = t("../../../scripts/models/vos/RoleBaseInfo"), f = t("../../../scripts/models/MultiPlayerModel"), y = cc._decorator, v = y.ccclass, _ = (y.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.bubbleNode = null;
e.labelNode = null;
e.label = null;
e.scheduling = !1;
e._parentSc = null;
e.triggers = {};
e.timer = 0;
e.showCount = 0;
e.out = cc.v2();
e.area = cc.rect();
e.showing = !1;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
var e = cc.assetManager.getBundle("delegateBundle");
if (e) {
var o = e.get("prefabs/delegateDialogueUI");
o && o.addRef();
}
this.getPathByNode("Label").active = !1;
this.bubbleNode = this.getPathByNode("bubble");
this.labelNode = this.getPathByNode("bubble/label");
this.label = this.labelNode.getComponent(cc.Label);
this.initTalkEvts();
this.AIaction(3, h.GSceneMgr.curSceneID);
};
e.prototype.reuse = function() {
this.initTalkEvts();
this.AIaction(3, h.GSceneMgr.curSceneID);
};
e.prototype.setData = function(t) {
this._parentSc = t;
};
e.prototype.showStr = function(t) {
if (cc.isValid(this.bubbleNode, !0)) {
this.showing = !0;
this.bubbleNode.active = !0;
this.label.string = t;
this.scheduling && this.unschedule(this.hideStr);
this.scheduling = !0;
this.scheduleOnce(this.hideStr, 4);
}
};
e.prototype.hideStr = function() {
this.showing = !1;
this.scheduling = !1;
this.bubbleNode.active = !1;
};
e.prototype.update = function(t) {
if (!this.showing) if (this._parentSc.getRunState() == g.State.STATE_IDLE) {
this.timer += t;
this.AIaction(5);
this.timer > 5 && this.showCount++;
} else {
this.timer = 0;
this.showCount = 0;
this.AIaction(1);
}
};
e.prototype.AIaction = function(t) {
for (var e = [], o = 1; o < arguments.length; o++) e[o - 1] = arguments[o];
if (this.bubbleNode) {
var i = this._parentSc.helperId;
if (!(i <= 0)) {
var s = p.getItem(i, "helper").act, n = p.helperActionGroups, r = [];
for (var l in n) for (var h = n[l], u = 0; u < h.length; u++) {
var d = h[u];
if (s.includes(d.id) && d.type1[0] == t && (2 != d.talkname || f.MultiPlayerModel.existOthers()) && this.checkCondition_1.apply(this, a([ d.id, d.type1 ], e)) && this.checkCondition_2(d.type2)) {
r.push(d);
break;
}
}
if (!(r.length <= 0)) {
var g = r[Math.floor(Math.random() * r.length)];
if (this.randomChance(g.rate)) {
var y = 1 == g.talkname ? m.RoleBaseInfo.userName : f.MultiPlayerModel.getRandomName(this._parentSc.masterId);
if (!y || y.length <= 0) {
cc.log("附近没人啊！！！");
return;
}
var v = g.text, _ = v[Math.floor(Math.random() * v.length)], M = c.getText(_).replace(/\[1\]/, y);
this.showStr(M);
this._parentSc.forceAct(g.act);
}
}
}
}
};
e.prototype.randomChance = function(t) {
var e = !1;
1 == t ? e = !0 : Math.random() < t && (e = !0);
return e;
};
e.prototype.initTalkEvts = function() {
this.triggers = {};
var t = this._parentSc.helperId, e = p.getItem(t, "helper").act, o = p.helperActionGroups;
for (var i in o) for (var s = o[i], n = 0; n < s.length; n++) {
var r = s[n];
if (e.includes(r.id)) {
var a = r.type1;
if (1 == a[0]) {
var c = h.GSceneMgr.scene.getNpcById(a[1]);
if (!c) continue;
c.getPosition(this.out);
var l = 2 * a[2] + 1, d = 80 * l, g = 80 * l, m = this.out.x - d / 2, f = this.out.y - g / 2;
this.triggers[r.id] = new u.FollowTrigger(m, f, d, g);
}
}
}
};
e.prototype.checkCondition_1 = function(t, e) {
for (var o = [], i = 2; i < arguments.length; i++) o[i - 2] = arguments[i];
var s = !1, n = e[0];
switch (n) {
case 1:
this._parentSc.master.getPosition(this.out);
this.area.x = this.out.x;
this.area.y = this.out.y;
this.area.width = 1;
this.area.height = 1;
var r = this.triggers[t];
if (!r) break;
r.checkHit(this.area) && (s = !0);
break;

case 2:
var a = o[0];
a == e[1] && (s = !0);
break;

case 3:
var c = o[0];
c == e[1] && (s = !0);
break;

case 4:
o[0] || (s = !0);
break;

case 5:
this.checkTimer() && (s = !0);
break;

case 6:
o[0] && (s = !0);
}
return s;
};
e.prototype.checkCondition_2 = function(t) {
return "0" == t || !t || d.default.checkAttribute(t);
};
e.prototype.checkTimer = function() {
return this.timer > 5 && this.showCount <= 0;
};
e.prototype.onDestroy = function() {
var t = cc.assetManager.getBundle("delegateBundle");
if (t) {
var e = t.get("prefabs/delegateDialogueUI");
e && e.decRef();
}
};
return n([ v ], e);
}(l.UIComponent));
o.FollowerDialogueUI = _;
cc._RF.pop();
}, {
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gamescenes/objects/components/PStater": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/GSceneMgr": void 0,
"../../../scripts/models/MultiPlayerModel": void 0,
"../../../scripts/models/TaskSystemMgr": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"./FollowTrigger": "FollowTrigger"
} ],