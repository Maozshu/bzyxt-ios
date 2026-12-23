HolidayActiveMoel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "f6f82TKDCVA0K0zvmWSbM8k", "HolidayActiveMoel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.HolidayActiveModel = void 0;
var i = t("../gameconfigs/LangMgr"), n = t("../core/events/MessageCenter"), r = t("../gui/uicomponents/Alert"), a = t("../net/HttpConst"), s = t("../utils/EvName"), l = t("./vos/RoleBaseInfo"), c = t("../net/NetMgr"), p = t("../mgrs/StoryDialogMgr"), h = t("./ActiveModel"), u = t("../mgrs/BundleMgr"), f = t("../core/ui/mgrs/PopUpMgr"), d = t("../mgrs/LayerMgr"), g = function() {
function t() {
this.curActiveID = 0;
this.youngPileNpcid = 0;
}
t.prototype.init = function() {
var t = this;
this.curActiveID = 0;
n.MessageCenter.on(a.HttpConst.GET_ACTIVITY, function(e, o) {
1 == o.eRet ? t.openActiveUI(o) : 3 == o.eRet ? t.reqActiveReward(o.type) : 4 == o.eRet ? r.default.show(i.getText(1098)) : r.default.show(i.getText(1093));
}, this);
n.MessageCenter.on(a.HttpConst.GET_ACTIVITY_AWARD, function(t, e) {
1 == e.eRet ? p.default.addShowRewardUI1(e.rewardArray, 0, {}) : 4 == e.eRet ? r.default.show(i.getText(1098)) : r.default.show(i.getText(1145));
}, this);
n.MessageCenter.on(a.HttpConst.SMALL_GAME_AWARD, function(t, e) {
switch (e.eRet) {
case 1:
if (4 == e.type) n.MessageCenter.dispatch(s.EvName.WISH_TREE_SUCCESS_EVENT, e); else if (!h.ActiveModel.isNullMap(e.rewardArray)) {
p.default.addShowRewardUI1(e.rewardArray, 0, {});
n.MessageCenter.dispatch(s.EvName.ACTIVE_GAME_REWARD);
}
break;

case 2:
r.default.show(i.getText(1094));
}
}, this);
n.MessageCenter.on(a.HttpConst.GET_PILE_GAME_DATA, function(e, o) {
switch (o.eRet) {
case 1:
u.default.prefabs.load([ "activeUI/YoungMeihuaUI", "meihuaPile/MeihuaPileBase" ], cc.Prefab, function(t, e) {
var i = cc.instantiate(e[0]);
f.PopUpMgr.addPopUp(i, d.LayerMgr.popUpLayer, 1, !0);
i.addComponent("YoungMeihuaUI").setData(o);
});
break;

case 2:
r.default.show(i.getText(1093));
break;

case 3:
r.default.show(i.getText(6013127));
n.MessageCenter.dispatch(s.EvName.HIDE_NPC_EVENT, [ t.youngPileNpcid ]);
break;

default:
cc.log("很致命的错误啊，问后端😈");
}
}, this);
n.MessageCenter.on(a.HttpConst.PILE_GAME_AWARD, function(t, e) {
switch (e.eRet) {
case 1:
h.ActiveModel.isNullMap(e.rewardArray) || r.default.showReward(e.rewardArray, 0, {}, {}, null, [], void 0, e.isDouble ? i.getText(6013066) : "");
n.MessageCenter.dispatch(s.EvName.ACTIVE_GAME_REWARD, e);
break;

case 2:
r.default.show(i.getText(1093));
break;

case 3:
cc.log("你太叼了，不准继续玩了");
break;

case 4:
r.default.show(i.getText(6013069));
n.MessageCenter.dispatch(s.EvName.ACTIVE_GAME_REWARD, e);
break;

case 5:
r.default.show(i.getText(6013067));
break;

case 6:
cc.log("后端说是策划的问题");
}
});
};
t.prototype.reqAllActiveState = function(t) {
if (this.curActiveID != t) {
this.curActiveID = t;
c.NetMgr.http.sendRequest(a.HttpConst.GET_ACTIVITY, {
type: t
});
}
};
t.prototype.reqActiveReward = function(t) {
c.NetMgr.http.sendRequest(a.HttpConst.GET_ACTIVITY_AWARD, {
type: t
});
};
t.prototype.reqPileData = function(t) {
this.youngPileNpcid = t;
c.NetMgr.http.sendRequest(a.HttpConst.GET_PILE_GAME_DATA, {});
};
t.prototype.reqPileAward = function(t) {
c.NetMgr.http.sendRequest(a.HttpConst.PILE_GAME_AWARD, {
score: t
});
};
t.prototype.reqRankList = function(t) {
var e = {
roleID: l.RoleBaseInfo.roleID,
type: t
};
cc.log("data", e);
c.NetMgr.http.sendRequest(a.HttpConst.GET_ACTIVITY_RANK, e);
};
t.prototype.reqSmallReward = function(t, e) {
var o = {
roleID: l.RoleBaseInfo.roleID,
type: 1,
score: e
};
cc.log("data", o);
c.NetMgr.http.sendRequest(a.HttpConst.SMALL_GAME_AWARD, o);
};
t.prototype.openActiveUI = function(t) {
switch (t.type) {
case 1:
u.default.prefabs.load("meihuaPile/MeihuaPileUI", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
f.PopUpMgr.addPopUp(i, d.LayerMgr.popUpLayer, 1, !0);
i.addComponent("MeihuaPileUI").setData(t);
});
}
};
return t;
}();
o.HolidayActiveModel = new g();
cc._RF.pop();
}, {
"../core/events/MessageCenter": "MessageCenter",
"../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../gameconfigs/LangMgr": "LangMgr",
"../gui/uicomponents/Alert": "Alert",
"../mgrs/BundleMgr": "BundleMgr",
"../mgrs/LayerMgr": "LayerMgr",
"../mgrs/StoryDialogMgr": "StoryDialogMgr",
"../net/HttpConst": "HttpConst",
"../net/NetMgr": "NetMgr",
"../utils/EvName": "EvName",
"./ActiveModel": "ActiveModel",
"./vos/RoleBaseInfo": "RoleBaseInfo"
} ],