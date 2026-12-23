SpreadFirePackModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "2d578Cq9CFLD4VwpmnDCfg/", "SpreadFirePackModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.SpreadFirePackModel = void 0;
var i = t("../../scripts/core/events/MessageCenter"), s = t("../../scripts/mgrs/StoryDialogMgr"), n = t("../../scripts/net/NetMgr"), r = t("../net3/HttpConst3"), a = t("../utils3/EvName3"), c = t("../../scripts/gameconfigs/CFMgr"), p = t("../../scripts/models/RoleOtherInfo"), l = t("../../scripts/utils/EvName"), h = function() {
function t() {
this.giftArr = null;
this.endT = 0;
}
t.prototype.init = function() {
var t = this;
i.MessageCenter.on(r.HttpConst3.GET_TRANS_GIFT, function(e, o) {
if (1 == o.eRet) {
t.giftArr = o.transGiftDatas.gs;
t.endT = o.endTime;
i.MessageCenter.dispatch(a.EvName3.GET_SFPACK_DATA);
}
}, this);
i.MessageCenter.on(r.HttpConst3.BUY_TRANS_GIFT, function(e, o) {
if (1 == o.eRet) {
t.giftArr = o.transGiftDatas.gs;
p.RoleOtherInfo.setActivityData(80, o.transGiftShow);
(o.rewardArray && !cc.js.isEmptyObject(o.rewardArray) || o.equipObj && !cc.js.isEmptyObject(o.equipObj)) && s.default.addShowRewardUI1(o.rewardArray, 0, o.equipObj);
i.MessageCenter.dispatch(a.EvName3.BUY_SFPACK_EVT);
i.MessageCenter.dispatch(l.EvName.REFRESH_ACTIVE_TIP);
}
}, this);
};
t.prototype.reqGetPackData = function() {
n.NetMgr.http.sendRequest(r.HttpConst3.GET_TRANS_GIFT, {});
};
t.prototype.reqBuyPack = function(t) {
n.NetMgr.http.sendRequest(r.HttpConst3.BUY_TRANS_GIFT, {
giftId: t
});
};
t.prototype.checkState = function(t) {
var e = 0;
if (this.giftArr.indexOf(Number(t)) >= 0) e = 2; else {
for (var o = c.getItem(t, "trans_gift"), i = !0, s = 0; s < o.unlock.length; s++) this.giftArr.indexOf(o.unlock[s]) < 0 && (i = !1);
e = i ? 1 : 0;
}
return e;
};
t.prototype.destroy = function() {};
return t;
}();
o.SpreadFirePackModel = new h();
cc._RF.pop();
}, {
"../../scripts/core/events/MessageCenter": void 0,
"../../scripts/gameconfigs/CFMgr": void 0,
"../../scripts/mgrs/StoryDialogMgr": void 0,
"../../scripts/models/RoleOtherInfo": void 0,
"../../scripts/net/NetMgr": void 0,
"../../scripts/utils/EvName": void 0,
"../net3/HttpConst3": "HttpConst3",
"../utils3/EvName3": "EvName3"
} ],