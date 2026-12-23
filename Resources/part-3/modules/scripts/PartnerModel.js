PartnerModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "7dca3RNsSFETLBJp0wDILCz", "PartnerModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.PartnerModel = void 0;
var i = t("../gameconfigs/CFMgr"), n = t("../core/events/MessageCenter"), r = t("../net/HttpConst"), a = t("../utils/EvName"), s = t("../net/NetMgr"), l = t("./vos/RoleBaseInfo"), c = t("../mgrs/TimeMgr"), p = t("./RoleOtherInfo"), h = t("./MarryModel"), u = t("../mgrs/GSceneMgr"), f = function() {
function t() {
this.loginTipped = !1;
this.retrievePartnerId = 0;
this.curPartnerData = [];
this.mapPartnerNpcId = [ 1, 2, 3 ];
this.mapPartnerNpcPos = {};
this.MaxSelectedCount = 0;
this.randomCount = 0;
this.partnetDatas = {};
this.spousePosRecord = {};
}
t.prototype.init = function() {};
t.prototype.initPartners = function() {};
t.prototype.checkPanrner = function(t) {
for (var e = 0; e < this.curPartnerData.length; e++) if (this.curPartnerData[e][0] == t) return !0;
return !1;
};
t.prototype.updatePartners = function() {};
t.prototype.checkPanrnerPos = function(t, e) {
for (var o in this.mapPartnerNpcPos) if (this.mapPartnerNpcPos[o].x == t && this.mapPartnerNpcPos[o].y == e) {
this.randomCount++;
return !0;
}
return !1;
};
t.prototype.getPartnerState = function(t) {
for (var e = 0; e < this.curPartnerData.length; ++e) if (this.curPartnerData[e][0] == t) return this.curPartnerData[e][1];
return -1;
};
t.prototype.reqUpPartnerQueue = function(t) {
s.NetMgr.http.sendRequest(r.HttpConst.UP_PARTNER_QUEQUE, {
upPartners: t,
roleID: l.RoleBaseInfo.roleID
});
};
t.prototype.reqRetrievePartner = function() {
s.NetMgr.http.sendRequest(r.HttpConst.RETRIEVE_PARTNER, {
roleID: l.RoleBaseInfo.roleID
});
};
t.prototype.setPartnetsData = function(t) {
this.partnetDatas = t;
};
t.prototype.addPartnerData = function(t) {
for (var e in t) {
this.partnetDatas[parseInt(e)] = t[e];
1 == i.getItem(parseInt(e), "Friend").type && n.MessageCenter.dispatch(a.EvName.CHANGE_MARRY_WIFE, {
partnerID: e
});
}
Object.keys(this.partnetDatas).length > 1 && n.MessageCenter.dispatch("partnerDataUpdate");
};
t.prototype.deletePartnerData = function(t) {
for (var e = 0; e < t.length; e++) delete this.partnetDatas[t[e]];
n.MessageCenter.dispatch("partnerDataUpdate");
n.MessageCenter.dispatch(a.EvName.CHANGE_PARTNER);
};
t.prototype.getPartnerIds = function(t) {
void 0 === t && (t = !1);
var e = [], o = h.MarryModel.houseMap;
for (var n in this.partnetDatas) if (1 == this.partnetDatas[n].s) e.push(parseInt(n)); else if (t) e.push(+n); else {
var r = !1;
for (var a in o) if (parseInt(a + o[a]) == u.GSceneMgr.curSceneID) {
r = !0;
break;
}
r && 1 == i.getItem(n, "Friend").type && e.push(parseInt(n));
}
return e;
};
t.prototype.getHomePartnerId = function() {
var t = 0;
for (var e in this.partnetDatas) if (0 == t) t = parseInt(e); else {
if (1 == this.partnetDatas[e].s) {
t = parseInt(e);
break;
}
1 == i.getItem(e, "Friend").type && (t = parseInt(e));
}
return t;
};
t.prototype.getStimeSinceLastLogin = function() {
var t = 0;
this.loginTipped && (t = p.RoleOtherInfo.lastT - c.TimeMgr.getSTimestamp()) < 0 && (t = 0);
return t;
};
t.prototype.checkMarryPartner = function() {
for (var t in this.partnetDatas) if (1 == i.getItem(t, "Friend").type) return parseInt(t);
return 0;
};
t.prototype.recordSpousePos = function(t, e) {
this.spousePosRecord[t] = {
x: e.x,
y: e.y
};
};
t.prototype.getSpousePos = function(t) {
return this.spousePosRecord.hasOwnProperty(t) ? this.spousePosRecord[t] : null;
};
t.prototype.getPartnerLv = function(t) {
var e = this.partnetDatas[t];
if (e) {
var o = i.getItem(t, "Friend"), n = i.getItem(o.content, "Friend_attribute").levellimit.split(",").map(function(t) {
return +t;
}), r = n[e.ln] ? n[e.ln] : 1;
return Math.min(l.RoleBaseInfo.maxLevel, r);
}
return 1;
};
t.prototype.getPartnerData = function(t) {
var e = this.partnetDatas[t];
return e ? JSON.parse(JSON.stringify(e)) : null;
};
t.prototype.getPartnerAttrTree = function(t) {
var e = i.getItem(t, "Friend");
if (e) {
var o = i.getItem(e.content, "Friend_attribute");
if (o) {
var n = o.talentId, r = this.getPartnerLv(t), a = i.getTable("Friend_tree");
for (var s in a) if (a[s].Group == n && a[s].price <= r) return a[s];
}
}
return null;
};
t.prototype.destroy = function() {
this.loginTipped = !1;
this.partnetDatas = {};
};
return t;
}();
o.PartnerModel = new f();
cc._RF.pop();
}, {
"../core/events/MessageCenter": "MessageCenter",
"../gameconfigs/CFMgr": "CFMgr",
"../mgrs/GSceneMgr": "GSceneMgr",
"../mgrs/TimeMgr": "TimeMgr",
"../net/HttpConst": "HttpConst",
"../net/NetMgr": "NetMgr",
"../utils/EvName": "EvName",
"./MarryModel": "MarryModel",
"./RoleOtherInfo": "RoleOtherInfo",
"./vos/RoleBaseInfo": "RoleBaseInfo"
} ],