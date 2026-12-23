RogueGloryList: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "08416TAMkVBWJSV3eqwOOdr", "RogueGloryList");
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
var r = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../../scripts/gameconfigs/LangMgr"), p = t("../../../../scripts/gui/uicomponents/Alert"), l = t("../../../../scripts/mgrs/TimeMgr"), h = t("../../../../scripts/models/RumorModel"), u = t("../../../model3/RogueModel"), d = t("../../../../scripts/core/events/MessageCenter"), g = t("../../../../scripts/utils/EvName"), m = t("../../../../scripts/mgrs/BundleMgr"), f = cc._decorator.ccclass, y = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "rogue/glory/RogueGloryList";
e.itemTemplate = null;
e.rankTemplate = null;
e.content = null;
e.myDes = null;
e.myRe = null;
e.ranks = [];
e.rewardBoxs = [];
e.boxNames = [];
e.timeLabel = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.myDes = this.getPathByNode("bg/myDes");
this.myRe = this.getPathByNode("bg/myRe");
this.itemTemplate = this.getPathByNode("box/item");
this.rankTemplate = this.getPathByNode("box/rItem");
this.content = this.getPathByNode("bg/scrollview/view/content");
this.timeLabel = this.getPathByNode("bg/time").getComponent(cc.Label);
for (var e = 0; e < 3; e++) {
var o = this.getPathByNode("bg/r_" + (e + 1));
this.ranks.push(o);
}
for (e = 0; e < 3; e++) {
var i = e + 1, s = this.getPathByNode("bg/reward" + i), n = this.getPathByNode("bg/name" + i);
this.addButtonListen(s, this, this.onClickBox, e);
this.rewardBoxs.push(s);
this.boxNames.push(n);
}
var r = this.getPathByNode("UINode/close");
this.addButtonListen(r, this, this.onClickBtn, 0);
this.getPathByNode("bg/refresh").active = !1;
u.RogueModel.reqGetRogueHonorRankList();
};
e.prototype.update = function() {
var t = "";
if (this.data) {
var e = this.data.endTime, o = l.TimeMgr.getSTimestamp(), i = e - o > 0 ? (e - o) / 1e3 : 0;
t = (t = c.getText(6003454).replace(/\[1\]/, this.data.season)).replace(/\[2\]/, h.RumorModel.showSecond2DayTime(i));
}
this.timeLabel.string = t;
};
e.prototype.addEventListeners = function() {
d.MessageCenter.on(g.EvName.ROGUE_GET_GLORY_RANK_LIST, this.onGetRankList, this);
d.MessageCenter.on(g.EvName.ROGUE_GOT_RANK_REWARD, this.onGotRankReward, this);
};
e.prototype.removeEventListeners = function() {
d.MessageCenter.off(g.EvName.ROGUE_GET_GLORY_RANK_LIST, this.onGetRankList, this);
d.MessageCenter.off(g.EvName.ROGUE_GOT_RANK_REWARD, this.onGotRankReward, this);
};
e.prototype.onGotRankReward = function() {};
e.prototype.onGetRankList = function(t, e) {
this.data = e;
this.initList();
this.initBox();
var o = this.data.myRank;
this.myDes.getComponent(cc.Label).string = c.getText(6001956) + ":  " + (o <= 0 ? c.getText(6001955) : o);
this.myRe.getComponent(cc.Label).string = "" + this.data.myReputation;
this.checkReward();
};
e.prototype.checkReward = function() {
var t = this.data.rewardArr;
t && t.length > 0 && m.default.prefabs.load("rogue/glory/RogueGloryRewardUI", cc.Prefab, function(e, o) {
var i = cc.instantiate(o), s = i.addComponent("RogueGloryRewardUI");
r.PopUpMgr.addPopUp(i);
s.setData(t);
});
};
e.prototype.initBox = function() {
var t = this.data.season, e = this.data.rewardCfg;
for (var o in e) {
var i = e[o];
if (i.season == t) {
var s = (i.id - 1) % 3, n = this.rewardBoxs[s], r = this.boxNames[s];
this.setSpriteFrame(n, "ui/rogue/" + i.pic);
r.getComponent(cc.Label).string = c.getText(i.name);
}
}
};
e.prototype.initList = function() {
this.content.destroyAllChildren();
for (var t = 0; t < this.ranks.length; t++) this.ranks[t].destroyAllChildren();
var e = this.data.rankData, o = 0, i = 0;
for (t = 0; t < e.length; t++) {
var s = cc.instantiate(t < 3 ? this.rankTemplate : this.itemTemplate), n = s.addComponent("RGListItem"), r = e[t];
(t < 3 ? this.ranks[t] : this.content).addChild(s);
i != r.reputation && (o = t + 1);
n.setData(r, o, t);
i = r.reputation;
}
};
e.prototype.onClickBtn = function(t) {
switch (t.node.tag1) {
case 1:
u.RogueModel.reqGetRogueHonorRankList();
break;

default:
r.PopUpMgr.removePopUp(this.node);
}
};
e.prototype.onClickBox = function(t) {
var e, o = t.node.tag1, i = this.data.rewardCfg, s = this.data.season;
for (var n in i) if (i[n].season == s && o == (i[n].id - 1) % 3) {
e = i[n];
break;
}
e ? e.view && "0" != e.view ? m.default.prefabs.load("rogue/glory/RGTopRewardUI", cc.Prefab, function(t, o) {
var i = cc.instantiate(o), s = i.addComponent("RGTopRewardUI");
r.PopUpMgr.addPopUp(i, void 0, 1, !0);
s.setData(e);
}) : p.default.show(c.getText(e.des)) : cc.log("Error, table doesn't contain data.");
};
return n([ f ], e);
}(a.UIComponent);
o.default = y;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/BundleMgr": void 0,
"../../../../scripts/mgrs/TimeMgr": void 0,
"../../../../scripts/models/RumorModel": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../model3/RogueModel": "RogueModel"
} ],