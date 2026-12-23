TeamHurtRank: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "f739dor4QZKEYagNs2h9LFc", "TeamHurtRank");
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
o.TeamHurtRank = void 0;
var r = t("../../../scripts/models/CopyTeamModel"), a = t("../../../scripts/models/TeamLvFightModel"), c = t("../../../scripts/gui/uicomponents/UIComponent"), l = t("../../../scripts/gameconfigs/LangMgr"), p = t("../../../scripts/core/events/MessageCenter"), h = t("../../../scripts/utils/EvName"), d = t("../../../scripts/core/ui/mgrs/PopUpMgr"), u = cc._decorator.ccclass, g = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "fuben/BossDamage";
e.title = null;
e.upHurtAy = [];
e.downHurtAy = [];
e.upNameAy = [];
e.downNameAy = [];
e.upProgressAy = [];
e.upNodeAy = [];
e.downNodeAy = [];
e.downProgressAy = [];
e.heroAy = [];
e.dataAy = [];
e.name_0 = "";
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.title = this.getPathByNode("frame1/be1/Boss").getComponent(cc.Label);
for (var e = 0; e < 4; e++) {
var o = this.getPathByNode("frame1/damage1/NewNode" + Math.ceil(e + 1) + "/label").getComponent(cc.Label), i = this.getPathByNode("frame1/damage1/NewNode" + Math.ceil(e + 1) + "/label2").getComponent(cc.Label), s = this.getPathByNode("frame1/damage1/NewNode" + Math.ceil(e + 1) + "/progressBar").getComponent(cc.ProgressBar), n = this.getPathByNode("frame1/damage2/NewNode" + Math.ceil(e + 1) + "/label").getComponent(cc.Label), r = this.getPathByNode("frame1/damage2/NewNode" + Math.ceil(e + 1) + "/label2").getComponent(cc.Label), a = this.getPathByNode("frame1/damage2/NewNode" + Math.ceil(e + 1) + "/progressBar").getComponent(cc.ProgressBar);
s.totalLength = s.node.width;
this.upNameAy.push(o);
this.upHurtAy.push(i);
this.upProgressAy.push(s);
this.downNameAy.push(n);
this.downHurtAy.push(r);
this.downProgressAy.push(a);
var c = this.getPathByNode("frame1/damage1/NewNode" + Math.ceil(e + 1)), l = this.getPathByNode("frame1/damage2/NewNode" + Math.ceil(e + 1));
c.active = !1;
l.active = !1;
this.upNodeAy.push(c);
this.downNodeAy.push(l);
}
this.setData();
};
e.prototype.setData = function() {
var t = a.TeamLvFightModel.getHurtData(), e = a.TeamLvFightModel.getHeroData();
if (t.length > 0 && e.length > 0) {
this.dataAy = a.TeamLvFightModel.getHurtData();
this.heroAy = a.TeamLvFightModel.getHeroData();
}
this.title.string = l.getText(4251).replace(/\[1\]/, this.name_0);
for (var o = 0; o < this.heroAy.length; o++) {
this.upNodeAy[o].active = !0;
this.upNameAy[o].string = Math.floor(o + 1).toString() + "." + r.CopyTeamModel.getMemberName(this.heroAy[o].id);
this.upHurtAy[o].string = parseInt(this.heroAy[o].num).toString() + "(" + this.getTotalNum(this.heroAy[o].num, this.heroAy).toString() + "%)";
this.upProgressAy[o].progress = this.getTotalNum(this.heroAy[o].num, this.heroAy) / 100;
}
for (var i = 0; i < this.dataAy.length; i++) {
this.downNodeAy[i].active = !0;
this.downNameAy[i].string = Math.floor(i + 1).toString() + "." + r.CopyTeamModel.getMemberName(this.dataAy[i].id);
this.downHurtAy[i].string = parseInt(this.dataAy[i].num).toString() + "(" + this.getTotalNum(this.dataAy[i].num, this.dataAy).toString() + "%)";
this.downProgressAy[i].progress = this.getTotalNum(this.dataAy[i].num, this.dataAy) / 100;
}
};
e.prototype.getTotalNum = function(t, e) {
for (var o = 0, i = 0; i < e.length; i++) o += parseInt(e[i].num);
return 0 == o ? 0 : Math.round(t / o * 1e4) / 100;
};
e.prototype.onCloseUIEvent = function() {
d.PopUpMgr.removePopUp(this.node);
};
e.prototype.addEventListeners = function() {
p.MessageCenter.on(h.EvName.MUlTIPLE_BATTLE_FINISH, this.onCloseUIEvent, this);
};
e.prototype.removeEventListeners = function() {
p.MessageCenter.off(h.EvName.MUlTIPLE_BATTLE_FINISH, this.onCloseUIEvent, this);
};
return n([ u ], e);
}(c.UIComponent);
o.TeamHurtRank = g;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/CopyTeamModel": void 0,
"../../../scripts/models/TeamLvFightModel": void 0,
"../../../scripts/utils/EvName": void 0
} ],