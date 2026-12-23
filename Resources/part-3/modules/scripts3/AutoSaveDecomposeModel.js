AutoSaveDecomposeModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "9cd300UYaFJ0p3CDwi5XjCG", "AutoSaveDecomposeModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.AutoSaveDecomposeModel = void 0;
var i = t("../../scripts/gameconfigs/LangMgr"), s = t("../../scripts/gameconfigs/CFMgr"), n = t("../../scripts/core/events/MessageCenter"), r = t("../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../scripts/gui/uicomponents/Alert"), c = t("../../scripts/mgrs/BundleMgr"), p = t("../../scripts/mgrs/LayerMgr"), l = t("../../scripts/net/NetMgr"), h = t("../net3/HttpConst3"), u = t("../../scripts/models/InventoryModel"), d = function() {
function t() {}
t.prototype.init = function() {
n.MessageCenter.on(h.HttpConst3.GET_PLAYER_AUTO_CONFIG, this.onGetPlayerAutoConfig, this);
n.MessageCenter.on(h.HttpConst3.SET_PLAYER_AUTO_CONFIG, this.onSetPlayerAutoConfig, this);
n.MessageCenter.on(h.HttpConst3.PLAYER_AUTO_OBJ, this.onPlayerAutoObj, this);
};
t.prototype.onGetPlayerAutoConfig = function(t, e) {
e.eRet && c.default.prefabs.load("shopUI/AutoSaveAlertUI", cc.Prefab, function(t, o) {
var i = cc.instantiate(o);
r.PopUpMgr.addPopUp(i, p.LayerMgr.popUpLayer, r.Modal.Translucent, !0);
i.addComponent("AutoSaveAlertUI").setData(e.at);
});
};
t.prototype.onSetPlayerAutoConfig = function() {};
t.prototype.onPlayerAutoObj = function(t, e) {
if (e.length > 0) {
var o = e.length;
this.showPopText(e, 0, o);
}
};
t.prototype.showPopText = function(t, e, o) {
var n = this;
if (!(e > o - 1)) {
var r = "", c = t[e], p = s.getItem(c[0], "item"), l = i.getText(p.Name) + u.InventoryModel.getEqQuality(c[2]);
if (4001 == c[3]) r = i.getText(6013673).replace(/\[1\]/g, c[4]).replace(/\[2\]/g, l); else {
var h = s.getItem(c[3], "item");
r = i.getText(6013674).replace(/\[1\]/g, i.getText(h.Name)).replace(/\[2\]/g, c[4]).replace(/\[3\]/g, l);
}
a.default.popText({
str: r,
time: 1.5,
fontSize: 28,
outWidth: 3,
toY: 100,
opacity: 150
}, function() {
e++;
n.showPopText(t, e, o);
});
}
};
t.prototype.reqGetPlayerAutoConfig = function() {
l.NetMgr.http.sendRequest(h.HttpConst3.GET_PLAYER_AUTO_CONFIG);
};
t.prototype.reqSetPlayerAutoConfig = function(t) {
l.NetMgr.http.sendRequest(h.HttpConst3.SET_PLAYER_AUTO_CONFIG, {
at: t
});
};
return t;
}();
o.AutoSaveDecomposeModel = new d();
cc._RF.pop();
}, {
"../../scripts/core/events/MessageCenter": void 0,
"../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../scripts/gameconfigs/CFMgr": void 0,
"../../scripts/gameconfigs/LangMgr": void 0,
"../../scripts/gui/uicomponents/Alert": void 0,
"../../scripts/mgrs/BundleMgr": void 0,
"../../scripts/mgrs/LayerMgr": void 0,
"../../scripts/models/InventoryModel": void 0,
"../../scripts/net/NetMgr": void 0,
"../net3/HttpConst3": "HttpConst3"
} ],