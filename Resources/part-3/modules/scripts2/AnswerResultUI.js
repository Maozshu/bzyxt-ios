AnswerResultUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "ec32eUE+MVFhKn4Wer+qDWf", "AnswerResultUI");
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
o.AnswerResultUI = void 0;
var r = t("../../../scripts/gameconfigs/LangMgr"), a = t("../../../scripts/gameconfigs/CFMgr"), c = t("../../../scripts/models/ExaminationModel"), l = t("../../../scripts/core/ui/mgrs/PopUpMgr"), p = t("../../../scripts/gui/uicomponents/UIComponent"), h = t("../../../scripts/core/events/MessageCenter"), d = t("../../../scripts/utils/EvName"), u = cc._decorator, g = u.ccclass, f = u.property, m = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.evaluation = null;
e.best = null;
e.good = null;
e.worst = null;
e.desLabel = null;
e.bottomTxt = null;
e.finish = null;
e.tipLabel = null;
e.reset = null;
e.reward = 0;
e.isActive = !1;
e.state = -1;
e.prefabName = "Question/Result";
return e;
}
e.prototype.start = function() {
var t = 0, e = 0, o = this.data.rightNum, i = this.data.questionMaxNum;
for (var s in this.data.rightReward) this.reward = this.data.rightReward[s];
for (var n in this.data.showAllReward) {
t = parseInt(n);
e = this.data.showAllReward[n] - this.reward;
}
var c = this.best;
if (o / i >= .6 && o != i) {
c = this.good;
this.tipLabel.active = !0;
this.finish.string = r.getText(6396);
} else if (o / i < .6) {
c = this.worst;
this.tipLabel.active = !1;
this.finish.string = r.getText(657);
}
this.reset.active = o < i;
this.evaluation.spriteFrame = c;
var l = a.getItem(t, "item"), p = r.getText(6392).replace(/\[1\]/, o).replace(/\[2\]/, i) + "\n\n";
this.reward > 0 && (1 == this.state ? p += r.getText(6397).replace(/\[1\]/, r.getText(l.Name) + "*" + this.reward) + "\n" : (o / i >= .6 || this.isActive) && (p += r.getText(6393).replace(/\[1\]/, r.getText(l.Name) + "*" + this.reward) + "\n"));
p += "\n" + r.getText(6394).replace(/\[1\]/, e > 0 ? r.getText(l.Name) + "*" + e : r.getText(363));
this.desLabel.string = p;
1 == this.state ? this.bottomTxt.node.active = !1 : this.bottomTxt.string = r.getText(this.isActive ? 7046 : 6406);
o / i == 1 && (this.finish.node.getParent().getComponent(cc.Widget).horizontalCenter = 0);
};
e.prototype.addEventListeners = function() {
h.MessageCenter.on(d.EvName.START_EXAMINATION, this.onStartExamination, this);
};
e.prototype.removeEventListeners = function() {
h.MessageCenter.off(d.EvName.START_EXAMINATION, this.onStartExamination, this);
};
e.prototype.setData = function(t, e, o) {
this.data = t;
this.isActive = e;
this.state = o;
};
e.prototype.onStartExamination = function() {
l.PopUpMgr.removePopUp(this.node);
};
e.prototype.onChoosePaper = function(t, e) {
if (0 == parseInt(e)) c.ExamModel.resetAnswer(); else {
c.ExamModel.getAnswerReward();
l.PopUpMgr.removePopUp(this.node);
}
};
n([ f(cc.Sprite) ], e.prototype, "evaluation", void 0);
n([ f(cc.SpriteFrame) ], e.prototype, "best", void 0);
n([ f(cc.SpriteFrame) ], e.prototype, "good", void 0);
n([ f(cc.SpriteFrame) ], e.prototype, "worst", void 0);
n([ f(cc.Label) ], e.prototype, "desLabel", void 0);
n([ f(cc.Label) ], e.prototype, "bottomTxt", void 0);
n([ f(cc.Label) ], e.prototype, "finish", void 0);
n([ f(cc.Node) ], e.prototype, "tipLabel", void 0);
n([ f(cc.Node) ], e.prototype, "reset", void 0);
return n([ g ], e);
}(p.UIComponent);
o.AnswerResultUI = m;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/ExaminationModel": void 0,
"../../../scripts/utils/EvName": void 0
} ],