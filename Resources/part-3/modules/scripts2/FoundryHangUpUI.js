FoundryHangUpUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "4adc6E7lUFHN6EU1fxhbbcF", "FoundryHangUpUI");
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
o.FoundryHangUpUI = void 0;
var r = t("../../../../scripts/gameconfigs/CFMgr"), a = t("../../../../scripts/gameconfigs/LangMgr"), c = t("../../../../scripts/core/events/MessageCenter"), l = t("../../../../scripts/mgrs/TimeMgr"), p = t("../../../../scripts/models/RecastModel"), h = t("../../../../scripts/utils/EvName"), d = t("../../../../scripts/gui/uicomponents/Alert"), u = t("../../../../scripts/gui/uicomponents/UIComponent"), g = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), f = cc._decorator.ccclass, m = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "forgingUI/SkillWorkUI";
e.labelLevel = null;
e.labelSuss = null;
e.labelTime = null;
e.progressBar = null;
e.progress = null;
e.workingAni = null;
e.quitBtn = null;
e.timeState = !0;
e.otherTime = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.workingAni = this.getPathByNode("Bg/WorkingAni");
this.labelLevel = this.getPathByNode("Bg/WorkType");
this.labelSuss = this.getPathByNode("Bg/WorkItem");
this.labelTime = this.getPathByNode("Bg/WorkTime");
this.progressBar = this.getPathByNode("Bg/ProgressBar");
this.progress = this.getPathByNode("Bg/ProgressBar/Bar");
this.quitBtn = this.getPathByNode("Bg/CancelButton");
this.addButtonListen(this.quitBtn, this, this.onClickQuit);
this.getPathByNode("Bg").on(cc.Node.EventType.TOUCH_START, function() {
return !1;
}, this, !1);
};
e.prototype.addEventListeners = function() {
c.MessageCenter.on(h.EvName.REMOVE_HANGUP_UI_EVENT, this.onHookBgUICallBack, this);
};
e.prototype.removeEventListeners = function() {
c.MessageCenter.off(h.EvName.REMOVE_HANGUP_UI_EVENT, this.onHookBgUICallBack, this);
};
e.prototype.start = function() {
var t = this.data.bTime, e = l.TimeMgr.getSTimestamp(), o = 1e3 * parseInt(this.data.needTime), i = e - t;
this.quitBtn.getComponentInChildren(cc.Label).string = a.getText(502);
this.labelLevel.getComponent(cc.Label).string = a.getText(1287);
this.setSkeletonData(this.workingAni, "ui/uiSpine/chuilian/chuilian", "Animation1", 1);
this.setCurrentTime(o, i);
};
e.prototype.setCurrentTime = function(t, e) {
var o = {
3: "B*",
4: "A*",
5: "S*"
}, i = r.getItem(this.data.itemID, "item"), s = a.getText(i.Name) + o[this.data.quality];
if (this.data.hasOwnProperty("inherit")) {
var n = r.getItem(this.data.inherit[1], "item");
s = a.getText(n.Name) + o[this.data.quality] + "[" + a.getText(i.name_add) + "]";
}
if (t > e) {
var c = .001 * (t - e), l = Math.floor(c / 3600), p = Math.floor((c - 3600 * l) / 60), h = Math.floor((c - 3600 * l) % 60), d = (l >= 10 ? l.toString() : "0" + l) + ":" + (p >= 10 ? p.toString() : "0" + p) + ":" + (h >= 10 ? h.toString() : "0" + h);
this.labelSuss.getComponent(cc.Label).string = s;
this.labelTime.getComponent(cc.Label).string = d;
var u = this.progressBar.width;
this.progress.width = e / t * u;
} else {
this.labelSuss.getComponent(cc.Label).string = s;
this.labelTime.getComponent(cc.Label).string = "00:00:00";
u = this.progressBar.width;
this.progress.width = u;
}
};
e.prototype.onClickQuit = function() {
var t = 0, e = r.getItem({
3: "b",
4: "a",
5: "s"
}[this.data.quality], "luckywash");
if (this.otherTime > 0) {
var o = Math.ceil(this.otherTime / 1e3 / 60);
t = Math.ceil(e.c * o);
}
var i = a.getText(1289) + "\n";
i += a.getText(505) + ":" + t + a.getText(506);
d.default.show(i, [ {
flag: 0,
name: a.getText(332)
}, {
flag: 1,
name: a.getText(333)
} ], function(t) {
0 == t && p.RecastModel.reqEndCast(2);
}, a.getText(1288));
};
e.prototype.onHookBgUICallBack = function() {
g.PopUpMgr.removePopUp(this.node);
};
e.prototype.update = function() {
var t = this.data.bTime, e = l.TimeMgr.getSTimestamp(), o = 1e3 * parseInt(this.data.needTime), i = e - t;
this.otherTime = o - i;
if (o > i) this.setCurrentTime(o, i); else if (this.timeState) {
this.timeState = !1;
p.RecastModel.reqEndCast(1);
}
};
return n([ f ], e);
}(u.UIComponent);
o.FoundryHangUpUI = m;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/TimeMgr": void 0,
"../../../../scripts/models/RecastModel": void 0,
"../../../../scripts/utils/EvName": void 0
} ],