ChatVideo: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "1a83dUkJ4dEXJdiyJRaY8KX", "ChatVideo");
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
o.ChatVideo = void 0;
var r = t("../../../scripts/core/events/MessageCenter"), a = t("../../../scripts/core/ui/mgrs/PopUpMgr"), c = t("../../../scripts/gameconfigs/CFMgr"), l = t("../../../scripts/gameconfigs/LangMgr"), p = t("../../../scripts/gui/uicomponents/UIComponent"), h = t("../../../scripts/mgrs/BundleMgr"), d = t("../../../scripts/mgrs/LayerMgr"), u = t("../../../scripts/models/ChatVSFightModel"), g = t("../../../scripts/models/RoleOtherInfo"), f = t("../../../scripts/models/UserModel"), m = t("../../../scripts/models/vos/RoleBaseInfo"), v = t("../../../scripts/models/WorldChatModel"), y = t("../../../scripts/utils/EvName"), I = cc._decorator, b = I.ccclass, C = I.property, _ = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "chats/ChatVideo";
e.cellNode = null;
e.rankNode1 = null;
e.rankNode2 = null;
e.curIndex = 0;
e.listData = [];
e.selectVideoType = 0;
e.stepPower = 0;
e.rank_title_Background_Label = null;
e.ScrollView = null;
e.rank = null;
e.rank1 = null;
e.ScrollView_view_content = null;
e.rank_scrollrank_view_content = null;
e.rank1_bgs_scrRank1_view_content = null;
e.rank1_bgs1_scrRank2_view_content = null;
e.oneselfRank = null;
e.rank1_titleBtn2_Background_Label = null;
e.settlement = null;
e.firstToggle = null;
e.edbox = null;
e.chaozhaoBtn = null;
e.testBattleId = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.curIndex = 0;
this.listData = [];
this.selectVideoType = 0;
this.stepPower = 0;
this.cellNode = this.getPathByNode("ChatVideo1");
this.rankNode1 = this.getPathByNode("FightRankRender");
this.rank_title_Background_Label = this.getPathByNode("rank/title/Background/Label");
this.ScrollView = this.getPathByNode("ScrollView");
this.rank = this.getPathByNode("rank");
this.rank1 = this.getPathByNode("rank1");
this.ScrollView_view_content = this.getPathByNode("ScrollView/view/content");
this.rank_scrollrank_view_content = this.getPathByNode("rank/scrollrank/view/content");
this.rank1_bgs_scrRank1_view_content = this.getPathByNode("rank1/bgs/scrRank1/view/content");
this.rank1_bgs1_scrRank2_view_content = this.getPathByNode("rank1/bgs1/scrRank2/view/content");
this.rank1_titleBtn2_Background_Label = this.getPathByNode("rank1/titleBtn2/Background/Label");
this.oneselfRank = this.getPathByNode("oneselfRank");
this.settlement = this.getPathByNode("video");
this.addButtonListen(this.settlement, this, this.onShowSettlement);
var e = f.UserModel.entity.age.finalValue;
g.RoleOtherInfo.reBirthTime > 0 ? this.rank_title_Background_Label.getComponent(cc.Label).string = l.getText(335) : this.rank_title_Background_Label.getComponent(cc.Label).string = l.getText(e > 23 ? 335 : 1118);
this.edbox = this.getPathByNode("EditBox").getComponent(cc.EditBox);
this.chaozhaoBtn = this.getPathByNode("Button");
this.addButtonListen(this.chaozhaoBtn, this, this.onSearch);
this.edbox.node.active = !1;
this.chaozhaoBtn.active = !1;
};
e.prototype.start = function() {
this.settlement.active = 1 == this.selectVideoType;
};
e.prototype.onShowSettlement = function() {
h.default.prefabs.load("comUI/ComBgUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
a.PopUpMgr.addPopUp(o, d.LayerMgr.popUpLayer);
o.addComponent("SettlementShowBg");
});
};
e.prototype.setData = function(t) {
this.selectVideoType = t;
this.setShowVideoOrRank(0);
};
e.prototype.onToggleChange = function(t) {
this.setShowVideoOrRank([ "toggle1", "toggle2", "toggle3" ].indexOf(t.node.name));
};
e.prototype.setShowVideoOrRank = function(t) {
if (0 == this.selectVideoType) {
this.oneselfRank.removeAllChildren();
switch (t) {
case 0:
v.WorldChatModel.reqVideoList(0);
this.rank.active = !1;
this.ScrollView.active = !0;
break;

case 1:
v.WorldChatModel.reqVideoList(1);
this.rank.active = !1;
this.ScrollView.active = !0;
break;

case 2:
this.listData = [];
v.WorldChatModel.reqVideoList(2);
this.rank.active = !0;
this.ScrollView.active = !1;
}
} else {
this.rank.active = !1;
this.rank1.active = !1;
this.oneselfRank.removeAllChildren();
switch (t) {
case 0:
v.WorldChatModel.reqChatVideoList(0);
this.rank1.active = !1;
this.ScrollView.active = !0;
break;

case 1:
v.WorldChatModel.reqChatVideoList(1);
this.rank1.active = !1;
this.ScrollView.active = !0;
break;

case 2:
v.WorldChatModel.reqChatVideoList(2);
this.rank1.active = !0;
this.ScrollView.active = !1;
}
}
};
e.prototype.getVideoList = function(t, e) {
var o;
this.ScrollView_view_content.removeAllChildren();
if (e.brief_list) {
for (var i in e.brief_list) {
var s = e.brief_list[i], n = cc.instantiate(this.cellNode);
n.active = !0;
this.ScrollView_view_content.addChild(n);
n.addComponent("ChatVideo1").dataChanged(s, this.selectVideoType);
}
null === (o = this.ScrollView.getComponent(cc.ScrollView)) || void 0 === o || o.scrollToTop();
}
};
e.prototype.changeDifVideo = function(t, e) {
this.selectVideoType = e;
this.rank.active = !1;
this.rank1.active = !1;
this.ScrollView.active = !0;
this.curIndex = 0;
this.listData = [];
this.stepPower = 0;
this.rank_scrollrank_view_content.removeAllChildren();
this.rank1_bgs_scrRank1_view_content.removeAllChildren();
this.rank1_bgs1_scrRank2_view_content.removeAllChildren();
this.firstToggle.isChecked ? 0 == e ? v.WorldChatModel.reqVideoList(0) : u.ChatVSFightModel.reqChatVideoList(0, 0) : this.firstToggle.isChecked = !0;
};
e.prototype.rankCallBack = function(t, e) {
this.curIndex = 0;
this.listData = [];
0 == this.selectVideoType ? this.oneSvrRankData(e) : this.crossSvrRankData(e);
};
e.prototype.changePage = function(t, e) {
var o = +e + this.stepPower;
c.getItem(o, "fight_part") && v.WorldChatModel.reqChatVideoList(2, o);
};
e.prototype.oneSvrRankData = function(t) {
this.listData = t.data;
var e = !1;
t.hasOwnProperty("self") && t.self && t.self.hasOwnProperty("ExploitData") && (e = !0);
this.rank_scrollrank_view_content.removeAllChildren();
for (var o = 0; o < this.listData.length; o++) {
this.listData[o].RoleID == m.RoleBaseInfo.roleID && (e = !1);
(i = cc.instantiate(this.rankNode1)).active = !0;
this.rank_scrollrank_view_content.addChild(i);
i.getComponent("FightRankRender").setDatas(this.listData[o], Math.floor(o + 1));
}
this.oneselfRank.removeAllChildren();
if (e) {
var i;
(i = cc.instantiate(this.rankNode1)).active = !0;
this.oneselfRank.addChild(i);
i.getComponent("FightRankRender").setDatas(t.self, 11);
}
};
e.prototype.crossSvrRankData = function(t) {
var e = t.dataTop10, o = t.dataBigger10, i = t.self, s = t.fight_part_page;
this.stepPower = parseInt(s);
var n = c.getItem(s, "fight_part");
this.rank1_titleBtn2_Background_Label.getComponent(cc.Label).string = l.getText(n.name);
this.rank1_bgs_scrRank1_view_content.removeAllChildren();
this.rank1_bgs1_scrRank2_view_content.removeAllChildren();
if (e && e.length) for (var r = 0; r < e.length; r++) {
(p = cc.instantiate(this.rankNode1)).active = !0;
this.rank1_bgs_scrRank1_view_content.addChild(p);
p.getComponent("FightRankRender").setCrossSvrRank(e[r]);
}
if (o && o.length) for (var a = 0; a < o.length; a++) {
(p = cc.instantiate(this.rankNode1)).active = !0;
this.rank1_bgs1_scrRank2_view_content.addChild(p);
p.getComponent("FightRankRender").setCrossSvrRank(o[a]);
}
this.oneselfRank.removeAllChildren();
if (i && parseInt(i.OrderId) > 0) {
var p;
(p = cc.instantiate(this.rankNode1)).active = !0;
this.oneselfRank.addChild(p);
p.getComponent("FightRankRender").setCrossSvrRank(i);
}
};
e.prototype.addEventListeners = function() {
r.MessageCenter.on(y.EvName.CHAT_PK_VIDEO_EVENT, this.getVideoList, this);
r.MessageCenter.on(y.EvName.CHANGE_DIF_VIDEO_EVENT, this.changeDifVideo, this);
r.MessageCenter.on(y.EvName.FIGHT_RANK_EVENT, this.rankCallBack, this);
};
e.prototype.removeEventListeners = function() {
r.MessageCenter.off(y.EvName.CHAT_PK_VIDEO_EVENT, this.getVideoList, this);
r.MessageCenter.off(y.EvName.CHANGE_DIF_VIDEO_EVENT, this.changeDifVideo, this);
r.MessageCenter.off(y.EvName.FIGHT_RANK_EVENT, this.rankCallBack, this);
};
e.prototype.editBoxTextChanged = function(t) {
this.testBattleId = parseInt(t);
};
e.prototype.onSearch = function() {
v.WorldChatModel.reqLookVideo(this.testBattleId, 1, this.selectVideoType);
};
n([ C ], e.prototype, "prefabName", void 0);
n([ C(cc.Toggle) ], e.prototype, "firstToggle", void 0);
return n([ b ], e);
}(p.UIComponent);
o.ChatVideo = _;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/models/ChatVSFightModel": void 0,
"../../../scripts/models/RoleOtherInfo": void 0,
"../../../scripts/models/UserModel": void 0,
"../../../scripts/models/WorldChatModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/utils/EvName": void 0
} ],