AutumnFestivalUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "3eb7eLgctJFs5oa4VMjmhNp", "AutumnFestivalUI");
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
o.AutumnFestivalUI = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/mgrs/StoryDialogMgr"), c = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), p = t("../../../../scripts/gui/uicomponents/Alert"), l = t("../../../../scripts/utils/EvName"), h = t("../../../../scripts/core/events/MessageCenter"), u = t("../../../../scripts/models/RumorModel"), d = t("../../../model3/AutumnModel"), g = t("../../../../scripts/gameconfigs/CFMgr"), m = t("../../../../scripts/gameconfigs/LangMgr"), f = t("../../../../scripts/mgrs/TimeMgr"), y = cc._decorator, v = y.ccclass, _ = y.property, M = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.selectBtnAy = [];
e.nameText = null;
e.loadBar = null;
e.timeText = null;
e.iconAy = [];
e.cdTime = 0;
e.snNum = 0;
e.timeDesTxt = null;
e.numTxt = null;
e.myData = null;
e.titleText = null;
e.tipBtn = null;
e.spine = null;
e.skeleton = null;
return e;
}
e.prototype.setData = function(t) {
this.myData = t;
};
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.nameText = this.getPathByNode("Bg/nameLabel");
this.timeText = this.getPathByNode("Bg/timeLabel");
this.timeDesTxt = this.getPathByNode("Bg/timeDesLabel");
this.numTxt = this.getPathByNode("Bg/numLabel");
this.titleText = this.getPathByNode("Bg/title").getComponent(cc.Label);
this.timeDesTxt.getComponent(cc.Label).string = m.getText(7499);
var e = this.myData;
this.selectBtnAy = [];
this.iconAy = [];
this.cdTime = 0;
this.snNum = e.sn;
e.nt > 0 && (this.cdTime = 1e3 * e.nt + f.TimeMgr.getSTimestamp());
this.titleText.string = m.getText(7493);
for (var o = [ 7497, 3790, 7497, 3790 ], i = 0; i < 4; i++) {
var s = this.getPathByNode("Bg/btn_" + (i + 1).toString());
this.addButtonListen(s, this, this.onSelectCallBack, i);
s.getChildByName("Background").getChildByName("Label").getComponent(cc.Label).string = m.getText(o[i]);
this.selectBtnAy.push(s);
}
for (var n = 0; n < 10; n++) {
var r = this.getPathByNode("Bg/sprite_" + (n + 1).toString());
r.active = !1;
this.iconAy.push(r);
}
this.addButtonListen(this.tipBtn, this, this.onTapTipCallBack);
this.spine.active = !1;
this.skeleton.clearTracks();
};
e.prototype.addEventListeners = function() {
h.MessageCenter.on(l.EvName.AUTUMN_REWARD_EVENT, this.successRewardEvent, this);
};
e.prototype.removeEventListeners = function() {
h.MessageCenter.off(l.EvName.AUTUMN_REWARD_EVENT, this.successRewardEvent, this);
};
e.prototype.start = function() {
this.showUIState();
};
e.prototype.onTapTipCallBack = function() {
p.default.show(m.getText(7569));
};
e.prototype.successRewardEvent = function(t, e) {
e.nt > 0 ? this.cdTime = 1e3 * e.nt + f.TimeMgr.getSTimestamp() : this.cdTime = 0;
this.snNum = e.sn;
0 == d.AutumnModel.maxNum ? c.PopUpMgr.removePopUp(this.node) : this.showUIState();
};
e.prototype.update = function() {
if (0 != this.cdTime) {
var t = this.cdTime - f.TimeMgr.getSTimestamp();
if (t > 0) {
this.timeText.getComponent(cc.Label).string = "";
this.timeText.getComponent(cc.Label).string = u.RumorModel.showSecondTime(Math.floor(t / 1e3));
} else {
this.cdTime = 0;
this.showUIState();
}
}
};
e.prototype.onSelectCallBack = function(t) {
var e = this, o = t.node.tag1;
if (0 == o || 2 == o) 0 == d.AutumnModel.maxNum ? p.default.show(m.getText(7501)) : a.default.addBuyItemUI({
itemId: g.getConstByID(338),
curNum: this.snNum
}, 24); else if (1 == o || 3 == o) if (this.snNum < 30) {
var i = {
10: "aut_box1",
20: "aut_box2",
30: "aut_box3"
}, s = this.checkTableMaxData(this.snNum), n = m.getText(7502).replace(/\[1\]/, m.getText({
10: 7494,
20: 7495,
30: 7496
}[s]));
n = (n = n.replace(/\[2\]/, 30 - this.snNum)).replace(/\[3\]/, m.getText(7496));
p.default.show(n, [ {
name: m.getText("332"),
flag: 0
}, {
name: m.getText("333"),
flag: 1
} ], function(t) {
if (0 == t) {
e.hideAllBtns();
e.spine.active = !0;
e.skeleton.setAnimation(0, i[s], !1);
e.skeleton.setCompleteListener(function() {
e.spine.active = !1;
d.AutumnModel.reqRewardAction();
});
}
});
} else {
this.hideAllBtns();
this.spine.active = !0;
this.skeleton.setAnimation(0, "aut_box3", !1);
this.skeleton.setCompleteListener(function() {
e.spine.active = !1;
d.AutumnModel.reqRewardAction();
});
}
};
e.prototype.showUIState = function() {
if (0 == this.cdTime) {
this.selectBtnAy[0].active = this.snNum < 10;
this.selectBtnAy[1].active = this.snNum >= 10;
this.selectBtnAy[2].active = this.snNum >= 10;
if (this.snNum >= 30) {
this.selectBtnAy[1].active = !1;
this.selectBtnAy[2].active = !1;
this.selectBtnAy[3].active = !0;
}
this.timeText.active = !1;
this.timeDesTxt.active = !1;
} else {
this.hideAllBtns();
this.timeText.active = !0;
this.timeDesTxt.active = !0;
}
var t = this.checkTableData(this.snNum);
this.nameText.getComponent(cc.Label).string = m.getText({
10: 7494,
20: 7495,
30: 7496
}[t]);
this.numTxt.getComponent(cc.Label).string = this.snNum + "/" + t.toString();
this.loadBar.progress = this.snNum / t;
this.showIconNum();
};
e.prototype.hideAllBtns = function() {
for (var t = 0; t < 4; t++) this.selectBtnAy[t].active = !1;
};
e.prototype.checkTableData = function(t) {
var e = g.getTable("mafexchange"), o = 30;
for (var i in e) if (t <= e[i].client_num) {
o = e[i].client_num;
break;
}
return o;
};
e.prototype.checkTableMaxData = function(t) {
var e = g.getTable("mafexchange"), o = 10;
for (var i in e) t >= e[i].client_num && (o = e[i].client_num);
return o;
};
e.prototype.showIconNum = function() {
for (var t = Math.floor(this.snNum / 3), e = 0; e < 10; e++) this.iconAy[e].active = e < t;
};
n([ _(cc.ProgressBar) ], e.prototype, "loadBar", void 0);
n([ _(cc.Node) ], e.prototype, "tipBtn", void 0);
n([ _(cc.Node) ], e.prototype, "spine", void 0);
n([ _(sp.Skeleton) ], e.prototype, "skeleton", void 0);
return n([ v ], e);
}(r.UIComponent);
o.AutumnFestivalUI = M;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/StoryDialogMgr": void 0,
"../../../../scripts/mgrs/TimeMgr": void 0,
"../../../../scripts/models/RumorModel": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../model3/AutumnModel": "AutumnModel"
} ],