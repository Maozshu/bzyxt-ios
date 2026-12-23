NoticeModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "bd528mYUbZOW4T19ByZKJBM", "NoticeModel");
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
o.NoticeModel = void 0;
var r = t("../core/events/MessageCenter"), a = t("../core/ui/mgrs/PopUpMgr"), s = t("../mgrs/BundleMgr"), l = t("../mgrs/LayerMgr"), c = t("../mgrs/LoginMgr"), p = t("../utils/EvName"), h = t("./RoleOtherInfo"), u = function() {
function t() {
this.noticeUI = null;
this.noticeUI = null;
}
t.prototype.init = function() {
r.MessageCenter.on(p.EvName.REMOVE_NOTICE_UI, this.romeveNoticeUI, this);
};
t.prototype.openNoticeUI = function() {
h.RoleOtherInfo.isOpenNotice && (h.RoleOtherInfo.isOpenNotice = !1);
};
t.prototype.showLoginUI = function() {
return i(this, void 0, void 0, function() {
var t;
return n(this, function() {
this.romeveNoticeUI();
t = this;
s.default.loadFrom(s.default.prefabs, "notice/SmallNoticeUI", cc.Prefab).then(function(e) {
var o = cc.instantiate(e);
a.PopUpMgr.addPopUp(o, l.LayerMgr.bulletTitleLayer, 1, !0);
t.noticeUI = o;
});
return [ 2 ];
});
});
};
t.prototype.showNoticeUi = function() {
return i(this, void 0, void 0, function() {
var t;
return n(this, function() {
this.romeveNoticeUI();
t = this;
c.LoginMgr.checkMiniGame() ? s.default.loadFrom(s.default.prefabs, "notice/SmallNoticeUI", cc.Prefab).then(function(e) {
var o = cc.instantiate(e);
a.PopUpMgr.addPopUp(o, l.LayerMgr.bulletTitleLayer, 1, !0);
t.noticeUI = o;
}) : s.default.prefabs.load("notice/NoticeUI", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
a.PopUpMgr.addPopUp(i, l.LayerMgr.bulletTitleLayer);
i.addComponent("NoticeUI");
t.noticeUI = i;
});
return [ 2 ];
});
});
};
t.prototype.romeveNoticeUI = function(t, e) {
void 0 === t && (t = null);
void 0 === e && (e = null);
if (null != this.noticeUI) {
a.PopUpMgr.removePopUp(this.noticeUI);
this.noticeUI = null;
}
};
t.prototype.openAgreementUI = function(t, e) {
c.LoginMgr.cannotQuit = !0;
s.default.prefabs.load("Login/AgreementUI", cc.Prefab, function(o, i) {
var n = cc.instantiate(i);
n.addComponent("AgreementUI").setShowData(t, e);
a.PopUpMgr.addPopUp(n, l.LayerMgr.topLayer);
});
};
return t;
}();
o.NoticeModel = new u();
cc._RF.pop();
}, {
"../core/events/MessageCenter": "MessageCenter",
"../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../mgrs/BundleMgr": "BundleMgr",
"../mgrs/LayerMgr": "LayerMgr",
"../mgrs/LoginMgr": "LoginMgr",
"../utils/EvName": "EvName",
"./RoleOtherInfo": "RoleOtherInfo"
} ],