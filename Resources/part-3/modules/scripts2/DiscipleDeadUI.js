DiscipleDeadUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "bcc3bwxAGNCg46uHJhgykZ+", "DiscipleDeadUI");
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
o.DiscipleDeadUI = void 0;
var r = t("../../../scripts/gameconfigs/LangMgr"), a = t("../../../scripts/core/events/MessageCenter"), c = t("../../../scripts/core/ui/mgrs/PopUpMgr"), l = t("../../../scripts/mgrs/TimeMgr"), p = t("../../../scripts/models/ChiefDiscipleModel"), h = t("../../../scripts/models/InventoryDB"), d = t("../../../scripts/utils/EvName"), u = t("../../../scripts/gui/uicomponents/UIComponent"), g = t("../../../scripts/models/SchoolModel"), f = cc._decorator.ccclass, m = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "menpai/DeadChairman";
e.label1 = null;
e.label2 = null;
e.endTime = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.label1 = this.getPathByNode("chairmandeath");
this.label2 = this.getPathByNode("countdown");
};
e.prototype.start = function() {
this.endTime = this.data.time;
g.SchoolModel.doorMianData ? this.label1.getComponent(cc.Label).string = r.getText(8077).replace(/\[1\]/, this.data.npcName) : this.label1.getComponent(cc.Label).string = r.getText(3119).replace(/\[1\]/, this.data.npcName);
this.label2.getComponent(cc.Label).string = "";
};
e.prototype.update = function() {
var t = this.endTime, e = l.TimeMgr.getSTimestamp();
if (t > e) this.label2.getComponent(cc.Label).string = r.getText(3120) + h.InventoryDB.getDurationTime(t - e); else {
this.label2.getComponent(cc.Label).string = r.getText(3120) + h.InventoryDB.getDurationTime(0);
c.PopUpMgr.removePopUp(this.node);
p.ChiefDiscipleModel.setChiefDiscipleState();
a.MessageCenter.dispatch(d.EvName.ADD_FIRST_SCHOOL_NPC);
}
};
return n([ f ], e);
}(u.UIComponent);
o.DiscipleDeadUI = m;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/TimeMgr": void 0,
"../../../scripts/models/ChiefDiscipleModel": void 0,
"../../../scripts/models/InventoryDB": void 0,
"../../../scripts/models/SchoolModel": void 0,
"../../../scripts/utils/EvName": void 0
} ],