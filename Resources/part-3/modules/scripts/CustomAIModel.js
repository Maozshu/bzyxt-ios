CustomAIModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "1e4ddZNi2xMl4CKMY7RVsMS", "CustomAIModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.CustomAIModel = void 0;
var i = t("../net/HttpConst"), n = t("../net/NetMgr"), r = t("../core/events/MessageCenter"), a = t("../gui/uicomponents/Alert"), s = t("../gameconfigs/LangMgr"), l = t("../utils/EvName"), c = t("./UserModel"), p = t("../gameconfigs/CFMgr"), h = t("../utils/MadUtilsTS"), u = function() {
function t() {
this.option = 0;
}
t.prototype.init = function() {
r.MessageCenter.on(i.HttpConst.SAVE_CUSTOM_AI, this.saveAiData, this);
r.MessageCenter.on(i.HttpConst.GET_CUSTOM_AI, this.getAIInfoData, this);
r.MessageCenter.on(i.HttpConst.SET_CHAT_PK_OPTION, this.onSetOption, this);
};
t.prototype.saveAiData = function() {
a.default.show(s.getText(7049));
};
t.prototype.getAIInfoData = function(t, e) {
this.option = e.option;
r.MessageCenter.dispatch(l.EvName.ON_GET_AI_DATA, e);
};
t.prototype.onSetOption = function(t, e) {
if (1 == e.eRet) {
this.option = e.option;
r.MessageCenter.dispatch(l.EvName.SET_CHAT_PK_OPTION, e.option);
} else a.default.show(s.getText(6000813));
};
t.prototype.saveCustomAI = function(t) {
n.NetMgr.http.sendRequest(i.HttpConst.SAVE_CUSTOM_AI, t);
};
t.prototype.getCustomAI = function() {
n.NetMgr.http.sendRequest(i.HttpConst.GET_CUSTOM_AI, {});
};
t.prototype.setOption = function(t) {
n.NetMgr.http.sendRequest(i.HttpConst.SET_CHAT_PK_OPTION, {
option: t
});
};
t.prototype.extractStatusEfs = function(t) {
var e = c.UserModel.entity;
e.updateUltimateSkills();
var o = e.attackSkillEquipped, i = h.MadUtilsTS.getAvailableFeats(o, e.getSkillLv(o)), n = new Set();
this.getEffects(i, t, n);
for (var r = e.ultimateSkills.concat(e.fistUltimateSkills), a = [ 1993, 1986, 1988, 1921, 1922, 1923, 2082, 2124, 2165, 2177 ], s = 0; s < r.length; ++s) {
var l = r[s];
if (!(a.indexOf(l) >= 0)) {
var p = h.MadUtilsTS.getAvailableFeats(l, e.getSkillLv(l));
this.getEffects(p, t, n);
}
}
return n;
};
t.prototype.getEffects = function(t, e, o) {
for (var i = 0; i < t.length; ++i) {
var n = t[i];
if (135702 != n) {
for (var r = p.getItem(n, "feat"), a = 1; a <= 5; ++a) {
var s = "Buff" + a + "ID", l = "Buff" + a + "Probability";
if (r.hasOwnProperty(s) && r[s].length > 0 && r[l] > 0) for (var c = 0; c < r[s].length; ++c) {
var h = r[s][c], u = p.getItem(h, "buff");
"0" != u.Name && u.Type == e && o.add(h);
if (128001 == n) for (var f = 0; f < u.withbuff.length; f++) {
var d = u.withbuff[f];
this.setEffects(d, e, o);
}
}
}
if (2 == e) {
var g = r.SpecialBuff, m = r.SpecialProbability;
for (a = 0; a < g.length; ++a) m[a] && m[a] > 0 && o.add(g[a]);
}
}
}
};
t.prototype.setEffects = function(t, e, o) {
var i = p.getItem(t, "buff");
if (i) {
"0" != i.Name && i.Type == e && o.add(t);
for (var n = 0; n < i.withbuff.length; n++) {
var r = i.withbuff[n];
this.setEffects(r, e, o);
}
for (var a = 0; a < i.DataM.length; a++) {
r = i.DataM[a];
this.setEffects(r, e, o);
}
}
};
return t;
}();
o.CustomAIModel = new u();
cc._RF.pop();
}, {
"../core/events/MessageCenter": "MessageCenter",
"../gameconfigs/CFMgr": "CFMgr",
"../gameconfigs/LangMgr": "LangMgr",
"../gui/uicomponents/Alert": "Alert",
"../net/HttpConst": "HttpConst",
"../net/NetMgr": "NetMgr",
"../utils/EvName": "EvName",
"../utils/MadUtilsTS": "MadUtilsTS",
"./UserModel": "UserModel"
} ],