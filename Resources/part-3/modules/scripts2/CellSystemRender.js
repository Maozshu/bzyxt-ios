CellSystemRender: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "e965eQ/O/1M5b9VRUxaHU6K", "CellSystemRender");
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
o.CellSystemRender = void 0;
var r = t("../../../scripts/gameconfigs/LangMgr"), a = t("../../../scripts/models/WorldChatModel"), c = t("./ChatCellBase"), l = cc._decorator.ccclass, p = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.curState = !1;
e.chatObj = {};
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.curState = !1;
this.chatObj = {};
};
e.prototype.setDatas = function(t, e, o, i) {
this.curState = o;
this.chatObj = e;
var s = r.getText(3216);
this.curState && (s = e.hasOwnProperty("BattleType") && 4 == parseInt(e.BattleType) ? r.getText(4492) : t);
this.NameNode_label0.getComponent(cc.Label).string = s;
this.NameNode_label1.active = !1;
this.setSendContextStr(this.getDesContent());
this.addButtonListen(this.sprite1, this, this.playBattleVideo.bind(this));
this.time && i.sendTime && a.WorldChatModel.setTime(i.sendTime, this.time);
};
e.prototype.getDesContent = function() {
var t = this.chatObj.Brief, e = t.PairRoleName[0], o = t.PairRoleName[1], i = parseInt(t.Result), s = "", n = parseInt(t.TimeLength), a = t.ExtraData.split(","), c = parseInt(t.PairRolePowerLevel[0]), l = parseInt(t.PairRolePowerLevel[1]), p = c < 10 ? "(" + r.getText(3904 + c) + ")" : "", h = l < 10 ? "(" + r.getText(3904 + l) + ")" : "";
if (this.chatObj.hasOwnProperty("BattleType") && 4 == parseInt(this.chatObj.BattleType)) {
p = "";
h = "";
}
var d = "", u = "";
if (i > 0) {
d = e + p;
u = o + h;
} else {
d = o + h;
u = e + p;
}
if (this.curState) {
s = (s = (s = 0 == i ? r.getText(4742) : n <= 30 ? r.getText(3205) : n > 30 && n <= 180 ? r.getText(3206) : r.getText(3207)).replace(/\[1\]/, d)).replace(/\[2\]/, u);
for (var g = 0; g < a.length; g++) parseInt(a[g]) > 0 && (s = s + "\n" + r.getText(a[g]).replace(/\[5\]/, i > 0 ? e : o));
} else s = r.getText(3215);
return s;
};
e.prototype.playBattleVideo = function() {
var t = this.chatObj.Brief, e = 0;
this.chatObj.hasOwnProperty("BattleType") && 4 == parseInt(this.chatObj.BattleType) && (e = 1);
if (t && this.chatObj.hasOwnProperty("RecordId")) {
var o = 1;
t.hasOwnProperty("RoundCount") && (o = parseInt(t.RoundCount));
a.WorldChatModel.reqLookVideo(this.chatObj.RecordId, o, e);
}
};
return n([ l ], e);
}(c.ChatCellBase);
o.CellSystemRender = p;
cc._RF.pop();
}, {
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/models/WorldChatModel": void 0,
"./ChatCellBase": "ChatCellBase"
} ],