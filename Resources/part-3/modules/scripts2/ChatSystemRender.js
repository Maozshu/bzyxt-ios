ChatSystemRender: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "e164fKBWBNFs4inn9AWCuT/", "ChatSystemRender");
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
o.ChatSystemRender = void 0;
var r = t("./ChatCellBase"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/models/WorldChatModel"), l = cc._decorator.ccclass, p = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.chatObj = {};
e.curState = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
};
e.prototype.setDatas = function(t, e, o, i) {
this.chatObj = e;
this.curState = o;
var s;
this.curState && (s = e.hasOwnProperty("BattleType") && 4 == parseInt(e.BattleType) ? a.getText(4492) : t);
this.NameNode_label0.getComponent(cc.Label).string = s;
this.NameNode_label1.active = !1;
this.setSendContextStr(this.getConentString(e));
this.time && i.sendTime && c.WorldChatModel.setTime(i.sendTime, this.time);
};
e.prototype.getConentString = function(t) {
var e = t.Brief, o = e.PairRoleName[0], i = e.PairRoleName[1], s = parseInt(e.Result), n = "", r = parseInt(e.TimeLength), c = e.ExtraData.split(","), l = parseInt(e.PairRolePowerLevel[0]), p = parseInt(e.PairRolePowerLevel[1]), h = l < 10 ? "(" + a.getText(3904 + l) + ")" : "", d = p < 10 ? "(" + a.getText(3904 + p) + ")" : "";
if (t.hasOwnProperty("BattleType") && 4 == parseInt(t.BattleType)) {
h = "";
d = "";
}
var u = "", g = "";
if (s > 0) {
u = o + h;
g = i + d;
} else {
u = i + d;
g = o + h;
}
if (this.curState) {
n = (n = (n = 0 == s ? a.getText(4742) : r <= 30 ? a.getText(3205) : r > 30 && r <= 180 ? a.getText(3206) : a.getText(3207)).replace(/\[1\]/, u)).replace(/\[2\]/, g);
for (var f = 0; f < c.length; f++) parseInt(c[f]) > 0 && (n = n + "\n" + a.getText(c[f]).replace(/\[5\]/, s > 0 ? o : i));
} else n = a.getText(3215);
return n;
};
return n([ l ], e);
}(r.ChatCellBase);
o.ChatSystemRender = p;
cc._RF.pop();
}, {
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/models/WorldChatModel": void 0,
"./ChatCellBase": "ChatCellBase"
} ],