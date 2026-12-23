WMapAdvModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "af10dATx/VJc6W3vqFGS7E/", "WMapAdvModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.WMapAdvModel = void 0;
var i = t("../core/events/MessageCenter"), n = t("../net/HttpConst"), r = t("../gameconfigs/LangMgr"), a = t("../gameconfigs/CFMgr"), s = t("./IntimacyModel"), l = t("../utils/EvName"), c = t("./RumorModel"), p = t("../net/NetMgr"), h = t("../gui/uicomponents/Alert"), u = t("./NewAdventureModel"), f = function() {
function e() {
this.started = !1;
this.advNpcs = null;
this.triggered = !1;
this.advCurId = 0;
}
e.prototype.init = function() {
var t = this;
this.started = !1;
this.advNpcs = null;
this.triggered = !1;
this.advCurId = 0;
var e = this;
i.MessageCenter.on(n.HttpConst.REQ_WM_ADV_RWD, function(o, i) {
var n = !1;
if (i.hasOwnProperty("rewardArray")) for (var l in i.rewardArray) {
n = !0;
break;
}
var c = i.hasOwnProperty("npcArr") && i.npcArr && i.npcArr.length > 0, p = i.hasOwnProperty("liveness");
if (n || c) {
var u = r.getText(695) + "\n";
if (n) {
var f = i.rewardArray;
for (var l in f) {
var d = a.getItem(l, "item");
u += r.getText(d.Name) + (f[l] > 0 ? " +" : "") + f[l] + "\n";
}
}
if (c) {
var g = a.getItem(i.npcArr[0], "npc");
u += r.getText(g.NpcName) + r.getText("807") + (i.npcArr[1] > 0 ? "+" : "") + i.npcArr[1].toString() + "\n";
s.default.setNcpIntimacy(i.npcArr[0], i.npcArr[1]);
}
p && (u += r.getText(6010809) + "+" + i.liveness + "\n");
h.default.show(u);
}
t.refreshDispatch();
e.end();
}, this);
};
e.prototype.start = function() {
this.started = !0;
};
e.prototype.refreshDispatch = function() {
Promise.resolve().then(function() {
return t("../../scripts3/model3/DelegateModel");
}).then(function(t) {
-1 != t.DelegateModel.noticeIndex && (t.DelegateModel.noticeIndex = -1);
if (1 == t.DelegateModel.noticeArr.length) {
t.DelegateModel.noticeArr = [];
i.MessageCenter.dispatch(l.EvName.REFRESH_DISPATCH_NOTICE_BUTTON, !1);
}
});
};
e.prototype.end = function() {
this.started = !1;
i.MessageCenter.dispatch(l.EvName.WM_ADV_END);
i.MessageCenter.dispatch(l.EvName.REMOVE_ADV_NPC, this.advNpcs);
this.advNpcs = null;
this.advCurId = 0;
};
e.prototype.reqAdvReward = function(t, e) {
i.MessageCenter.dispatch(l.EvName.REMOVE_ADV_NPC, this.advNpcs);
var o = {
adventureID: t,
award: e,
eventID: c.RumorModel.eventID
};
u.NewAdventureModel.isDeadMonster = !0;
p.NetMgr.http.sendRequest(n.HttpConst.REQ_WM_ADV_RWD, o);
this.advNpcs = null;
};
e.prototype.genPos = function(t, e) {
var o = {};
switch (e) {
case 1:
o.x = t.x + .75 * t.width;
o.y = t.y + .25 * t.height;
break;

case 2:
o.x = t.x + .25 * t.width;
o.y = t.y + .75 * t.height;
break;

case 1:
o.x = t.x + .75 * t.width;
o.y = t.y + .75 * t.height;
break;

default:
o.x = t.x + .25 * t.width;
o.y = t.y + .25 * t.height;
}
return o;
};
return e;
}();
o.WMapAdvModel = new f();
cc._RF.pop();
}, {
"../../scripts3/model3/DelegateModel": void 0,
"../core/events/MessageCenter": "MessageCenter",
"../gameconfigs/CFMgr": "CFMgr",
"../gameconfigs/LangMgr": "LangMgr",
"../gui/uicomponents/Alert": "Alert",
"../net/HttpConst": "HttpConst",
"../net/NetMgr": "NetMgr",
"../utils/EvName": "EvName",
"./IntimacyModel": "IntimacyModel",
"./NewAdventureModel": "NewAdventureModel",
"./RumorModel": "RumorModel"
} ],