WishTreeModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "604abnBzOZBrIGadKvc9SGf", "WishTreeModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.WishTreeModel = void 0;
var i = t("../../scripts/core/events/MessageCenter"), s = t("../../scripts/gui/uicomponents/Alert"), n = t("../../scripts/net/HttpConst"), r = t("../../scripts/mgrs/StoryDialogMgr"), a = t("../../scripts/core/ui/mgrs/PopUpMgr"), c = t("../../scripts/mgrs/BundleMgr"), p = t("../../scripts/gui/uiComSCript/PlayCartoonUI"), l = t("../../scripts/net/NetMgr"), h = t("../../scripts/gameconfigs/LangMgr"), u = t("../../scripts/gameconfigs/CFMgr"), d = t("../../scripts/mgrs/TimeMgr"), g = function() {
function t() {}
t.prototype.init = function() {
var t = this;
i.MessageCenter.on(n.HttpConst.GET_OPEN_ACTIVE, function(e, o) {
1 == o.eRet ? t.openWishReward() : 2 == o.eRet ? s.default.show(h.getText(4061)) : 3 == o.eRet && s.default.show(h.getText(4045));
}, this);
i.MessageCenter.on(n.HttpConst.GET_SIGN_AWARD, function(t, e) {
1 == e.eRet && r.default.addShowRewardUI1(e.rewardArray, 0, e.equipObj);
}, this);
i.MessageCenter.on(n.HttpConst.GET_PRAY_SIGN_ACTIVR, function(e, o) {
1 == o.eRet ? c.default.prefabs.load("comUI/PlayCartoonUI", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
a.PopUpMgr.addPopUp(i);
i.addComponent(p.PlayCartoonUI).setData([ "drawmanhua" ], function() {
t.getReward();
});
}) : 3 == o.eRet ? s.default.show(h.getText(4192)) : s.default.show(h.getText(4193));
}, this);
i.MessageCenter.on(n.HttpConst.GET_PRAY_SIGN_AWARD, function(t, e) {
1 == e.eRet && c.default.prefabs.load("itemsUI/SignShowLuckyUI", cc.Prefab, function(t, o) {
var i = cc.instantiate(o);
a.PopUpMgr.addPopUp(i, void 0, 2, !0);
i.addComponent("SignShowLuckyUI").setData(e);
});
}, this);
};
t.prototype.reqWishAction = function() {
l.NetMgr.http.sendRequest(n.HttpConst.GET_OPEN_ACTIVE, {});
};
t.prototype.reqOpenWishReward = function() {
l.NetMgr.http.sendRequest(n.HttpConst.GET_SIGN_AWARD, {});
};
t.prototype.openWishReward = function() {
var t = this, e = u.getTable("signvow"), o = e[1], i = d.TimeMgr.getSTimestamp();
for (var n in e) if (i >= parseInt(e[n].timedown) && i < parseInt(e[n].timeup)) {
o = e[n];
break;
}
parseInt(o.text) > 0 ? s.default.popLayer(h.getText(o.text), this.openRewardUI.bind(this)) : c.default.prefabs.load("comUI/PlayCartoonUI", cc.Prefab, function(e, i) {
var s = cc.instantiate(i);
a.PopUpMgr.addPopUp(s);
s.addComponent(p.PlayCartoonUI).setData([ o.pic ], t.openRewardUI);
});
};
t.prototype.openRewardUI = function() {
o.WishTreeModel.reqOpenWishReward();
};
t.prototype.reqSeekSign = function() {
l.NetMgr.http.sendRequest(n.HttpConst.GET_PRAY_SIGN_ACTIVR, {});
};
t.prototype.getReward = function() {
l.NetMgr.http.sendRequest(n.HttpConst.GET_PRAY_SIGN_AWARD, {});
};
return t;
}();
o.WishTreeModel = new g();
cc._RF.pop();
}, {
"../../scripts/core/events/MessageCenter": void 0,
"../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../scripts/gameconfigs/CFMgr": void 0,
"../../scripts/gameconfigs/LangMgr": void 0,
"../../scripts/gui/uiComSCript/PlayCartoonUI": void 0,
"../../scripts/gui/uicomponents/Alert": void 0,
"../../scripts/mgrs/BundleMgr": void 0,
"../../scripts/mgrs/StoryDialogMgr": void 0,
"../../scripts/mgrs/TimeMgr": void 0,
"../../scripts/net/HttpConst": void 0,
"../../scripts/net/NetMgr": void 0
} ],