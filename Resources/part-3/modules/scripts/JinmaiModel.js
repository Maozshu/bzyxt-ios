JinmaiModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "6cacfO8iZ9EMb3G5QYwrf+k", "JinmaiModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.JinmaiModel = void 0;
var i = t("../gameconfigs/CFMgr"), n = t("../gameconfigs/LangMgr"), r = t("../core/events/MessageCenter"), a = t("../net/HttpConst"), s = t("./UserModel"), l = t("../gui/uicomponents/Alert"), c = t("./vos/RoleBaseInfo"), p = t("../utils/EvName"), h = t("../net/NetMgr"), u = t("../mgrs/BundleMgr"), f = t("../core/ui/mgrs/PopUpMgr"), d = t("../mgrs/LayerMgr"), g = function() {
function e() {
this.meridianDic = {};
this.acupoint2Lv = {};
this.meridianDic = {};
this.acupoint2Lv = {};
}
e.prototype.init = function() {
var e = this;
Promise.resolve().then(function() {
return t("../../scripts2/ui/zhenyuanUI/Meridian");
}).then(function(t) {
var o = t.Meridian;
e.meridianDic[1] = new o(1);
e.meridianDic[2] = new o(2);
e.meridianDic[3] = new o(3);
e.meridianDic[4] = new o(4);
r.MessageCenter.on(a.HttpConst.UPGRADE_ACUPOINT, function(t, o) {
var a = s.UserModel.entity;
if (1 == o.eRet) {
4001 == o.veinID && 1 == o.lv && u.default.prefabs.load("comUI/PromptUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
f.PopUpMgr.addPopUp(o, d.LayerMgr.topLayer);
var i = o.addComponent("PromptUI");
i.setData(n.getText(1397), !1, null, function() {});
i.setEnterBtn();
});
e.acupoint2Lv[o.veinID] = o.lv;
a.updateAcpt(o.veinID, o.lv);
var l = i.getItem(o.veinID, "acupoint"), h = e.meridianDic[l.meridians];
h.isclosed || h.addAcptID(o.veinID);
c.RoleBaseInfo.zhenyuan = o.psych;
r.MessageCenter.dispatch(p.EvName.UPDATE_ACPT_INFO);
r.MessageCenter.dispatch(p.EvName.CHANGE_ROLE_INFO);
}
}, e);
r.MessageCenter.on(a.HttpConst.RESET_ACUPOINT, function(t, o) {
var a = s.UserModel.entity;
if (1 == o.eRet) {
e.meridianDic[1].reset();
e.meridianDic[2].reset();
e.meridianDic[3].reset();
for (var h in e.acupoint2Lv) if (4 != i.getItem(h, "acupoint").meridians) {
delete e.acupoint2Lv[h];
a.removeAcupoint(h);
}
c.RoleBaseInfo.zhenyuan = o.psych;
r.MessageCenter.dispatch(p.EvName.UPDATE_ACPT_INFO, !0);
r.MessageCenter.dispatch(p.EvName.CHANGE_ROLE_INFO);
} else 2 == o.eRet && l.default.show(n.getText(1330));
}, e);
});
};
e.prototype.hasAcupoint = function(t) {
return this.getAcptLv(t) > 0;
};
e.prototype.getMeridianModel = function(t) {
return this.meridianDic[t];
};
e.prototype.reqUpgrdAcupoint = function(t) {
var e = {
veinID: t
};
h.NetMgr.http.sendRequest(a.HttpConst.UPGRADE_ACUPOINT, e);
};
e.prototype.resetAcupoint = function() {
h.NetMgr.http.sendRequest(a.HttpConst.RESET_ACUPOINT);
};
e.prototype.getAcptLv = function(t) {
return this.acupoint2Lv.hasOwnProperty(t) ? this.acupoint2Lv[t] : 0;
};
e.prototype.getAcpObj = function() {
var t = [];
for (var e in this.acupoint2Lv) {
var o = {
acupoint: e,
level: this.acupoint2Lv[e]
};
t.push(o);
}
t.length <= 0 && t.push({
acupoint: 1,
level: 0
});
return t;
};
e.prototype.parseMeridianInfo = function(t) {
this.acupoint2Lv = t;
for (var e in this.meridianDic) this.meridianDic[e].acupoint2Lv = t;
var o = i.getTable("meridians");
for (var e in o) for (var n = o[e].id, r = o[e], a = this.meridianDic[n], l = 1; l <= a.numLayers; ++l) {
for (var c = r["acupoint" + l], p = !0, h = 0; h < c.length; ++h) if (this.acupoint2Lv.hasOwnProperty(c[h]) && this.acupoint2Lv[c[h]] > 0) {
a.addAcptID(c[h]);
p = !1;
break;
}
if (p) break;
}
var u = s.UserModel.entity;
for (var e in t) u.updateAcpt(e, t[e]);
};
e.prototype.destroy = function() {
for (var t in this.meridianDic) this.meridianDic[t].reset();
this.acupoint2Lv = {};
};
return e;
}();
o.JinmaiModel = new g();
cc._RF.pop();
}, {
"../../scripts2/ui/zhenyuanUI/Meridian": void 0,
"../core/events/MessageCenter": "MessageCenter",
"../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../gameconfigs/CFMgr": "CFMgr",
"../gameconfigs/LangMgr": "LangMgr",
"../gui/uicomponents/Alert": "Alert",
"../mgrs/BundleMgr": "BundleMgr",
"../mgrs/LayerMgr": "LayerMgr",
"../net/HttpConst": "HttpConst",
"../net/NetMgr": "NetMgr",
"../utils/EvName": "EvName",
"./UserModel": "UserModel",
"./vos/RoleBaseInfo": "RoleBaseInfo"
} ],