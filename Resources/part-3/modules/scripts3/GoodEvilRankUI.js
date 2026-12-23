GoodEvilRankUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "ec669I8L1JKJZ214yRfWFG4", "GoodEvilRankUI");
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
o.GoodEvilRankUI = void 0;
var r = t("../../../../scripts/core/events/MessageCenter"), a = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), c = t("../../../../scripts/gui/uicomponents/Alert"), p = t("../../../../scripts/gui/uicomponents/UIComponent"), l = t("../../../../scripts/utils/EvName"), h = t("../../../../scripts/gameconfigs/LangMgr"), u = t("../../../../scripts/models/vos/RoleBaseInfo"), d = t("../../../model3/GoodEvilModel"), g = t("../../../../scripts/gui/uicomponents/UISuperLayout"), m = t("../../../../scripts/mgrs/BundleMgr"), f = t("../../../../scripts/mgrs/LayerMgr"), y = t("../../../../scripts/models/RumorModel"), v = t("../../../gamescenes3/maputils3/GoodEvilUtil"), _ = t("../../../../scripts/mgrs/TimeMgr"), M = cc._decorator, C = M.ccclass, I = M.property, b = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "goodEvil/goodEvilRank/GoodEvilRankUI";
e.btnBack = null;
e.btnTip = null;
e.time = null;
e.btnBgs = Array();
e.btnLabel1 = null;
e.btnLabel2 = null;
e.btn1 = null;
e.btn2 = null;
e.btnReward = null;
e.item = null;
e.roleDressUI = null;
e.node1 = null;
e.content1 = null;
e.rank = null;
e.nameLabel = null;
e.score = null;
e.missRate = null;
e.node2 = null;
e.content2 = null;
e.camp = null;
e.index = 1;
e.leftCamp = 0;
e.rightCamp = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.time = this.getPathByNode("bg/time").getComponent(cc.Label);
this.btnLabel1 = this.getPathByNode("bg/btn1/bg1/btnLabel1").getComponent(cc.Label);
this.btnLabel2 = this.getPathByNode("bg/btn2/bg2/btnLabel2").getComponent(cc.Label);
this.rank = this.getPathByNode("bg/node1/rank").getComponent(cc.Label);
this.nameLabel = this.getPathByNode("bg/node1/name").getComponent(cc.Label);
this.score = this.getPathByNode("bg/node1/score").getComponent(cc.Label);
this.missRate = this.getPathByNode("bg/node1/missRate").getComponent(cc.Label);
this.camp = this.getPathByNode("bg/node2/camp").getComponent(cc.Label);
this.addButtonListen(this.btnBack, this, this.onClickBack);
this.addButtonListen(this.btnTip, this, this.onClickTip);
this.addButtonListen(this.btn1, this, this.onClickBtn, 1);
this.addButtonListen(this.btn2, this, this.onClickBtn, 2);
this.addButtonListen(this.btnReward, this, this.onClickReward);
this.leftCamp = u.RoleBaseInfo.goodEvilCamp;
this.rightCamp = v.GoodEvilUtil.getAnotherCamp();
this.refresh();
this.setBtnLabels();
this.content1.getComponent(g.default).total(this.getData(this.leftCamp).length);
this.setMyData();
};
e.prototype.update = function() {
var t = Math.floor(Math.max(d.GoodEvilModel.rankEndTime - _.TimeMgr.getSTimestamp(), 0) / 1e3);
this.time.string = h.getText(6000635) + y.RumorModel.showSecond2DayTime(t);
};
e.prototype.addEventListeners = function() {
r.MessageCenter.on(l.EvName.GOOD_EVIL_GET_RIGHT_RANK, this.onGetRightRank, this);
};
e.prototype.removeEventListeners = function() {
r.MessageCenter.off(l.EvName.GOOD_EVIL_GET_RIGHT_RANK, this.onGetRightRank, this);
};
e.prototype.onGetRightRank = function() {
this.index = 2;
this.refresh();
this.content2.getComponent(g.default).total(this.getData(this.rightCamp).length);
};
e.prototype.onClickReward = function() {
m.default.prefabs.load("goodEvil/goodEvilRank/GoodEvilRewardUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
a.PopUpMgr.addPopUp(o, f.LayerMgr.popUpLayer);
});
};
e.prototype.getJobName = function(t) {
return t == u.RoleBaseInfo.goodCamp ? h.getText(6000629) : t == u.RoleBaseInfo.evilCamp ? h.getText(6000630) : "";
};
e.prototype.setMyData = function() {
0 == d.GoodEvilModel.myRank ? this.rank.string = h.getText(8979) : this.rank.string = d.GoodEvilModel.myRank.toString();
this.roleDressUI.getComponent("RoleDressUI").setDressData({}, 0, 0);
this.nameLabel.string = u.RoleBaseInfo.userName;
this.score.string = d.GoodEvilModel.myScore.toString();
this.missRate.string = d.GoodEvilModel.myMissRate.toString() + "%";
this.camp.string = h.getText(6000742).replace(/\[1\]/g, h.getSchool(u.RoleBaseInfo.goodEvilCamp));
};
e.prototype.refresh = function() {
this.refreshBtnBgs();
this.node1.active = 1 == this.index;
this.node2.active = 2 == this.index;
};
e.prototype.getData = function(t) {
return t == u.RoleBaseInfo.goodCamp ? d.GoodEvilModel.policeData : t == u.RoleBaseInfo.evilCamp ? d.GoodEvilModel.killerData : {};
};
e.prototype.onClickBtn = function(t) {
var e = t.node.tag1;
if (e != this.index) if (2 != e || this.getData(this.rightCamp)) {
this.index = e;
this.refresh();
} else d.GoodEvilModel.getRankData(this.rightCamp);
};
e.prototype.setBtnLabels = function() {
this.btnLabel1.string = this.getJobName(this.leftCamp);
this.btnLabel2.string = this.getJobName(this.rightCamp);
};
e.prototype.refreshItemEvent1 = function(t, e) {
var o = this.getData(this.leftCamp)[e];
if (o) {
t.active = !0;
t.getComponent("GoodEvilRankItem").setData(e, o);
}
};
e.prototype.refreshItemEvent2 = function(t, e) {
var o = this.getData(this.rightCamp)[e];
if (o) {
t.active = !0;
t.getComponent("GoodEvilRankItem").setData(e, o);
}
};
e.prototype.refreshBtnBgs = function() {
this.setSpriteFrameName(this.btnBgs[0], "ui/ge/ge1_UI", v.GoodEvilUtil.getTitleBgName(this.leftCamp, 1 == this.index));
this.setSpriteFrameName(this.btnBgs[1], "ui/ge/ge1_UI", v.GoodEvilUtil.getTitleBgName(this.rightCamp, 2 == this.index));
};
e.prototype.onClickBack = function() {
a.PopUpMgr.removePopUp(this.node);
};
e.prototype.onClickTip = function() {
c.default.show(h.getText(6000738));
};
n([ I(cc.Node) ], e.prototype, "btnBack", void 0);
n([ I(cc.Node) ], e.prototype, "btnTip", void 0);
n([ I([ cc.Node ]) ], e.prototype, "btnBgs", void 0);
n([ I(cc.Node) ], e.prototype, "btn1", void 0);
n([ I(cc.Node) ], e.prototype, "btn2", void 0);
n([ I(cc.Node) ], e.prototype, "btnReward", void 0);
n([ I(cc.Node) ], e.prototype, "item", void 0);
n([ I(cc.Node) ], e.prototype, "roleDressUI", void 0);
n([ I(cc.Node) ], e.prototype, "node1", void 0);
n([ I(cc.Node) ], e.prototype, "content1", void 0);
n([ I(cc.Node) ], e.prototype, "node2", void 0);
n([ I(cc.Node) ], e.prototype, "content2", void 0);
return n([ C ], e);
}(p.UIComponent);
o.GoodEvilRankUI = b;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/gui/uicomponents/UISuperLayout": void 0,
"../../../../scripts/mgrs/BundleMgr": void 0,
"../../../../scripts/mgrs/LayerMgr": void 0,
"../../../../scripts/mgrs/TimeMgr": void 0,
"../../../../scripts/models/RumorModel": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../gamescenes3/maputils3/GoodEvilUtil": "GoodEvilUtil",
"../../../model3/GoodEvilModel": "GoodEvilModel"
} ],