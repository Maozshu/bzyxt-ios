GuideMgr: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "5eb63wFuFBB/IHZUBshsrxb", "GuideMgr");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.GuideMgr = void 0;
var i = t("../../core/events/MessageCenter"), n = t("../../core/ui/mgrs/PopUpMgr"), r = t("../../mgrs/BundleMgr"), a = t("../../mgrs/LocalStorageMgr"), s = t("../../models/RoleOtherInfo"), l = t("../../net/HttpConst"), c = t("../../net/NetMgr"), p = t("../../utils/EvName"), h = t("../../gameconfigs/CFMgr"), u = t("../../models/vos/RoleBaseInfo"), f = t("../../mgrs/LayerMgr"), d = function() {
function t() {
this.guidAy = [];
this.guideMap = {};
this.bigMapGuide = !1;
this.mapLoading = !1;
this.catching = !1;
this.aimNpc = null;
this.closeGuideState = !1;
}
t.prototype.init = function() {
this.guideID = 0;
this.guideState = !1;
this.guidAy = [];
this.closeGuideState = !1;
var t = this;
i.MessageCenter.on(p.EvName.GUIDE_EVENT, function(e, o) {
var l = a.LocalStorageMgr.getItem("suicided" + u.RoleBaseInfo.roleID);
if (0 == s.RoleOtherInfo.reBirthTime && !l) {
i.MessageCenter.dispatch(p.EvName.MAIN_MENU_EVENT, 7);
t.guideState = !0;
t.setBeginGuide(o.id);
r.default.prefabs.load("BeginGuideUI", cc.Prefab, function(t, e) {
var i = cc.instantiate(e);
i.getComponent("BeginGuideUI").setGuidData(o);
n.PopUpMgr.addPopUp(i, f.LayerMgr.topLayer, 0);
});
}
}, this);
i.MessageCenter.on(l.HttpConst.OPEN_NOVICE, function() {
t.setBeginGuide(0);
t.setGuideState(t.guideID);
}, this);
};
t.prototype.reqCurrentGuideId = function(t) {
this.guideID = t;
this.guideState = !1;
c.NetMgr.http.sendRequest(l.HttpConst.OPEN_NOVICE, {
noviceID: t
});
840990 == t && (this.bigMapGuide = !0);
};
t.prototype.enterFirstGuide = function(t, e) {
if (!this.closeGuideState && !(s.RoleOtherInfo.reBirthTime > 0 || 1 == this.guidAy[0] || this.guidAy[0] >= t)) {
var o = h.getItem(t, "newguide");
if (o && o.start == e) {
i.MessageCenter.dispatch(p.EvName.OPEN_MENU_EVENT, 0);
i.MessageCenter.dispatch(p.EvName.GUIDE_EVENT, o);
} else if (o && o.start == e) {
i.MessageCenter.dispatch(p.EvName.OPEN_MENU_EVENT, 0);
i.MessageCenter.dispatch(p.EvName.GUIDE_EVENT, o);
}
}
};
t.prototype.setGuideData = function(t) {
this.guidAy = t;
};
t.prototype.addGuidePage = function(t, e) {
e ? this.guideMap[e] = t : this.guideMap[t.node.name] = t;
};
t.prototype.getGuidePage = function(t) {
return !(!this.guideMap.hasOwnProperty(t) || null == this.guideMap[t]) && this.guideMap[t];
};
t.prototype.deleteGuidePage = function(t) {
if (this.guideMap.hasOwnProperty(t)) {
this.guideMap[t] = null;
delete this.guideMap[t];
}
};
t.prototype.setBeginGuide = function(t) {
var e = u.RoleBaseInfo.roleID;
a.LocalStorageMgr.setItem("&*%guide*&" + e, t.toString());
};
t.prototype.judgeGuideState = function() {
var t = !1, e = u.RoleBaseInfo.roleID, o = 0;
a.LocalStorageMgr.getItem("&*%guide*&" + e) && (o = parseInt(a.LocalStorageMgr.getItem("&*%guide*&" + e)));
if (0 == o) return t;
var n = h.getItem(o, "newguide");
if (n) {
t = !0;
i.MessageCenter.dispatch(p.EvName.OPEN_MENU_EVENT, 0);
i.MessageCenter.dispatch(p.EvName.GUIDE_EVENT, n);
}
return t;
};
t.prototype.setGuideState = function(t) {
this.guidAy[1] = t;
};
t.prototype.checkGuidingState = function() {
return this.guideState;
};
t.prototype.checkBigGuide = function() {
return this.bigMapGuide;
};
t.prototype.setBigGuide = function(t) {
this.bigMapGuide = t;
};
t.prototype.getNewGuideChangeSceneId = function() {
var t = [ 0 ], e = u.RoleBaseInfo.roleID, o = 0;
a.LocalStorageMgr.getItem("&*%guide*&" + e) && (o = parseInt(a.LocalStorageMgr.getItem("&*%guide*&" + e)));
if (0 == o) return t;
var i = h.getItem(o, "newguide");
if (i.point.length > 0) {
t[0] = parseInt(i.point[0]);
t.push(parseInt(i.point[1]));
t.push(parseInt(i.point[2]));
}
return t;
};
t.prototype.getNpcPosition = function(t) {
this.aimNpc && cc.isValid(this.aimNpc, !0) && this.aimNpc.getPosition(t);
};
t.prototype.destroy = function() {
this.guideState = !1;
this.guideID = 0;
this.guidAy = [];
this.closeGuideState = !1;
var t = u.RoleBaseInfo.roleID;
a.LocalStorageMgr.removeItem("&*%guide*&" + t);
};
return t;
}();
o.GuideMgr = new d();
cc._RF.pop();
}, {
"../../core/events/MessageCenter": "MessageCenter",
"../../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../../gameconfigs/CFMgr": "CFMgr",
"../../mgrs/BundleMgr": "BundleMgr",
"../../mgrs/LayerMgr": "LayerMgr",
"../../mgrs/LocalStorageMgr": "LocalStorageMgr",
"../../models/RoleOtherInfo": "RoleOtherInfo",
"../../models/vos/RoleBaseInfo": "RoleBaseInfo",
"../../net/HttpConst": "HttpConst",
"../../net/NetMgr": "NetMgr",
"../../utils/EvName": "EvName"
} ],