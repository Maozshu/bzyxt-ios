OfflineRecRender: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "7f1f2QK6/ZDGrbf5QHKzlUs", "OfflineRecRender");
var i, s = this && this.__extends || (i = function(t, e) {
return (i = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(t, e) {
t.__proto__ = e;
} || function(t, e) {
for (var o in e) Object.prototype.hasOwnProperty.call(e, o) && (t[o] = e[o]);
})(t, e);
}, function(t, e) {
i(t, e);
function o() {
this.constructor = t;
}
t.prototype = null === e ? Object.create(e) : (o.prototype = e.prototype, new o());
}), n = this && this.__decorate || function(t, e, o, i) {
var s, n = arguments.length, r = n < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, o) : i;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, e, o, i); else for (var a = t.length - 1; a >= 0; a--) (s = t[a]) && (r = (n < 3 ? s(r) : n > 3 ? s(e, o, r) : s(e, o)) || r);
return n > 3 && r && Object.defineProperty(e, o, r), r;
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.OfflineRecRender = void 0;
var r = t("../../../../scripts/gameconfigs/LangMgr"), a = t("../../../../scripts/gui/uicomponents/Alert"), c = t("../../../../scripts/mgrs/GSceneMgr"), l = t("../../../../scripts/models/WorldChatModel"), p = cc._decorator, h = p.ccclass, d = p.property, u = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.desText = null;
e.recordId = 0;
e.fightTime = "";
return e;
}
e.prototype.setData = function(t) {
this.showData = t;
if (this.showData) {
var e = new Date(1e3 * this.showData.create_time), o = e.getMonth() + 1, i = e.getDate(), s = e.getHours(), n = e.getMinutes(), a = o >= 10 ? o.toString() : "0" + o;
a += "-";
a += i >= 10 ? i.toString() : "0" + i;
a += " ";
a += s >= 10 ? s.toString() : "0" + s;
a += ":";
a += n >= 10 ? n.toString() : "0" + n;
a += " ";
var c = this.showData.target_name;
a += r.getText(7054).replace(/\[1\]/, c);
switch (this.showData.battle_result) {
case -1:
a += r.getText(7056);
break;

case 0:
a += r.getText(5193);
break;

case 1:
a += r.getText(7055);
}
a += " ";
var l = this.showData.score_changed;
if (0 != l) {
a += r.getText(4506);
a += l > 0 ? "+" + l : l;
a += " ";
}
var p = this.showData.tournament_point_changed;
if (0 != p) {
a += r.getText(5064);
a += p > 0 ? "+" + p : p;
}
this.desText.string = a;
this.recordId = t.record_id;
this.fightTime = t.round_count;
} else cc.log("没收到数据");
};
e.prototype.onClickRecordBtn = function() {
4 != c.GSceneMgr.mode ? this.recordId > 0 && l.WorldChatModel.reqLookVideo(this.recordId, parseInt(this.fightTime), 1) : a.default.show(r.getText(7649));
};
n([ d(cc.Label) ], e.prototype, "desText", void 0);
return n([ h ], e);
}(cc.Component);
o.OfflineRecRender = u;
cc._RF.pop();
}, {
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/mgrs/GSceneMgr": void 0,
"../../../../scripts/models/WorldChatModel": void 0
} ],