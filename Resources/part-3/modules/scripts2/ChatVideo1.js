ChatVideo1: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "081b6j/rmJJ071CPQ2MuwaG", "ChatVideo1");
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
o.ChatVideo1 = void 0;
var r = t("../../../scripts/gameconfigs/LangMgr"), a = t("../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../scripts/models/RoleOtherInfo"), l = t("../../../scripts/models/WorldChatModel"), p = cc._decorator, h = p.ccclass, d = (p.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.spriteBG_spritePlayer1_labelName1 = null;
e.spriteBG_spritePlayer2_labelName2 = null;
e.spriteBG_spritePlayer2_spriteWin2 = null;
e.spriteBG_spritePlayer1_spriteWin1 = null;
e.spriteBG_labelDate = null;
e.spriteBG_labelFire = null;
e.playBtn = null;
e.fightData = {};
e.svrState = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.spriteBG_spritePlayer1_labelName1 = this.getPathByNode("spriteBG/spritePlayer1/labelName1");
this.spriteBG_spritePlayer2_labelName2 = this.getPathByNode("spriteBG/spritePlayer2/labelName2");
this.spriteBG_spritePlayer2_spriteWin2 = this.getPathByNode("spriteBG/spritePlayer2/spriteWin2");
this.spriteBG_spritePlayer1_spriteWin1 = this.getPathByNode("spriteBG/spritePlayer1/spriteWin1");
this.spriteBG_labelDate = this.getPathByNode("spriteBG/labelDate");
this.spriteBG_labelFire = this.getPathByNode("spriteBG/labelFire");
this.playBtn = this.getPathByNode("spriteBG/spritePlay");
this.addButtonListen(this.playBtn, this, this.onPlayBattle.bind(this));
};
e.prototype.onPlayBattle = function() {
var t = this.fightData.Brief, e = 1;
t.hasOwnProperty("RoundCount") && (e = parseInt(t.RoundCount));
l.WorldChatModel.reqLookVideo(this.fightData.RecordId, e, this.svrState);
};
e.prototype.dataChanged = function(t, e) {
void 0 === e && (e = 0);
this.svrState = e;
this.fightData = t;
var o = t.Brief, i = c.RoleOtherInfo.changeInputWordStr(o.PairRoleName[0]), s = c.RoleOtherInfo.changeInputWordStr(o.PairRoleName[1]), n = parseInt(o.Result), a = this.showMinuSecond(1e3 * parseInt(o.TimeLength)), l = new Date(1e3 * o.CreateTime), p = l.getFullYear() + "/" + (l.getMonth() + 1) + "/" + l.getDate(), h = t.HotValue > 999 ? "999+" : t.HotValue.toString(), d = parseInt(o.PairRolePowerLevel[0]), u = parseInt(o.PairRolePowerLevel[1]), g = d < 10 && d > 0 ? "(" + r.getText(3904 + d) + ")" : "", f = u < 10 && u > 0 ? "(" + r.getText(3904 + u) + ")" : "";
this.spriteBG_spritePlayer1_labelName1.getComponent(cc.Label).string = "[" + i + "]" + g;
this.spriteBG_spritePlayer2_labelName2.getComponent(cc.Label).string = "[" + s + "]" + f;
if (n > 0) {
this.spriteBG_spritePlayer1_spriteWin1.active = !0;
this.spriteBG_spritePlayer2_spriteWin2.active = !1;
} else {
this.spriteBG_spritePlayer1_spriteWin1.active = !1;
this.spriteBG_spritePlayer2_spriteWin2.active = !0;
}
this.spriteBG_labelDate.getComponent(cc.Label).string = p + " " + a;
this.spriteBG_labelFire.getComponent(cc.Label).string = h;
};
e.prototype.showMinuSecond = function(t) {
var e = Math.floor(t / 1e3), o = Math.floor(e / 60), i = Math.floor(e % 3600 % 60);
return (o > 9 ? o : "0" + o.toString()) + ":" + (i > 9 ? i : "0" + i.toString());
};
return n([ h ], e);
}(a.UIComponent));
o.ChatVideo1 = d;
cc._RF.pop();
}, {
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/RoleOtherInfo": void 0,
"../../../scripts/models/WorldChatModel": void 0
} ],