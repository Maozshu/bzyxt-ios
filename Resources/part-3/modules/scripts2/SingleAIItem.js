SingleAIItem: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "d56afIhiOlKxYpgCX//r5p6", "SingleAIItem");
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
o.SingleAIItem = void 0;
var r = t("../../../scripts/gameconfigs/LangMgr"), a = t("../../../scripts/gameconfigs/CFMgr"), c = t("../../../scripts/gui/uicomponents/UIComponent"), l = t("../../../scripts/core/events/MessageCenter"), p = t("../../../scripts/utils/EvName"), h = t("../../../scripts/utils/MadUtilsTS"), d = cc._decorator, u = d.ccclass, g = d.property, f = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.rankLabel = null;
e.tConditionBtn = null;
e.behaviorBtn = null;
e.shutBtn = null;
e._data = {};
e.conditionSelections = !1;
e.actionSelections = !1;
e.index = 1;
e.cTree = null;
e.actionTree = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
};
e.prototype.start = function() {};
e.prototype.deleteCallBack = function() {
this.shutBtn.active ? this.shutBtn.active = !1 : this.shutBtn.active = this.filled();
l.MessageCenter.dispatch(p.EvName.SELECT_AI_DELETE, this.index);
};
e.prototype.selectCallBack = function(t, e) {
var o = {
tag: e,
actionTree: this.cTree,
fun: this.setFunc1.bind(this)
};
2 == e && (o = {
tag: e,
actionTree: this.actionTree,
fun: this.setFunc2.bind(this)
});
l.MessageCenter.dispatch(p.EvName.CLICK_AI_SET_DATA, o);
};
e.prototype.setFunc1 = function(t) {
this.conditionSelections = t;
this.createDes4Condition(t);
};
e.prototype.setFunc2 = function(t) {
this.actionSelections = t;
this.createDes4Action(t);
};
e.prototype.removeAICallBack = function() {
l.MessageCenter.dispatch(p.EvName.REMOVE_AI_ITEM, this.index - 1);
};
e.prototype.setData = function(t, e, o, i) {
void 0 === i && (i = {});
if (!h.MadUtilsTS.isNullObj(i)) {
this._data = i;
this.conditionSelections = i.c;
this.actionSelections = i.a;
this.createDes4Condition(i.c);
this.createDes4Action(i.a);
}
this.cTree = t;
this.actionTree = e;
this.index = o;
this.setIndex(o);
};
e.prototype.getData = function() {
return this._data;
};
e.prototype.setSelected = function(t) {
this.shutBtn.active = t && this.filled();
};
e.prototype.filled = function() {
return this.conditionSelections && this.actionSelections;
};
e.prototype.createDes4Condition = function(t) {
var e = 0 == t[0] ? r.getText(5047) : r.getText(5048);
e += ":";
var o = t[1], i = null;
if (3 == o) {
var s = t[2], n = a.getItem(s, "buff");
if (n) {
e += r.getText(n.Name);
i = t[3];
}
} else {
var c;
switch (o) {
case 1:
c = 5050;
break;

case 2:
c = 5051;
break;

case 4:
c = 5053;
break;

case 5:
c = 5054;
break;

default:
c = 5055;
}
e += r.getText(c);
i = t[2];
}
if (null != i && 5 != o && 6 != o) {
var l, p = a.getItem(o, "aiset").details.split("|")[i].split(",");
switch (parseInt(p[0])) {
case 1:
l = ">";
break;

case 2:
l = "<";
break;

case 3:
l = "≥";
break;

default:
l = "≤";
}
e += l + p[1];
}
1 != o && 2 != o || (e += "%");
this.tConditionBtn.string = e;
};
e.prototype.createDes4Action = function(t) {
var e = t[0], o = "";
if (2 == e) {
o += r.getText(5) + ":";
o += r.getText(5059).replace(/\[1\]/, t[1]);
} else if (1 == e) {
var i = t[1], s = a.getItem(i, "skill");
o += r.getText(11) + ":" + r.getText(s.Name);
} else o += r.getText(7081);
this.behaviorBtn.string = o;
};
e.prototype.setIndex = function(t) {
this.index = t;
this.rankLabel.string = this.index.toString();
};
n([ g(cc.Label) ], e.prototype, "rankLabel", void 0);
n([ g(cc.Label) ], e.prototype, "tConditionBtn", void 0);
n([ g(cc.Label) ], e.prototype, "behaviorBtn", void 0);
n([ g(cc.Node) ], e.prototype, "shutBtn", void 0);
return n([ u ], e);
}(c.UIComponent);
o.SingleAIItem = f;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/utils/EvName": void 0,
"../../../scripts/utils/MadUtilsTS": void 0
} ],