DutyAlertTrigger: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "7f213SF+bhCaq8kk0nU+nfM", "DutyAlertTrigger");
var i, n = this && this.__extends || (i = function(t, e) {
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
});
Object.defineProperty(o, "__esModule", {
value: !0
});
o.DutyAlertTrigger = void 0;
var r = t("../../core/events/MessageCenter"), a = t("../../mgrs/LocalStorageMgr"), s = t("../../mgrs/StoryDialogMgr"), l = t("../../mgrs/TimeMgr"), c = t("../../models/RoleOtherInfo"), p = t("../../utils/EvName"), h = function(e) {
n(o, e);
function o() {
return null !== e && e.apply(this, arguments) || this;
}
o.prototype.execute = function() {
var e = this;
c.RoleOtherInfo.onDuty && Promise.resolve().then(function() {
return t("../../../scripts3/model3/AdvancedTaskModel");
}).then(function(t) {
var o = new Date(l.TimeMgr.getSTByDate());
if (!(o.getHours() >= 18)) {
var i = o.getDate() + "";
if (a.LocalStorageMgr.getItem("dutyDate") + "" != i) {
a.LocalStorageMgr.setItem("dutyDate", i);
if (!t.AdvancedTaskModel.checkSelfFinished()) {
s.default.addSpecialDialog2(e._name, 0);
r.MessageCenter.dispatch(p.EvName.STOP_PLAYER);
}
}
}
});
};
return o;
}(t("./EventTrigger").EventTrigger);
o.DutyAlertTrigger = h;
cc._RF.pop();
}, {
"../../../scripts3/model3/AdvancedTaskModel": void 0,
"../../core/events/MessageCenter": "MessageCenter",
"../../mgrs/LocalStorageMgr": "LocalStorageMgr",
"../../mgrs/StoryDialogMgr": "StoryDialogMgr",
"../../mgrs/TimeMgr": "TimeMgr",
"../../models/RoleOtherInfo": "RoleOtherInfo",
"../../utils/EvName": "EvName",
"./EventTrigger": "EventTrigger"
} ],