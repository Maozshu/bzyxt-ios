TrickExModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "255283BB+pAD6QbR79crE8q", "TrickExModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.TrickExModel = void 0;
var i = t("../../scripts/core/events/MessageCenter"), s = t("../../scripts/core/ui/mgrs/PopUpMgr"), n = t("../../scripts/gui/uicomponents/Alert"), r = t("../../scripts/mgrs/LayerMgr"), a = t("../../scripts/net/HttpConst"), c = t("../../scripts/net/NetMgr"), p = t("../../scripts/utils/EvName"), l = t("../../scripts/gameconfigs/LangMgr"), h = t("../../scripts/gameconfigs/CFMgr"), u = t("./SkillKnackModel"), d = t("../utils3/EvName3"), g = t("../net3/HttpConst3"), m = function() {
function t() {
this.skillTrickExchangeData = null;
this.refreshTime = 0;
this.exchangeShop = [];
this.remainingNum = 0;
this.costPrice = 0;
this.wishSkillId = 0;
this.isWishPool = !1;
}
t.prototype.init = function() {
i.MessageCenter.on(a.HttpConst.GET_SKILL_TRICK_EXCHANGE_DATA, this.onGetTrickExchangeData, this);
i.MessageCenter.on(a.HttpConst.REFRESH_SKILL_TRICK_EXCHANGE_DATA, this.onRefreshTrickExchangeData, this);
i.MessageCenter.on(a.HttpConst.SKILL_TRICK_EXCHANGE_INDEX, this.onTrickExchangeIndex, this);
i.MessageCenter.on(g.HttpConst3.SKILL_TRICK_SET_ID, this.onSetWishId, this);
};
t.prototype.reqTrickExchangeData = function() {
c.NetMgr.http.sendRequest(a.HttpConst.GET_SKILL_TRICK_EXCHANGE_DATA, {});
};
t.prototype.onGetTrickExchangeData = function(t, e) {
if (1 == e.eRet) {
var o = e.skillTrickExchangeData;
this.refreshTime = o.nextRefreshTime;
this.exchangeShop = o.exchangeShop;
this.remainingNum = o.remainingNum;
this.costPrice = o.costPrice;
this.wishSkillId = o.skillId;
cc.assetManager.getBundle("skillGrasp").load("prefabs/TrickExchange/TrickExUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
s.PopUpMgr.addPopUp(o, r.LayerMgr.popUpLayer);
});
}
};
t.prototype.reqRefreshTrickExchange = function() {
c.NetMgr.http.sendRequest(a.HttpConst.REFRESH_SKILL_TRICK_EXCHANGE_DATA, {});
};
t.prototype.onRefreshTrickExchangeData = function(t, e) {
if (1 == e.eRet) {
this.exchangeShop = e.exchangeShop;
this.remainingNum -= 1;
this.remainingNum = Math.max(this.remainingNum, 0);
this.costPrice = e.costPrice;
i.MessageCenter.dispatch(p.EvName.REFRESH_TRICK_EX_LIST);
}
};
t.prototype.reqTrickExchange = function(t) {
c.NetMgr.http.sendRequest(a.HttpConst.SKILL_TRICK_EXCHANGE_INDEX, {
index: t
});
};
t.prototype.onTrickExchangeIndex = function(t, e) {
if (1 == e.eRet) {
i.MessageCenter.dispatch(p.EvName.TRICK_EXCHANGE);
this.wishSkillId = e.skillId;
i.MessageCenter.dispatch(d.EvName3.REFRESH_WISH);
} else 4 == e.eRet && n.default.show(l.getText(1455));
};
t.prototype.showPool = function() {
cc.assetManager.getBundle("skillGrasp").load("prefabs/TrickLottery/TrickPoolUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
s.PopUpMgr.addPopUp(o, r.LayerMgr.popUpLayer, s.Modal.Translucent, !1);
});
};
t.prototype.isAllGet = function(t) {
var e = h.getTable("skill_Trick");
for (var o in e) {
var i = e[o];
if (i.Trick_use_skill == t && !u.SkillKnackModel.isHasKnackOrHigher(i.ID)) return !1;
}
return !0;
};
t.prototype.onSetWishId = function(t, e) {
if (1 == e.eRet) {
this.wishSkillId = e.skillId;
i.MessageCenter.dispatch(d.EvName3.REFRESH_WISH);
} else 2 == e.eRet || 3 == e.eRet && n.default.show(l.getText(6015209), [ {
flag: 0,
name: l.getText("332")
} ]);
};
t.prototype.reqSetWishId = function(t) {
c.NetMgr.http.sendRequest(g.HttpConst3.SKILL_TRICK_SET_ID, {
skillId: t
});
};
return t;
}();
o.TrickExModel = new m();
cc._RF.pop();
}, {
"../../scripts/core/events/MessageCenter": void 0,
"../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../scripts/gameconfigs/CFMgr": void 0,
"../../scripts/gameconfigs/LangMgr": void 0,
"../../scripts/gui/uicomponents/Alert": void 0,
"../../scripts/mgrs/LayerMgr": void 0,
"../../scripts/net/HttpConst": void 0,
"../../scripts/net/NetMgr": void 0,
"../../scripts/utils/EvName": void 0,
"../net3/HttpConst3": "HttpConst3",
"../utils3/EvName3": "EvName3",
"./SkillKnackModel": "SkillKnackModel"
} ],