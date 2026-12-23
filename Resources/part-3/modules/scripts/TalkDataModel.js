TalkDataModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "829b8XBd/9Pka+qaAz1u/uH", "TalkDataModel");
var i = this && this.__awaiter || function(t, e, o, i) {
return new (o || (o = Promise))(function(n, r) {
function a(t) {
try {
l(i.next(t));
} catch (t) {
r(t);
}
}
function s(t) {
try {
l(i.throw(t));
} catch (t) {
r(t);
}
}
function l(t) {
t.done ? n(t.value) : (e = t.value, e instanceof o ? e : new o(function(t) {
t(e);
})).then(a, s);
var e;
}
l((i = i.apply(t, e || [])).next());
});
}, n = this && this.__generator || function(t, e) {
var o, i, n, r, a = {
label: 0,
sent: function() {
if (1 & n[0]) throw n[1];
return n[1];
},
trys: [],
ops: []
};
return r = {
next: s(0),
throw: s(1),
return: s(2)
}, "function" == typeof Symbol && (r[Symbol.iterator] = function() {
return this;
}), r;
function s(t) {
return function(e) {
return l([ t, e ]);
};
}
function l(r) {
if (o) throw new TypeError("Generator is already executing.");
for (;a; ) try {
if (o = 1, i && (n = 2 & r[0] ? i.return : r[0] ? i.throw || ((n = i.return) && n.call(i), 
0) : i.next) && !(n = n.call(i, r[1])).done) return n;
(i = 0, n) && (r = [ 2 & r[0], n.value ]);
switch (r[0]) {
case 0:
case 1:
n = r;
break;

case 4:
a.label++;
return {
value: r[1],
done: !1
};

case 5:
a.label++;
i = r[1];
r = [ 0 ];
continue;

case 7:
r = a.ops.pop();
a.trys.pop();
continue;

default:
if (!(n = a.trys, n = n.length > 0 && n[n.length - 1]) && (6 === r[0] || 2 === r[0])) {
a = 0;
continue;
}
if (3 === r[0] && (!n || r[1] > n[0] && r[1] < n[3])) {
a.label = r[1];
break;
}
if (6 === r[0] && a.label < n[1]) {
a.label = n[1];
n = r;
break;
}
if (n && a.label < n[2]) {
a.label = n[2];
a.ops.push(r);
break;
}
n[2] && a.ops.pop();
a.trys.pop();
continue;
}
r = e.call(t, a);
} catch (t) {
r = [ 6, t ];
i = 0;
} finally {
o = n = 0;
}
if (5 & r[0]) throw r[1];
return {
value: r[0] ? r[1] : void 0,
done: !0
};
}
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.talkDataModel = o.TalkDataEnum = void 0;
var r, a = t("../net/HttpConst"), s = t("../net/NetMgr"), l = t("./vos/RoleBaseInfo"), c = t("./ServerListModel"), p = t("../../splashscreen/TESDKHelper"), h = t("../../splashscreen/SESDKHelper");
(function(t) {
t[t.Choice_Sex = 7] = "Choice_Sex";
t[t.Choice_Identity = 8] = "Choice_Identity";
t[t.Choice_Appearance = 9] = "Choice_Appearance";
t[t.Additional_Choice = 11] = "Additional_Choice";
t[t.Getinto_Game = 16] = "Getinto_Game";
t[t.Mysterious_Man = 17] = "Mysterious_Man";
t[t.HitZhenjian = 18] = "HitZhenjian";
t[t.Tracker = 19] = "Tracker";
t[t.Lin_MartialArts = 20] = "Lin_MartialArts";
t[t.Out_Village = 21] = "Out_Village";
t[t.Young_Hero = 22] = "Young_Hero";
t[t.First_Charge = 23] = "First_Charge";
t[t.panTalk = 30] = "panTalk";
t[t.hitLiuMang = 31] = "hitLiuMang";
t[t.mrytalk1 = 32] = "mrytalk1";
t[t.mrytalk2 = 33] = "mrytalk2";
t[t.shenHouTalk = 34] = "shenHouTalk";
t[t.crazyMan = 35] = "crazyMan";
t[t.hitGuanBin = 36] = "hitGuanBin";
t[t.fightMotian = 37] = "fightMotian";
t[t.seachFignt = 38] = "seachFignt";
t[t.findBigTree = 39] = "findBigTree";
t[t.mrytalk3 = 40] = "mrytalk3";
t[t.towermrytalk = 41] = "towermrytalk";
t[t.zhenjianFight = 42] = "zhenjianFight";
t[t.newAccount = 43] = "newAccount";
t[t.intoComic = 44] = "intoComic";
t[t.skipComic = 45] = "skipComic";
t[t.intoGame = 46] = "intoGame";
})(r = o.TalkDataEnum || (o.TalkDataEnum = {}));
var u = function() {
function t() {}
t.prototype.reqTalkData = function(t) {
t == r.Getinto_Game ? s.NetMgr.http.sendRequest(a.HttpConst.TALK_DATA_ACTION, {
type: t
}, null, !1) : p.TESDKHelper.trackEvent(p.TEEnum.Guide, {
guide_id: 0,
click_id: t
});
};
t.prototype.reqTaskTalkData = function(t) {
var e = {
100010: r.Mysterious_Man,
100060: r.zhenjianFight,
100070: r.HitZhenjian,
100080: r.HitZhenjian,
100090: r.panTalk,
100130: r.hitLiuMang,
100180: r.mrytalk1,
100190: r.mrytalk1,
100220: r.mrytalk2,
100210: r.Tracker,
100230: r.shenHouTalk,
100250: r.crazyMan,
100240: r.hitGuanBin,
100280: r.fightMotian,
100330: r.seachFignt,
100340: r.findBigTree,
100350: r.mrytalk3,
101020: r.towermrytalk,
101040: r.Lin_MartialArts,
107800: r.Out_Village,
100930: r.Young_Hero,
102730: r.Young_Hero
};
if (e.hasOwnProperty(t)) {
cc.log("向服务器发送埋点" + e[t]);
var o = e[t];
cc.sys.platform == cc.sys.WECHAT_GAME && o == r.Mysterious_Man && h.SESDKHelper.reportRegister();
p.TESDKHelper.trackEvent(p.TEEnum.Guide, {
guide_id: t,
click_id: o
});
}
};
t.prototype.postData = function(t) {
return i(this, void 0, void 0, function() {
var e;
return n(this, function(o) {
switch (o.label) {
case 0:
cc.log("向服务器发送打点" + t);
e = {
type: t,
account: l.RoleBaseInfo.userAccount,
channel: c.sListModel.channel
};
return t != r.newAccount ? [ 3, 2 ] : [ 4, p.TESDKHelper.talkSet(e) ];

case 1:
o.sent();
s.NetMgr.selectHttp.sendRequest(a.HttpConst.TALK_DATA_ACTION, e, null, !1, !1, !1);
o.label = 2;

case 2:
t != r.Getinto_Game && t != r.newAccount && p.TESDKHelper.trackEvent(p.TEEnum.Guide, {
guide_id: 0,
click_id: t
});
return [ 2 ];
}
});
});
};
return t;
}();
o.talkDataModel = new u();
cc._RF.pop();
}, {
"../../splashscreen/SESDKHelper": void 0,
"../../splashscreen/TESDKHelper": void 0,
"../net/HttpConst": "HttpConst",
"../net/NetMgr": "NetMgr",
"./ServerListModel": "ServerListModel",
"./vos/RoleBaseInfo": "RoleBaseInfo"
} ],