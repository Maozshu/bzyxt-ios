TreasureModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "69923gXiA9Dl7KeQPkNsFH6", "TreasureModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.TreasureModel = void 0;
var i = t("../gameconfigs/LangMgr"), n = t("../core/events/MessageCenter"), r = t("../net/HttpConst"), a = t("../utils/EvName"), s = t("./vos/RoleBaseInfo"), l = t("../mgrs/StoryDialogMgr"), c = t("../net/NetMgr"), p = function() {
function t() {
this.treasureDic = {};
this.origin = null;
this.treasurePos = null;
this.itemNeeded = 0;
this.getData = !1;
this.trmapID = 0;
this.treasureDic = {};
this.origin = null;
this.treasurePos = null;
this.itemNeeded = 0;
this.getData = !1;
}
t.prototype.init = function() {
var t = this;
n.MessageCenter.on(r.HttpConst.GET_TR_MAP_INFO, function(t, e) {
n.MessageCenter.dispatch(a.EvName.ON_GET_TRMAP_INFO, e);
}, this);
n.MessageCenter.on(r.HttpConst.CLAIM_TR_REWARD, function(e, o) {
if (1 == o.eRet) {
var r = i.getText(987).replace(/\[1\]/, o.needItem[1]);
t.trmapID = 0;
t.getData = !1;
cc.sys.localStorage.setItem(s.RoleBaseInfo.roleID + "trmapID", JSON.stringify(t.trmapID));
n.MessageCenter.dispatch(a.EvName.OPEN_BUBBLE_UI_EVENT, {
str: r,
type: 99,
time: 3,
fightData: {
npcID: s.RoleBaseInfo.roleID
},
cb: function() {
l.default.addShowRewardUI1(o.rewardArray, 0);
}
});
} else if (0 == o.eRet) {
var c = o.hasOwnProperty("needItem") ? o.needItem[1] : 0;
r = i.getText(1005).replace(/\[1\]/, c);
n.MessageCenter.dispatch(a.EvName.OPEN_BUBBLE_UI_EVENT, {
str: r,
type: 1,
fightData: {
npcID: s.RoleBaseInfo.roleID
}
});
}
}, this);
n.MessageCenter.on(a.EvName.ON_GET_TRMAP_INFO, function(e, o) {
var i = o.placeArr.split(",");
t.origin = {
x: parseInt(i[0]),
y: parseInt(i[1])
};
t.treasurePos = {
x: parseInt(i[2]),
y: parseInt(i[3])
};
t.itemNeeded = o.needItem;
t.getData = !0;
}, this);
};
t.prototype.reqTreasureInfo = function(t) {
var e = {
groupID: t
};
c.NetMgr.http.sendRequest(r.HttpConst.GET_TR_MAP_INFO, e);
};
t.prototype.reqGetTreasure = function(t, e) {
var o = {
groupID: t,
flag: e
};
c.NetMgr.http.sendReqWithMask(r.HttpConst.CLAIM_TR_REWARD, o);
};
t.prototype.destroy = function() {
this.treasureDic = {};
this.origin = null;
this.treasurePos = null;
this.itemNeeded = 0;
this.getData = !1;
this.trmapID = 0;
};
return t;
}();
o.TreasureModel = new p();
cc._RF.pop();
}, {
"../core/events/MessageCenter": "MessageCenter",
"../gameconfigs/LangMgr": "LangMgr",
"../mgrs/StoryDialogMgr": "StoryDialogMgr",
"../net/HttpConst": "HttpConst",
"../net/NetMgr": "NetMgr",
"../utils/EvName": "EvName",
"./vos/RoleBaseInfo": "RoleBaseInfo"
} ],