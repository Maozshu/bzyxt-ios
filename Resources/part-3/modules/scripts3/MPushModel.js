MPushModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "1e95aEsYTxLT4fWzPjThhW0", "MPushModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.MPushModel = void 0;
var i = t("../../scripts/core/events/MessageCenter"), s = t("../../scripts/gameconfigs/CFMgr"), n = t("../../scripts/gameconfigs/LangMgr"), r = t("../../scripts/mgrs/TimeMgr"), a = t("../../scripts/net/HttpConst"), c = t("../../scripts/net/NetMgr"), p = function() {
function t() {
this.pushDataMap = [];
this.pushTypeMap = {
1: [],
2: [],
3: [],
4: [],
5: []
};
this.pushIsOpen = {};
}
t.prototype.init = function() {
this.pushDataMap = [];
this.pushTypeMap = {
1: [],
2: [],
3: [],
4: [],
5: []
};
var t = s.getTable("push");
for (var e in t) {
var o = t[e];
this.pushTypeMap[o.group].push(e);
}
i.MessageCenter.on(a.HttpConst.UP_PUSH_SWITCH, this.onPushSwtchCall, this);
};
t.prototype.reqPushSwtch = function(t) {
c.NetMgr.http.sendRequest(a.HttpConst.UP_PUSH_SWITCH, {
gIdMap: t
});
};
t.prototype.onPushSwtchCall = function(t, e) {
if (1 == e.eRet) for (var o in e.pushSwitchData) this.pushIsOpen[o] = e.pushSwitchData[o];
};
t.prototype.setPushData = function(t, e) {
this.pushDataMap = t;
this.pushIsOpen = e;
for (var o = 0; o < t.length; o++) {
var i = t[o], n = s.getItem(i[0], "push");
1 == this.pushIsOpen[n.group] ? this.addPushToPhone(i) : this.deleteBossPush(n.group);
}
};
t.prototype.addPushToPhone = function(t) {
switch (t[0]) {
case 1:
var e = t[1][0].toString() + "," + t[1][1];
this.addPushMess(1, 100, e, 1);
break;

case 8:
var o = t[1], i = o[0].toString() + "," + o[1], s = o[2].toString() + "," + o[3];
this.addPushMess(8, 800, i, 1);
this.addPushMess(8, 801, s, 1);
break;

case 10:
var n = t[1], r = n[0].toString() + "," + n[1] + "," + t[3];
this.addPushMess(10, 1e3, r, 1 == t[1] ? 2 : 3);
break;

case 11:
var a = t[1], c = a[0].toString() + "," + a[1] + "," + t[3];
this.addPushMess(11, 1100, c, 1 == t[1] ? 2 : 3);
break;

case 12:
case 13:
case 14:
case 7:
for (var p = t[1], l = 0; l < p.length; l++) {
var h = p[l];
this.addPushMess(t[0], 100 * t[0] + l, h, 4);
}
break;

case 2:
case 3:
case 4:
case 5:
case 6:
this.addPushMess(t[0], 100 * t[0], t[1], 5);
}
};
t.prototype.addTypePush = function(t) {
for (var e = this.pushTypeMap[t], o = 0; o < e.length; o++) {
var i = this.pushDataMap[e[o]];
this.addPushToPhone(i);
}
this.pushIsOpen[t] = 1;
};
t.prototype.deleteBossPush = function(t) {
for (var e = this.pushTypeMap[t], o = 0; o < e.length; o++) this.cleanPushToPhone(e[o]);
this.pushIsOpen[t] = 0;
};
t.prototype.cleanPushToPhone = function(t) {
switch (t) {
case 1:
case 2:
case 3:
case 4:
case 5:
case 6:
case 10:
case 11:
this.deletePushMess(100 * t);
break;

case 8:
this.deletePushMess(800);
this.deletePushMess(801);
break;

case 12:
case 13:
case 14:
case 7:
for (var e = this.pushDataMap[t], o = 0; o < e.length; o++) this.deletePushMess(100 * t + o);
}
};
t.prototype.addPushMess = function(t, e, o, i) {
var r = s.getItem(t, "push"), a = n.getText(0 == r.title ? 6000201 : r.title), c = n.getText(r.description);
switch (cc.sys.os) {
case cc.sys.OS_ANDROID:
break;

case cc.sys.OS_IOS:
jsb.reflection.callStaticMethod("AppController", "AddPushNotify:noticeId:noticeTime:noticeType:title:content:", e.toString(), o.toString(), i.toString(), a, c);
}
};
t.prototype.deletePushMess = function(t) {
switch (cc.sys.os) {
case cc.sys.OS_ANDROID:
break;

case cc.sys.OS_IOS:
jsb.reflection.callStaticMethod("AppController", "deletePushNotify:noticeId:", t.toString());
}
};
t.prototype.starHangUpPushMess = function(t, e) {
var o = Math.floor(.001 * r.TimeMgr.getSTimestamp() + e), i = !1;
2 == t && 1 == this.pushIsOpen[2] ? i = !0 : (5 != t && 6 != t || 1 != this.pushIsOpen[4]) && (3 != t && 4 != t || 1 != this.pushIsOpen[3]) || (i = !0);
i && this.addPushToPhone([ t, o ]);
};
t.prototype.endCloseHangPush = function(t) {
this.deletePushMess(t);
};
t.prototype.jump = function() {};
return t;
}();
o.MPushModel = new p();
cc._RF.pop();
}, {
"../../scripts/core/events/MessageCenter": void 0,
"../../scripts/gameconfigs/CFMgr": void 0,
"../../scripts/gameconfigs/LangMgr": void 0,
"../../scripts/mgrs/TimeMgr": void 0,
"../../scripts/net/HttpConst": void 0,
"../../scripts/net/NetMgr": void 0
} ],