PopGiftModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "ff7066BJeFB25d3V+Ob8TF6", "PopGiftModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.PopGiftModel = void 0;
var i = t("../../scripts/core/events/MessageCenter"), s = t("../../scripts/core/ui/mgrs/PopUpMgr"), n = t("../../scripts/gui/uicomponents/Alert"), r = t("../../scripts/mgrs/BundleMgr"), a = t("../../scripts/mgrs/LayerMgr"), c = t("../../scripts/models/StoreModel"), p = t("../../scripts/net/HttpConst"), l = t("../../scripts/net/NetMgr"), h = t("../../scripts/utils/EvName"), u = t("../../scripts/gameconfigs/LangMgr"), d = t("../../scripts/models/vos/RoleBaseInfo"), g = t("../../scripts/mgrs/StoryDialogMgr"), m = function() {
function t() {
this.popGiftTanhao = !1;
this.openPopGift = !1;
this.popGiftToggle = 0;
this.popGiftTimeArr = [];
this.flag = null;
this.gear = null;
}
t.prototype.init = function() {
i.MessageCenter.on(p.HttpConst.REQ_POP_GIFT, this.popGiftActive.bind(this), this);
i.MessageCenter.on(p.HttpConst.REQ_BUY_GIFT, this.buyGiftActive.bind(this), this);
i.MessageCenter.on(p.HttpConst.REQ_LOOK_GIFT, this.lookGiftActive.bind(this), this);
i.MessageCenter.on(p.HttpConst.REQ_TRGGER_GIFT, this.trggerGIftActive.bind(this), this);
};
t.prototype.popGiftActive = function(t, e) {
var o = cc.assetManager.getBundle("popLimitGift");
r.default.loadFrom(o, "prefabs/popLimitGiftUI", cc.Prefab).then(function(t) {
var o = cc.instantiate(t);
s.PopUpMgr.addPopUp(o, a.LayerMgr.popUpLayer);
o.addComponent("popLimitGiftUI").setData(e);
});
};
t.prototype.lookGiftActive = function(t, e) {
1 == e.eRet && i.MessageCenter.dispatch(h.EvName.CLOSE_GIFT_TANHAO, {
flag: this.flag
});
};
t.prototype.trggerGIftActive = function(t, e) {
if (1 == e.eRet && e.ejectGiftDatas && 0 != e.ejectGiftDatas.curTriggerGifts.length) {
var o = [];
for (var s in e.ejectGiftDatas.allGiftEndTimes) o.push(e.ejectGiftDatas.allGiftEndTimes[s]);
o.sort(function(t, e) {
return t - e;
});
i.MessageCenter.dispatch(h.EvName.GET_LIMIT_GIFT_TIME, {
time: o
});
i.MessageCenter.dispatch(h.EvName.GET_GIFT_ING_TIME, {
time: o
});
this.popGiftToggle = e.ejectGiftDatas.curTriggerGifts[0];
this.popGiftTanhao = !0;
}
};
t.prototype.buyGiftActive = function(t, e) {
if (1 == e.eRet) {
g.default.addShowRewardUI1(e.rewardArray, 0, {});
i.MessageCenter.dispatch(h.EvName.ACHIEVE_GIFT_BUY, {
giftMap: e.giftMap
});
i.MessageCenter.dispatch(h.EvName.REMAIN_CUR_TOGGLE, {
gear: this.gear
});
} else 2 == e.eRet ? n.default.show(u.getText("9142")) : 6 == e.eRet && n.default.show(u.getText(8845), [ {
flag: 0,
name: u.getText(332)
}, {
flag: 1,
name: u.getText(333)
} ], function(t) {
0 == t && c.StoreModel.openYuanBaoShop();
}, "", !1);
};
t.prototype.reqPopGiftActive = function() {
var t = {
roleID: d.RoleBaseInfo.roleID
};
l.NetMgr.http.sendReqWithMask(p.HttpConst.REQ_POP_GIFT, t);
};
t.prototype.reqLookGiftActive = function(t, e) {
var o = {
roleID: d.RoleBaseInfo.roleID,
giftId: t
};
this.flag = e;
l.NetMgr.http.sendReqWithMask(p.HttpConst.REQ_LOOK_GIFT, o);
};
t.prototype.reqTrggerGiftActive = function() {
var t = {
roleID: d.RoleBaseInfo.roleID
};
l.NetMgr.http.sendReqWithMask(p.HttpConst.REQ_TRGGER_GIFT, t);
};
t.prototype.reqBuyGiftActive = function(t, e) {
this.gear = e - 1;
var o = {
roleID: d.RoleBaseInfo.roleID,
giftId: t,
giftGear: e
};
l.NetMgr.http.sendReqWithMask(p.HttpConst.REQ_BUY_GIFT, o);
};
t.prototype.setOpenGiftUI = function(t) {
var e = [];
this.openPopGift = !1;
this.popGiftTimeArr = [];
for (var o in t.ejectGiftDatas.allGiftEndTimes) {
var i = t.ejectGiftDatas.allGiftEndTimes[o];
e.push(i);
}
e.sort(function(t, e) {
return t - e;
});
if (0 != e.length) {
this.openPopGift = !0;
this.popGiftTimeArr = e;
}
t.ejectGiftDatas.isNotGet && (this.popGiftTanhao = !0);
};
t.prototype.setHomeDataUI = function(t) {
if (t.hasOwnProperty("ejectGiftDatas") && 0 != t.ejectGiftDatas.curTriggerGifts.length) {
var e = [], o = t.ejectGiftDatas.allGiftEndTimes;
for (var s in o) e.push(o[s]);
e.sort(function(t, e) {
return t - e;
});
i.MessageCenter.dispatch(h.EvName.GET_LIMIT_GIFT_TIME, {
time: e
});
i.MessageCenter.dispatch(h.EvName.GET_GIFT_ING_TIME, {
time: e
});
this.popGiftToggle = t.ejectGiftDatas.curTriggerGifts[0];
this.openPopGift = !0;
this.popGiftTanhao = !0;
}
};
return t;
}();
o.PopGiftModel = new m();
cc._RF.pop();
}, {
"../../scripts/core/events/MessageCenter": void 0,
"../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../scripts/gameconfigs/LangMgr": void 0,
"../../scripts/gui/uicomponents/Alert": void 0,
"../../scripts/mgrs/BundleMgr": void 0,
"../../scripts/mgrs/LayerMgr": void 0,
"../../scripts/mgrs/StoryDialogMgr": void 0,
"../../scripts/models/StoreModel": void 0,
"../../scripts/models/vos/RoleBaseInfo": void 0,
"../../scripts/net/HttpConst": void 0,
"../../scripts/net/NetMgr": void 0,
"../../scripts/utils/EvName": void 0
} ],